import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = path.resolve(import.meta.dirname, '..');
const appsDir = path.join(rootDir, 'apps');
const filters = process.argv.slice(2).filter((arg) => !arg.startsWith('-'));

async function collectApps() {
  if (!existsSync(appsDir)) {
    return [];
  }

  const entries = await readdir(appsDir, { withFileTypes: true });
  const apps = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const dir = path.join(appsDir, entry.name);
    const pkgPath = path.join(dir, 'package.json');
    if (!existsSync(pkgPath)) {
      continue;
    }

    const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
    if (!pkg.scripts?.build) {
      continue;
    }

    const matched =
      filters.length === 0 || filters.includes(pkg.name) || filters.includes(entry.name);

    if (matched) {
      apps.push({ name: pkg.name, dir: entry.name });
    }
  }

  return apps;
}

function runBuild(app) {
  return new Promise((resolve) => {
    const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const child = spawn(npmCommand, ['run', 'build', '-w', app.name], {
      cwd: rootDir,
      stdio: 'inherit',
    });
    child.on('close', (code) => resolve(code === 0));
  });
}

const apps = await collectApps();

if (apps.length === 0) {
  console.log('当前没有可构建的应用（apps/ 为空或未匹配筛选条件），已跳过。');
  process.exit(0);
}

let failed = 0;

for (const app of apps) {
  console.log(`\n[build] ${app.name}`);
  if (!(await runBuild(app))) {
    failed += 1;
    console.error(`[FAIL] ${app.name}`);
  }
}

if (failed > 0) {
  console.error(`\n${failed}/${apps.length} 个应用构建失败。`);
  process.exit(1);
}

console.log(`\n[OK] ${apps.length} 个应用构建完成。`);
