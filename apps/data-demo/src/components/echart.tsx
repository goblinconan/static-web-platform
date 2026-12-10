import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

interface EChartProps {
  option: echarts.EChartsOption;
  className?: string;
  onPointClick?: (dataIndex: number) => void;
}

export function EChart({ option, className, onPointClick }: EChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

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
