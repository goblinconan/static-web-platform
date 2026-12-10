#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import {
  cp,
  lstat,
  mkdir,
  readdir,
  readFile,
  readlink,
  rename,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = path.resolve(import.meta.dirname, '..');
const appsDir = path.join(rootDir, 'apps');
const targetRoot = process.env.STATIC_WEB_ROOT ?? '/srv/static-web';
const keepReleases = Number(process.env.STATIC_WEB_KEEP ?? 5);
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const args = process.argv.slice(2);
const command = args[0];
const flags = new Set(args.slice(1).filter((arg) => arg.startsWith('--')));
const positionals = args.slice(1).filter((arg) => !arg.startsWith('--'));

function fail(message) {
  console.error(`[release] ${message}`);
  process.exit(1);
}

function run(cmdCommand, cmdArgs, cwd = rootDir) {
  const result = spawnSync(cmdCommand, cmdArgs, { cwd, stdio: 'inherit' });
  if (result.status !== 0) {
    fail(`命令执行失败：${cmdCommand} ${cmdArgs.join(' ')}`);
  }
}

function readCommit() {
  const result = spawnSync('git', ['rev-parse', '--short', 'HEAD'], {
    cwd: rootDir,
    encoding: 'utf8',
  });
  return result.status === 0 ? result.stdout.trim() : 'unknown';
}

function timestamp(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    '-',
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('');
}

async function loadApps() {
  if (!existsSync(appsDir)) {
    fail('未找到 apps 目录。');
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
    const configured = pkg.staticWeb?.output;
    const defaultOutput = existsSync(path.join(dir, '.vitepress')) ? '.vitepress/dist' : 'dist';

    apps.push({
      key: entry.name,
      name: pkg.name ?? entry.name,
      outputDir: path.resolve(dir, configured ?? defaultOutput),
    });
  }

  return apps;
}

async function listReleases(app) {
  const releasesDir = path.join(targetRoot, app.key, 'releases');
  if (!existsSync(releasesDir)) {
    return [];
  }

  const entries = await readdir(releasesDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => b.localeCompare(a));
}

async function readCurrent(app) {
  const currentPath = path.join(targetRoot, app.key, 'current');
  if (!existsSync(currentPath)) {
    return null;
  }

  const link = await readlink(currentPath);
  return path.basename(link);
}

async function countFiles(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  let files = 0;
  let bytes = 0;

  for (const entry of entries) {
    if (!entry.isFile()) {
      continue;
    }
    files += 1;
    const info = await lstat(path.join(entry.parentPath ?? entry.path, entry.name));
    bytes += info.size;
  }

  return { files, bytes };
}

async function switchCurrent(app, releaseName) {
  const appRoot = path.join(targetRoot, app.key);
  const tempLink = path.join(appRoot, '.current.tmp');
  const currentLink = path.join(appRoot, 'current');
  const relativeTarget = path.join('releases', releaseName);

  await rm(tempLink, { force: true });
  await symlink(relativeTarget, tempLink);
  await rename(tempLink, currentLink);
}

async function pruneReleases(app) {
  const releases = await listReleases(app);
  const current = await readCurrent(app);

  for (const release of releases.slice(keepReleases)) {
    if (release === current) {
      continue;
    }
    await rm(path.join(targetRoot, app.key, 'releases', release), { recursive: true, force: true });
    console.log(`[release] ${app.key} 清理旧版本 ${release}`);
  }
}

function resolveApps(apps, target) {
  if (!target || target === 'all') {
    return apps;
  }

  const app = apps.find((item) => item.key === target || item.name === target);
  if (!app) {
    fail(`未找到应用：${target}`);
  }
  return [app];
}

async function publish(apps, target) {
  const selected = resolveApps(apps, target);
  const shouldBuild = !flags.has('--no-build');
  const shouldValidate = !flags.has('--skip-validate');
  const commit = readCommit();

  if (shouldBuild) {
    for (const app of selected) {
      console.log(`\n[release] 构建 ${app.name}`);
      run(npmCommand, ['run', 'build', '-w', app.name]);
    }
  }

  if (shouldValidate) {
    console.log('\n[release] 校验静态产物');
    run(npmCommand, ['run', 'validate']);
  }

  await mkdir(targetRoot, { recursive: true });

  for (const app of selected) {
    if (!existsSync(path.join(app.outputDir, 'index.html'))) {
      fail(`${app.key} 缺少构建产物，请先执行构建。`);
    }

    const stamp = timestamp();
    const releaseDir = path.join(targetRoot, app.key, 'releases', stamp);
    const appRoot = path.join(targetRoot, app.key);

    await mkdir(releaseDir, { recursive: true });
    await cp(app.outputDir, releaseDir, { recursive: true });
    const stats = await countFiles(releaseDir);

    await writeFile(
      path.join(releaseDir, 'release.json'),
      `${JSON.stringify(
        {
          app: app.key,
          package: app.name,
          release: stamp,
          commit,
          publishedAt: new Date().toISOString(),
          files: stats.files,
          bytes: stats.bytes,
        },
        null,
        2,
      )}\n`,
    );

    await switchCurrent(app, stamp);
    await pruneReleases(app);
    console.log(
      `[release] ${app.key} 已发布 ${stamp} · ${stats.files} 个文件 · ${(stats.bytes / 1024 / 1024).toFixed(2)} MB`,
    );
    console.log(`[release] ${app.key} current -> ${path.join(appRoot, 'current')}`);
  }

  console.log(`\n[release] 发布完成，站点根目录：${targetRoot}`);
}

async function rollback(apps, appTarget, releaseTarget) {
  if (!appTarget) {
    fail('请指定应用，例如：node scripts/release.mjs rollback corporate-site');
  }

  const [app] = resolveApps(apps, appTarget);
  const releases = await listReleases(app);
  const current = await readCurrent(app);

  if (releases.length === 0) {
    fail(`${app.key} 还没有任何发布版本。`);
  }

  let target = releaseTarget;
  if (!target) {
    if (!current) {
      fail(`${app.key} 没有 current 软链接，无法自动回滚，请指定版本号。`);
    }
    const index = releases.indexOf(current);
    target = releases[index + 1];
    if (!target) {
      fail(`${app.key} 当前版本已是最早版本，没有可回滚的版本。`);
    }
  }

  if (!releases.includes(target)) {
    fail(`未找到版本 ${target}，可用版本：${releases.join(', ')}`);
  }

  await switchCurrent(app, target);
  console.log(`[release] ${app.key} 已回滚：${current ?? '(无)'} -> ${target}`);
}

async function list(apps, target) {
  const selected = resolveApps(apps, target);

  for (const app of selected) {
    const current = await readCurrent(app);
    const releases = await listReleases(app);
    console.log(`\n[${app.key}] current -> ${current ?? '(未发布)'}`);

    if (releases.length === 0) {
      console.log('  暂无发布记录');
      continue;
    }

    for (const release of releases) {
      const marker = release === current ? ' *' : '  ';
      const metaPath = path.join(targetRoot, app.key, 'releases', release, 'release.json');
      let detail = '';
      if (existsSync(metaPath)) {
        const meta = JSON.parse(await readFile(metaPath, 'utf8'));
        detail = ` · ${meta.commit ?? 'unknown'} · ${meta.files ?? '?'} 个文件`;
      }
      console.log(`${marker} ${release}${detail}`);
    }
  }
}

async function main() {
  const apps = await loadApps();
  const target = positionals[0];

  if (command === 'publish') {
    await publish(apps, target);
    return;
  }
  if (command === 'rollback') {
    await rollback(apps, positionals[0], positionals[1]);
    return;
  }
  if (command === 'list' || command === 'status') {
    await list(apps, target);
    return;
  }

  console.log(`用法：
  node scripts/release.mjs publish [app|all] [--no-build] [--skip-validate]
  node scripts/release.mjs rollback <app> [release]
  node scripts/release.mjs list [app|all]

环境变量：
  STATIC_WEB_ROOT  发布根目录，默认 /srv/static-web
  STATIC_WEB_KEEP  保留版本数，默认 5`);
}

main().catch((error) => {
  fail(error instanceof Error ? error.message : String(error));
});
