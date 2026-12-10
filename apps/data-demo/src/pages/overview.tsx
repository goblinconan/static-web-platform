import { formatNumber } from '@static-web/shared-utils';
import type { EChartsOption } from 'echarts';
import { Activity, ArrowUpRight, Clock, Server, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { EChart } from '../components/echart';
import type { DemoContext } from '../lib/context';
import { buildTrend, channels, logs } from '../lib/data';

const levelStyle = {
  info: 'text-slate-400',
  warn: 'text-amber-400',
  error: 'text-red-400',
} as const;

export function OverviewPage() {
  const { range, live } = useOutletContext<DemoContext>();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!live) {
      return;
    }
    const timer = setInterval(() => setTick((value) => value + 1), 3000);
    return () => clearInterval(timer);
  }, [live]);

  const trend = useMemo(() => buildTrend(range), [range]);

  const totalTraffic = trend.traffic.reduce((sum, value) => sum + value, 0) + tick * 37;
  const conversion = (
    trend.conversion.reduce((sum, value) => sum + value, 0) / trend.conversion.length
  ).toFixed(2);
  const health = 96 - (tick % 3);

  const stats = [
    {
      label: '累计访问量',
      value: formatNumber(totalTraffic),
      delta: '+12.8%',
      icon: Users,
    },
    {
      label: '订单转化',
      value: `${conversion}%`,
      delta: '+0.6%',
      icon: ArrowUpRight,
    },
    {
      label: '平均响应时间',
      value: `${128 - (tick % 5)} ms`,
      delta: '-8 ms',
      icon: Clock,
    },
    {
      label: '在线服务',
      value: '12 / 12',
      delta: '全部正常',
      icon: Server,
    },
  ];

  const trendOption = useMemo<EChartsOption>(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#e2e8f0' },
      },
      legend: { top: 0, textStyle: { color: '#94a3b8' } },
      grid: { left: 8, right: 16, top: 36, bottom: 8, containLabel: true },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: trend.labels,
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#1e293b' } },
        axisLabel: { color: '#64748b' },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.1)' } },
        axisLabel: { color: '#64748b' },
      },
      series: [
        {
          name: '访问量',
          type: 'line',
          smooth: true,
          symbol: 'none',
          data: trend.traffic,
          lineStyle: { width: 2, color: '#3b82f6' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(59, 130, 246, 0.35)' },
                { offset: 1, color: 'rgba(59, 130, 246, 0)' },
              ],
            },
          },
        },
        {
          name: '订单量',
          type: 'line',
          smooth: true,
          symbol: 'none',
          data: trend.orders,
          lineStyle: { width: 2, color: '#22d3ee' },
        },
      ],
    }),
    [trend],
  );

  const channelOption = useMemo<EChartsOption>(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#e2e8f0' },
      },
      legend: {
        bottom: 0,
        textStyle: { color: '#94a3b8' },
        itemWidth: 8,
        itemHeight: 8,
      },
      series: [
        {
          type: 'pie',
          radius: ['52%', '74%'],
          center: ['50%', '44%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: '#0f172a', borderWidth: 2 },
          label: { show: false },
          data: channels,
          color: ['#3b82f6', '#22d3ee', '#a78bfa', '#f59e0b', '#64748b'],
        },
      ],
    }),
    [],
  );

  const gaugeOption = useMemo<EChartsOption>(
    () => ({
      backgroundColor: 'transparent',
      series: [
        {
          type: 'gauge',
          startAngle: 210,
          endAngle: -30,
          min: 0,
          max: 100,
          radius: '92%',
          progress: { show: true, width: 10, itemStyle: { color: '#22c55e' } },
          axisLine: { lineStyle: { width: 10, color: [[1, '#1e293b']] } },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          pointer: { show: false },
          anchor: { show: false },
          title: { show: true, offsetCenter: [0, '34%'], color: '#64748b', fontSize: 12 },
          detail: {
            valueAnimation: true,
            offsetCenter: [0, '0%'],
            fontSize: 30,
            fontWeight: 600,
            color: '#f8fafc',
            formatter: '{value}%',
          },
          data: [{ value: health, name: '系统健康度' }],
        },
      ],
    }),
    [health],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="panel p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-slate-500" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-white tabular-nums">{stat.value}</p>
            <p className="mt-1 text-xs text-emerald-400">{stat.delta}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="panel p-4 xl:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-medium text-white">
              <Activity className="h-4 w-4 text-[#3b82f6]" />
              访问与订单趋势
            </h2>
            <span className="text-xs text-slate-500">{live ? '实时刷新' : '已暂停'}</span>
          </div>
          <EChart option={trendOption} className="h-72 w-full" />
        </section>

        <section className="panel p-4">
          <h2 className="mb-2 text-sm font-medium text-white">系统健康度</h2>
          <EChart option={gaugeOption} className="h-72 w-full" />
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="panel p-4">
          <h2 className="mb-2 text-sm font-medium text-white">访问渠道分布</h2>
          <EChart option={channelOption} className="h-64 w-full" />
        </section>

        <section className="panel p-4 xl:col-span-2">
          <h2 className="mb-3 text-sm font-medium text-white">实时事件</h2>
          <ul className="space-y-2.5">
            {logs.map((log) => (
              <li key={log.id} className="flex items-start gap-3 text-sm">
                <span className="font-mono text-xs text-slate-600">{log.time}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                    log.level === 'error'
                      ? 'bg-red-500/10 text-red-400'
                      : log.level === 'warn'
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'bg-slate-500/10 text-slate-400'
                  }`}
                >
                  {log.level}
                </span>
                <span className={levelStyle[log.level]}>{log.message}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
