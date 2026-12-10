import { Server, Database, Network, Gauge } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { resources, type Resource } from '../../data/mock';
import { useUiStore } from '../../stores/ui';
import { cn } from '../../lib/utils';

const tabs = ['全部', '计算', '存储', '网络'] as const;

const typeIcon = {
  计算: Server,
  存储: Database,
  网络: Network,
} as const;

const statusVariant: Record<Resource['status'], 'success' | 'warning' | 'secondary'> = {
  运行中: 'success',
  维护中: 'warning',
  已停止: 'secondary',
};

function usageColor(usage: number) {
  if (usage >= 85) return 'bg-danger';
  if (usage >= 70) return 'bg-warning';
  return 'bg-brand';
}

export function ResourcesPage() {
  const notify = useUiStore((state) => state.notify);
  const [tab, setTab] = useState<(typeof tabs)[number]>('全部');

  const filtered = resources.filter((resource) => tab === '全部' || resource.type === tab);
  const running = resources.filter((resource) => resource.status === '运行中').length;
  const averageUsage = Math.round(
    resources.reduce((sum, resource) => sum + resource.usage, 0) / resources.length,
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-soft text-brand">
              <Server className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-faint">资源总数</p>
              <p className="text-xl font-semibold text-ink">{resources.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-success/10 text-success">
              <Gauge className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-faint">运行中</p>
              <p className="text-xl font-semibold text-ink">{running}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-warning/10 text-warning">
              <Database className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-faint">平均使用率</p>
              <p className="text-xl font-semibold text-ink">{averageUsage}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={cn(
              'rounded-md border px-3.5 py-1.5 text-sm transition-colors',
              tab === item
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-line bg-surface text-subtle hover:bg-muted',
            )}
            aria-pressed={tab === item}
          >
            {item}
            {item !== '全部' && (
              <span className="ml-1.5 text-xs text-faint">
                {resources.filter((resource) => resource.type === item).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((resource) => {
          const Icon = typeIcon[resource.type];
          return (
            <Card key={resource.id}>
              <CardHeader className="flex-row items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-subtle">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <CardTitle className="text-sm">{resource.name}</CardTitle>
                    <CardDescription className="text-xs">
                      {resource.id} · {resource.region}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant={statusVariant[resource.status]}>{resource.status}</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-faint">{resource.spec}</p>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-faint">使用率</span>
                    <span className="font-medium text-ink">{resource.usage}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn('h-full rounded-full', usageColor(resource.usage))}
                      style={{ width: `${resource.usage}%` }}
                    />
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                  disabled={resource.status === '已停止'}
                  onClick={() => notify(`已提交 ${resource.name} 扩容申请（演示）`)}
                >
                  扩容
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
