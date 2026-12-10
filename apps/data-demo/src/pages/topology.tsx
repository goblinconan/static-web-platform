import { useState } from 'react';
import { topologyLinks, topologyNodes } from '../lib/data';
import { cn } from '../lib/utils';

const statusColor = {
  healthy: '#22c55e',
  warning: '#f59e0b',
  offline: '#64748b',
} as const;

const statusLabel = {
  healthy: '健康',
  warning: '告警',
  offline: '离线',
} as const;

const WIDTH = 800;
const HEIGHT = 420;

export function TopologyPage() {
  const [selectedId, setSelectedId] = useState('gateway');
  const selected = topologyNodes.find((node) => node.id === selectedId) ?? topologyNodes[0];

  if (!selected) {
    return <p className="text-sm text-slate-400">暂无拓扑节点数据。</p>;
  }

  const nodeMap = new Map(topologyNodes.map((node) => [node.id, node]));
  const pointOf = (node: { x: number; y: number }) => ({
    x: (node.x / 100) * WIDTH,
    y: (node.y / 100) * HEIGHT,
  });

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <section className="panel p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-white">服务调用拓扑</h2>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            {(Object.keys(statusLabel) as (keyof typeof statusLabel)[]).map((status) => (
              <span key={status} className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: statusColor[status] }}
                />
                {statusLabel[status]}
              </span>
            ))}
          </div>
        </div>

        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full"
          role="img"
          aria-label="服务调用拓扑图"
        >
          {topologyLinks.map(([from, to]) => {
            const startNode = nodeMap.get(from);
            const endNode = nodeMap.get(to);
            if (!startNode || !endNode) {
              return null;
            }
            const start = pointOf(startNode);
            const end = pointOf(endNode);
            return (
              <line
                key={`${from}-${to}`}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
            );
          })}

          {topologyNodes.map((node) => {
            const point = pointOf(node);
            const active = node.id === selectedId;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${node.label}，${statusLabel[node.status]}`}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={30}
                  fill={statusColor[node.status]}
                  opacity={active ? 0.35 : 0.18}
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={20}
                  fill="#0f172a"
                  stroke={statusColor[node.status]}
                  strokeWidth={active ? 3 : 2}
                />
                <circle cx={point.x} cy={point.y} r={5} fill={statusColor[node.status]} />
                <text
                  x={point.x}
                  y={point.y + 44}
                  textAnchor="middle"
                  fill={active ? '#f8fafc' : '#94a3b8'}
                  fontSize={12}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </section>

      <aside className="space-y-4">
        <section className="panel p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-white">节点详情</h2>
            <span
              className="rounded-full px-2 py-0.5 text-xs"
              style={{
                backgroundColor: `${statusColor[selected.status]}1a`,
                color: statusColor[selected.status],
              }}
            >
              {statusLabel[selected.status]}
            </span>
          </div>
          <p className="mt-3 text-lg font-semibold text-white">{selected.label}</p>
          <p className="mt-1 text-sm text-slate-400">{selected.description}</p>
          <dl className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">节点 ID</dt>
              <dd className="font-mono text-xs text-slate-300">{selected.id}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">平均延迟</dt>
              <dd className="text-slate-200">{selected.latency}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">状态</dt>
              <dd className="text-slate-200">{statusLabel[selected.status]}</dd>
            </div>
          </dl>
        </section>

        <section className="panel p-4">
          <h2 className="text-sm font-medium text-white">全部节点</h2>
          <ul className="mt-3 space-y-1">
            {topologyNodes.map((node) => (
              <li key={node.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-md px-2.5 py-2 text-sm transition-colors',
                    node.id === selectedId
                      ? 'bg-white/10 text-white'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white',
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: statusColor[node.status] }}
                    />
                    {node.label}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{node.latency}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}
