import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = path.resolve(import.meta.dirname, '..');
const tscBin = path.join(rootDir, 'node_modules', 'typescript', 'bin', 'tsc');
const workspaceGroups = ['apps', 'packages'];

async function collectTargets() {
  const targets = [];

  for (const group of workspaceGroups) {
    const groupDir = path.join(rootDir, group);
    if (!existsSync(groupDir)) {
      continue;
    }

    const entries = await readdir(groupDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) {
        continue;
      }

      const dir = path.join(groupDir, entry.name);
      if (!existsSync(path.join(dir, 'tsconfig.json'))) {
        continue;
      }

      const pkg = JSON.parse(await readFile(path.join(dir, 'package.json'), 'utf8'));
      targets.push({ name: pkg.name ?? entry.name, dir });
    }
  }

  return targets;
}

function runTsc(dir) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [tscBin, '--noEmit', '-p', dir], {
      cwd: rootDir,
      stdio: 'inherit',
    });
    child.on('close', (code) => resolve(code === 0));
  });
}

const targets = await collectTargets();

if (targets.length === 0) {
  console.log('没有找到包含 tsconfig.json 的工作区，跳过类型检查。');
  process.exit(0);
}

let failed = 0;

for (const target of targets) {
  console.log(`\n[typecheck] ${target.name}`);
  if (!(await runTsc(target.dir))) {
    failed += 1;
    console.error(`[FAIL] ${target.name}`);
  }
}

if (failed > 0) {
  console.error(`\n${failed}/${targets.length} 个工作区类型检查失败。`);
  process.exit(1);
}

console.log(`\n[OK] ${targets.length} 个工作区类型检查通过。`);
