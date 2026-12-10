import { Bell, Menu, Moon, Search, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { useUiStore } from '../../stores/ui';

const pageTitles: Record<string, string> = {
  '/dashboard': '工作台',
  '/users': '用户管理',
  '/resources': '资源管理',
  '/settings': '系统设置',
};

export function Topbar() {
  const location = useLocation();
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);

  const title = pageTitles[location.pathname] ?? '星澜控制台';

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/85 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="打开导航"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <h1 className="text-base font-semibold text-ink sm:text-lg">{title}</h1>

        <div className="ml-auto hidden w-64 items-center gap-2 rounded-md border border-line bg-page px-3 md:flex">
          <Search className="h-4 w-4 text-faint" />
          <input
            className="h-9 w-full bg-transparent text-sm text-ink outline-none placeholder:text-faint"
            placeholder="搜索用户、资源…"
            aria-label="全局搜索"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </Button>

        <Button variant="ghost" size="icon" aria-label="通知">
          <Bell className="h-4.5 w-4.5" />
        </Button>

        <div className="flex items-center gap-2 border-l border-line pl-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
            陈
          </span>
          <span className="hidden text-sm text-ink sm:block">陈可</span>
        </div>
      </div>
    </header>
  );
}
