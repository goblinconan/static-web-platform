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

const DEFAULT_BUDGETS = {
  totalBytes: 2.5 * 1024 * 1024,
  jsBytes: 800 * 1024,
  cssBytes: 300 * 1024,
};

const NON_LOCAL_REFERENCE_PREFIXES = [
  'http://',
  'https://',
  '//',
  'mailto:',
  'tel:',
  'javascript:',
  'data:',
  '#',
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
      budgets: { ...DEFAULT_BUDGETS, ...(pkg.staticWeb?.budgets ?? {}) },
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

function decodePath(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function shouldSkipReference(reference) {
  const value = reference.trim();
  if (value.length === 0 || value.startsWith('#')) {
    return true;
  }
  return NON_LOCAL_REFERENCE_PREFIXES.some((prefix) => value.startsWith(prefix));
}

function resolveReference(outputDir, htmlFile, reference) {
  const cleaned = decodePath(reference.split('#')[0]?.split('?')[0] ?? '').trim();
  if (cleaned.length === 0) {
    return null;
  }

  const base = cleaned.startsWith('/')
    ? path.join(outputDir, cleaned.replace(/^\/+/, ''))
    : path.resolve(path.dirname(htmlFile), cleaned);

  const candidates = [];
  if (cleaned.endsWith('/')) {
    candidates.push(path.join(base, 'index.html'));
  } else {
    candidates.push(base);
    if (path.extname(base) === '') {
      candidates.push(`${base}.html`, path.join(base, 'index.html'));
    }
  }

  return candidates.find((candidate) => existsSync(candidate)) ?? candidates[0];
}

async function checkReferences(app, htmlFiles) {
  const missing = new Set();

  for (const htmlFile of htmlFiles) {
    const content = await readFile(htmlFile, 'utf8');
    const relativeHtml = path.relative(app.outputDir, htmlFile).split(path.sep).join('/');

    for (const match of content.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
      const reference = match[1] ?? '';
      if (shouldSkipReference(reference)) {
        continue;
      }

      const target = resolveReference(app.outputDir, htmlFile, reference);
      if (target === null || existsSync(target)) {
        continue;
      }

      missing.add(`${relativeHtml} → ${reference}`);
    }
  }

  return missing;
}

function checkBudgets(app, fileEntries, totalBytes) {
  const errors = [];

  if (totalBytes > app.budgets.totalBytes) {
    errors.push(
      `产物体积 ${formatBytes(totalBytes)} 超出预算 ${formatBytes(app.budgets.totalBytes)}`,
    );
  }

  for (const file of fileEntries) {
    if (file.relativePath.endsWith('.js') && file.bytes > app.budgets.jsBytes) {
      errors.push(
        `JS 单文件 ${file.relativePath} 体积 ${formatBytes(file.bytes)} 超出预算 ${formatBytes(app.budgets.jsBytes)}`,
      );
    }
    if (file.relativePath.endsWith('.css') && file.bytes > app.budgets.cssBytes) {
      errors.push(
        `CSS 单文件 ${file.relativePath} 体积 ${formatBytes(file.bytes)} 超出预算 ${formatBytes(app.budgets.cssBytes)}`,
      );
    }
  }

  return errors;
}

async function validateApp(app) {
  const errors = [];
  const warnings = [];

  if (!existsSync(app.outputDir)) {
    warnings.push(`未找到构建产物：${path.relative(rootDir, app.outputDir)}（尚未构建则属正常）`);
    return { errors, warnings, files: 0, bytes: 0, largest: null };
  }

  if (!existsSync(path.join(app.outputDir, 'index.html'))) {
    errors.push('缺少 index.html');
  }

  const entries = await readdir(app.outputDir, { recursive: true, withFileTypes: true });
  let bytes = 0;
  const fileEntries = [];
  const htmlFiles = [];

  for (const entry of entries) {
    if (!entry.isFile()) {
      continue;
    }

    const fullPath = path.join(entry.parentPath ?? entry.path, entry.name);
    const relativePath = path.relative(app.outputDir, fullPath).split(path.sep).join('/');
    const fileStat = await stat(fullPath);
    fileEntries.push({ fullPath, relativePath, bytes: fileStat.size });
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
    if (extension === '.html') {
      htmlFiles.push(fullPath);
    }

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

  for (const missing of await checkReferences(app, htmlFiles)) {
    errors.push(`内部链接或资源缺失：${missing}`);
  }

  errors.push(...checkBudgets(app, fileEntries, bytes));

  const largest = [...fileEntries].sort((a, b) => b.bytes - a.bytes)[0] ?? null;
  return { errors, warnings, files: fileEntries.length, bytes, largest };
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
  const largestLabel = result.largest
    ? ` · 最大 ${result.largest.relativePath} ${formatBytes(result.largest.bytes)}`
    : '';
  console.log(
    `\n[${status}] ${app.name} · ${result.files} 个文件 · ${formatBytes(result.bytes)}${largestLabel}`,
  );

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
