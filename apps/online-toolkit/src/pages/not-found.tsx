import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-xl font-semibold text-ink">工具不存在</h1>
      <p className="mt-2 max-w-md text-sm text-subtle">该工具可能已经下线或地址输入有误。</p>
      <Link
        to="/"
        className="mt-6 inline-flex h-9 items-center rounded-md bg-brand px-4 text-sm font-medium text-white hover:bg-brand-hover"
      >
        返回工具箱首页
      </Link>
    </div>
  );
}
