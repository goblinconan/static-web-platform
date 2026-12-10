import { BarChart, GaugeChart, LineChart, PieChart } from 'echarts/charts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import * as echarts from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { useEffect, useRef } from 'react';
import type { EChartsOption } from 'echarts';

echarts.use([
  LineChart,
  BarChart,
  PieChart,
  GaugeChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer,
]);

interface EChartProps {
  option: EChartsOption;
  className?: string;
  onPointClick?: (dataIndex: number) => void;
}

export function EChart({ option, className, onPointClick }: EChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ReturnType<typeof echarts.init> | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const chart = echarts.init(element);
    chartRef.current = chart;
    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(element);

    return () => {
      observer.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(option, true);
  }, [option]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !onPointClick) {
      return;
    }

    const handler = (params: unknown) => {
      if (typeof params === 'object' && params !== null && 'dataIndex' in params) {
        const index = (params as { dataIndex?: number }).dataIndex;
        if (typeof index === 'number') {
          onPointClick(index);
        }
      }
    };

    chart.on('click', handler);
    return () => {
      chart.off('click', handler);
    };
  }, [onPointClick]);

  return <div ref={containerRef} className={className ?? 'h-72 w-full'} />;
}
