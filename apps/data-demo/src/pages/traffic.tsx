import { formatNumber } from '@static-web/shared-utils';
import type { EChartsOption } from 'echarts';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { EChart } from '../components/echart';
import type { DemoContext } from '../lib/context';
import { buildTrend, channels, devices } from '../lib/data';

export function TrafficPage() {
  const { range, live } = useOutletContext<DemoContext>();
  const [tick, setTick] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (!live) {
      return;
    }
    const timer = setInterval(() => setTick((value) => value + 1), 3000);
    return () => clearInterval(timer);
  }, [live]);

  const trend = useMemo(() => buildTrend(range), [range]);
  useEffect(() => setSelected(null), [trend]);

  const activeIndex = Math.min(selected ?? trend.labels.length - 1, trend.labels.length - 1);
  const activeLabel = trend.labels[activeIndex] ?? '—';
  const activeTraffic = (trend.traffic[activeIndex] ?? 0) + tick * 7;
  const activeOrders = trend.orders[activeIndex] ?? 0;
  const activeConversion = trend.conversion[activeIndex] ?? 0;

  const handlePointClick = useCallback((index: number) => setSelected(index), []);

  const mixOption = useMemo<EChartsOption>(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#e2e8f0' },
      },
      legend: { top: 0, textStyle: { color: '#94a3b8' } },
      grid: { left: 8, right: 8, top: 36, bottom: 8, containLabel: true },
      xAxis: {
        type: 'category',
        data: trend.labels,
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#1e293b' } },
        axisLabel: { color: '#64748b' },
      },
      yAxis: [
        {
          type: 'value',
          name: '访问量',
          nameTextStyle: { color: '#64748b' },
          splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.1)' } },
          axisLabel: { color: '#64748b' },
        },
        {
          type: 'value',
          name: '订单量',
          nameTextStyle: { color: '#64748b' },
          splitLine: { show: false },
          axisLabel: { color: '#64748b' },
        },
      ],
      series: [
        {
          name: '访问量',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 5,
          data: trend.traffic,
          lineStyle: { width: 2, color: '#3b82f6' },
          itemStyle: { color: '#3b82f6' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(59, 130, 246, 0.3)' },
                { offset: 1, color: 'rgba(59, 130, 246, 0)' },
              ],
            },
          },
        },
        {
          name: '订单量',
          type: 'bar',
          yAxisIndex: 1,
          barWidth: 8,
          data: trend.orders,
          itemStyle: { color: 'rgba(34, 211, 238, 0.6)', borderRadius: [3, 3, 0, 0] },
        },
      ],
    }),
    [trend],
  );

  const deviceOption = useMemo<EChartsOption>(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#e2e8f0' },
      },
      legend: { bottom: 0, textStyle: { color: '#94a3b8' } },
      series: [
        {
          type: 'pie',
          radius: ['48%', '72%'],
          center: ['50%', '44%'],
          itemStyle: { borderColor: '#0f172a', borderWidth: 2 },
          label: { color: '#94a3b8', formatter: '{d}%' },
          data: devices,
          color: ['#3b82f6', '#22d3ee', '#a78bfa'],
        },
      ],
    }),
    [],
  );

  const channelOption = useMemo<EChartsOption>(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#e2e8f0' },
      },
      grid: { left: 8, right: 24, top: 8, bottom: 8, containLabel: true },
      xAxis: {
        type: 'value',
        max: 40,
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.1)' } },
        axisLabel: { color: '#64748b', formatter: '{value}%' },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: channels.map((item) => item.name),
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: { color: '#94a3b8' },
      },
      series: [
        {
          type: 'bar',
          barWidth: 12,
          data: channels.map((item) => item.value),
          itemStyle: { color: '#3b82f6', borderRadius: [0, 6, 6, 0] },
          label: { show: true, position: 'right', color: '#94a3b8', formatter: '{c}%' },
        },
      ],
    }),
    [],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="panel p-4">
          <p className="text-xs text-slate-500">峰值访问</p>
          <p className="mt-1 text-2xl font-semibold text-white tabular-nums">
            {formatNumber(Math.max(...trend.traffic))}
          </p>
        </div>
        <div className="panel p-4">
          <p className="text-xs text-slate-500">平均转化率</p>
          <p className="mt-1 text-2xl font-semibold text-white tabular-nums">
            {(
              trend.conversion.reduce((sum, value) => sum + value, 0) / trend.conversion.length
            ).toFixed(2)}
            %
          </p>
        </div>
        <div className="panel p-4">
          <p className="text-xs text-slate-500">总订单量</p>
          <p className="mt-1 text-2xl font-semibold text-white tabular-nums">
            {formatNumber(trend.orders.reduce((sum, value) => sum + value, 0) + tick * 3)}
          </p>
        </div>
        <div className="panel p-4">
          <p className="text-xs text-slate-500">数据点</p>
          <p className="mt-1 text-2xl font-semibold text-white tabular-nums">
            {trend.labels.length}
          </p>
        </div>
      </div>

      <section className="panel p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-white">访问量与订单量（点击折线查看详情）</h2>
          <span className="text-xs text-slate-500">{live ? '实时刷新' : '已暂停'}</span>
        </div>
        <EChart option={mixOption} className="h-80 w-full" onPointClick={handlePointClick} />

        <div className="mt-3 grid gap-3 border-t border-white/10 pt-3 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">选中时间点</p>
            <p className="mt-1 text-sm font-medium text-white">{activeLabel}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">访问量</p>
            <p className="mt-1 text-sm font-medium text-white tabular-nums">
              {formatNumber(activeTraffic)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">转化率</p>
            <p className="mt-1 text-sm font-medium text-white tabular-nums">{activeConversion}%</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">订单量</p>
            <p className="mt-1 text-sm font-medium text-white tabular-nums">
              {formatNumber(activeOrders)}
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="panel p-4">
          <h2 className="mb-2 text-sm font-medium text-white">设备占比</h2>
          <EChart option={deviceOption} className="h-64 w-full" />
        </section>
        <section className="panel p-4">
          <h2 className="mb-2 text-sm font-medium text-white">渠道占比</h2>
          <EChart option={channelOption} className="h-64 w-full" />
        </section>
      </div>
    </div>
  );
}
