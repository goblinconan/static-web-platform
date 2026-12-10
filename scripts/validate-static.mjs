import { existsSync } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const rootDir = path.resolve(import.meta.dirname, '..');
const appsDir = path.join(rootDir, 'apps');

const TEXT_EXTENSIONS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.txt',
  '.xml',
  '.svg',
  '.map',
  '.md',
]);

const FORBIDDEN_FILE_PATTERNS = [
  { label: '环境变量文件', pattern: /(^|\/)\.env(\.|$)/ },
  { label: 'node_modules 目录', pattern: /(^|\/)node_modules\// },
];

const SECRET_PATTERNS = [
  { label: '私钥文件内容', pattern: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { label: 'AWS Access Key', pattern: /AKIA[0-9A-Z]{16}/ },
  { label: 'Stripe Secret Key', pattern: /sk_live_[0-9a-zA-Z]{20,}/ },
];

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
    const configuredOutput = pkg.staticWeb?.output;
    const defaultOutput = existsSync(path.join(dir, '.vitepress')) ? '.vitepress/dist' : 'dist';

    apps.push({
      name: pkg.name ?? entry.name,
      outputDir: path.resolve(dir, configuredOutput ?? defaultOutput),
    });
  }

  return apps;
}

function formatBytes(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

async function validateApp(app) {
  const errors = [];
  const warnings = [];

  if (!existsSync(app.outputDir)) {
    warnings.push(`未找到构建产物：${path.relative(rootDir, app.outputDir)}（尚未构建则属正常）`);
    return { errors, warnings, files: 0, bytes: 0 };
  }

  if (!existsSync(path.join(app.outputDir, 'index.html'))) {
    errors.push('缺少 index.html');
  }

  const entries = await readdir(app.outputDir, { recursive: true, withFileTypes: true });
  let files = 0;
  let bytes = 0;

  for (const entry of entries) {
    if (!entry.isFile()) {
      continue;
    }

    const fullPath = path.join(entry.parentPath ?? entry.path, entry.name);
    const relativePath = path.relative(app.outputDir, fullPath).split(path.sep).join('/');
    const fileStat = await stat(fullPath);
    files += 1;
    bytes += fileStat.size;

    for (const rule of FORBIDDEN_FILE_PATTERNS) {
      if (rule.pattern.test(relativePath)) {
        errors.push(`不允许发布的文件：${relativePath}（${rule.label}）`);
      }
    }

    if (relativePath.endsWith('.map')) {
      warnings.push(`包含 Source Map：${relativePath}`);
    }

    const extension = path.extname(entry.name).toLowerCase();
    if (!TEXT_EXTENSIONS.has(extension)) {
      continue;
    }

    const content = await readFile(fullPath, 'utf8');
    for (const rule of SECRET_PATTERNS) {
      if (rule.pattern.test(content)) {
        errors.push(`疑似敏感信息：${relativePath}（${rule.label}）`);
      }
    }

    if (extension === '.html' && /(src|href)="http:\/\/localhost/.test(content)) {
      warnings.push(`包含 localhost 绝对地址：${relativePath}`);
    }
  }

  return { errors, warnings, files, bytes };
}

const apps = await collectApps();

if (apps.length === 0) {
  console.log('apps/ 下暂无应用，跳过静态产物校验（基础设施阶段属正常）。');
  process.exit(0);
}

let failedApps = 0;

for (const app of apps) {
  const result = await validateApp(app);
  const status = result.errors.length > 0 ? 'FAIL' : 'OK';
  console.log(`\n[${status}] ${app.name} · ${result.files} 个文件 · ${formatBytes(result.bytes)}`);

  for (const warning of result.warnings) {
    console.warn(`  [WARN] ${warning}`);
  }
  for (const error of result.errors) {
    console.error(`  [ERROR] ${error}`);
  }

  if (result.errors.length > 0) {
    failedApps += 1;
  }
}

if (failedApps > 0) {
  console.error(`\n${failedApps}/${apps.length} 个应用静态产物校验失败。`);
  process.exit(1);
}

console.log(`\n[OK] ${apps.length} 个应用静态产物校验通过。`);
