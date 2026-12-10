import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../lib/theme';
import { cn } from '../lib/utils';

const navItems = [
  { to: '/', label: '首页' },
  { to: '/json', label: 'JSON' },
  { to: '/text', label: '文本' },
  { to: '/codec', label: '编解码' },
  { to: '/csv', label: 'CSV' },
];

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <NavLink to="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-brand to-brand-hover text-sm font-bold text-white">
              工
            </span>
            <span className="text-base font-semibold tracking-tight text-ink">星澜工具箱</span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex" aria-label="工具导航">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-brand-soft text-brand'
                      : 'text-subtle hover:bg-muted hover:text-ink',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-subtle transition-colors hover:bg-muted hover:text-ink"
              aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink md:hidden"
              aria-label={menuOpen ? '关闭导航' : '打开导航'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-line bg-surface md:hidden" aria-label="移动端工具导航">
            <div className="container-page flex flex-col gap-1 py-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-md px-3 py-2.5 text-sm',
                      isActive ? 'bg-brand-soft text-brand' : 'text-subtle hover:bg-muted',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="container-page flex-1 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="container-page flex flex-col gap-1 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 星澜工具箱 · Astro/React 静态模板示例</p>
          <p>所有数据仅在浏览器本地处理，不会上传到服务器。</p>
        </div>
      </footer>
    </div>
  );
}
