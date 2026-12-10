import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = path.resolve(import.meta.dirname, '..');
const tscBin = path.join(rootDir, 'node_modules', 'typescript', 'bin', 'tsc');
const workspaceGroups = ['apps', 'packages'];
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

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
      const pkgPath = path.join(dir, 'package.json');
      if (!existsSync(pkgPath)) {
        continue;
      }

      const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
      const hasTsconfig = existsSync(path.join(dir, 'tsconfig.json'));
      const hasTypecheckScript = Boolean(pkg.scripts?.typecheck);

      if (!hasTsconfig && !hasTypecheckScript) {
        continue;
      }

      targets.push({
        name: pkg.name ?? entry.name,
        dir,
        typecheckScript: hasTypecheckScript,
      });
    }
  }

  return targets;
}

function run(command, args) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { cwd: rootDir, stdio: 'inherit' });
    child.on('close', (code) => resolve(code === 0));
  });
}

function runTsc(dir) {
  return run(process.execPath, [tscBin, '--noEmit', '-p', dir]);
}

function runWorkspaceTypecheck(name) {
  return run(npmCommand, ['run', 'typecheck', '-w', name]);
}

const targets = await collectTargets();

if (targets.length === 0) {
  console.log('没有找到需要类型检查的工作区，跳过。');
  process.exit(0);
}

let failed = 0;

for (const target of targets) {
  console.log(`\n[typecheck] ${target.name}`);
  const ok = target.typecheckScript
    ? await runWorkspaceTypecheck(target.name)
    : await runTsc(target.dir);

  if (!ok) {
    failed += 1;
    console.error(`[FAIL] ${target.name}`);
  }
}

if (failed > 0) {
  console.error(`\n${failed}/${targets.length} 个工作区类型检查失败。`);
  process.exit(1);
}

console.log(`\n[OK] ${targets.length} 个工作区类型检查通过。`);
