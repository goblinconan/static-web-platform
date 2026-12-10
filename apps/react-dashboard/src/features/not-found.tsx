import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h2 className="mt-4 text-xl font-semibold text-ink">页面不存在</h2>
      <p className="mt-2 max-w-md text-sm text-subtle">
        你访问的控制台页面可能已经移动或删除，请返回工作台继续操作。
      </p>
      <Link
        to="/dashboard"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
      >
        返回工作台
      </Link>
    </div>
  );
}
