import { formatNumber } from '@static-web/shared-utils';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { activities, orders, revenueTrend, userTrend, users } from '../../data/mock';

const currency = (value: number) =>
  formatNumber(value, 'zh-CN', { style: 'currency', currency: 'CNY', maximumFractionDigits: 0 });

function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 38 - ((value - min) / range) * 34;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-12 w-full" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const stats = [
  {
    label: '本月营收',
    value: currency(1284600),
    delta: '+12.4%',
    up: true,
    icon: DollarSign,
    trend: revenueTrend,
  },
  {
    label: '新增订单',
    value: formatNumber(386),
    delta: '+8.2%',
    up: true,
    icon: ShoppingCart,
    trend: [24, 28, 26, 34, 31, 38, 42, 40, 47, 51, 49, 56],
  },
  {
    label: '活跃用户',
    value: formatNumber(2148),
    delta: '+15.7%',
    up: true,
    icon: Users,
    trend: userTrend,
  },
  {
    label: '系统可用性',
    value: '99.98%',
    delta: '-0.01%',
    up: false,
    icon: Activity,
    trend: [99.9, 99.95, 99.92, 99.98, 99.97, 99.99, 99.96, 99.98, 99.97, 99.98, 99.99, 99.98],
  },
];

const orderStatusVariant = {
  已完成: 'success',
  处理中: 'default',
  待付款: 'warning',
} as const;

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-faint">2026 年 12 月 10 日 · 星期四</p>
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">早上好，陈可</h2>
        <p className="text-sm text-subtle">今天有 3 条新告警、2 条待处理审批。</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-soft text-brand">
                  <stat.icon className="h-4 w-4" />
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-success' : 'text-danger'}`}
                >
                  {stat.up ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {stat.delta}
                </span>
              </div>
              <p className="mt-4 text-xs text-faint">{stat.label}</p>
              <p className="mt-1 text-2xl font-semibold text-ink">{stat.value}</p>
              <div className={stat.up ? 'mt-3 text-brand' : 'mt-3 text-danger'}>
                <Sparkline values={stat.trend} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>最近订单</CardTitle>
              <CardDescription>最近 24 小时内更新的销售订单</CardDescription>
            </div>
            <Badge variant="secondary">今日 {orders.length} 笔</Badge>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-y border-line bg-muted/50 text-xs text-faint">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">订单号</th>
                    <th className="px-5 py-2.5 font-medium">客户</th>
                    <th className="px-5 py-2.5 font-medium">金额</th>
                    <th className="px-5 py-2.5 font-medium">状态</th>
                    <th className="px-5 py-2.5 font-medium">更新时间</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-muted/40">
                      <td className="px-5 py-3 font-mono text-xs text-subtle">{order.id}</td>
                      <td className="px-5 py-3 text-ink">{order.customer}</td>
                      <td className="px-5 py-3 text-ink">{currency(order.amount)}</td>
                      <td className="px-5 py-3">
                        <Badge variant={orderStatusVariant[order.status]}>{order.status}</Badge>
                      </td>
                      <td className="px-5 py-3 text-xs text-faint">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>团队动态</CardTitle>
              <CardDescription>成员最近的操作记录</CardDescription>
            </div>
            <Badge variant="outline">{users.length} 位成员</Badge>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {activities.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                    {item.user.slice(0, 1)}
                  </span>
                  <div>
                    <p className="text-sm text-ink">
                      <span className="font-medium">{item.user}</span> {item.action}
                    </p>
                    <p className="mt-0.5 text-xs text-faint">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
