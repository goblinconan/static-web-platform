import { Activity, Network, Pause, Play, Radar } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { rangeLabels, type TimeRange } from '../lib/data';
import type { DemoContext } from '../lib/context';
import { cn } from '../lib/utils';

interface DemoLayoutProps extends Omit<DemoContext, 'setRange' | 'setLive'> {
  setRange: (range: TimeRange) => void;
  setLive: (live: boolean) => void;
}

const navItems = [
  { to: '/', label: '总览', icon: Radar, end: true },
  { to: '/traffic', label: '流量分析', icon: Activity, end: false },
  { to: '/topology', label: '服务拓扑', icon: Network, end: false },
];

const ranges: TimeRange[] = ['24h', '7d', '30d'];

export function DemoLayout({ range, setRange, live, setLive }: DemoLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1120]/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-sm font-bold text-white">
              数
            </span>
            <div>
              <p className="text-sm font-semibold text-white">星澜数据大屏</p>
              <p className="text-[11px] text-slate-500">模拟监控 · 每 3 秒刷新</p>
            </div>
          </div>

          <nav className="order-3 flex w-full gap-1 sm:order-none sm:w-auto" aria-label="页面导航">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors',
                    isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white',
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="flex rounded-md border border-white/10 p-0.5">
              {ranges.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRange(item)}
                  aria-pressed={range === item}
                  className={cn(
                    'rounded px-2.5 py-1 text-xs transition-colors',
                    range === item ? 'bg-[#2563eb] text-white' : 'text-slate-400 hover:text-white',
                  )}
                  title={rangeLabels[item]}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLive(!live)}
              className={cn(
                'flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors',
                live
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                  : 'border-white/10 text-slate-400 hover:text-white',
              )}
              aria-pressed={live}
            >
              {live ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {live ? '实时中' : '已暂停'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6">
        <Outlet context={{ range, setRange, live, setLive }} />
      </main>

      <footer className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-600">
        所有图表数据均由前端模拟生成，不连接任何真实服务。
      </footer>
    </div>
  );
}
