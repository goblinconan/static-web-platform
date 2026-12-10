import { afterEach, describe, expect, it, vi } from 'vitest';
import { clamp, debounce, formatNumber, isExternalUrl, joinPath } from './index';

describe('clamp', () => {
  it('保留区间内的值', () => {
    expect(clamp(5, 1, 10)).toBe(5);
  });

  it('小于下界时返回下界', () => {
    expect(clamp(-3, 1, 10)).toBe(1);
  });

  it('大于上界时返回上界', () => {
    expect(clamp(42, 1, 10)).toBe(10);
  });
});

describe('formatNumber', () => {
  it('按中文习惯添加千分位', () => {
    expect(formatNumber(1234567)).toBe('1,234,567');
  });

  it('支持小数与格式化选项', () => {
    expect(formatNumber(0.256, 'zh-CN', { style: 'percent', maximumFractionDigits: 1 })).toBe(
      '25.6%',
    );
  });
});

describe('debounce', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('延迟结束后只执行一次并携带最后一次参数', () => {
    vi.useFakeTimers();
    const handler = vi.fn();
    const run = debounce(handler, 200);

    run('a');
    run('b');
    expect(handler).not.toHaveBeenCalled();

    vi.advanceTimersByTime(200);
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith('b');
  });
});

describe('isExternalUrl', () => {
  it('识别外部链接协议', () => {
    expect(isExternalUrl('https://example.com')).toBe(true);
    expect(isExternalUrl('//cdn.example.com/a.js')).toBe(true);
    expect(isExternalUrl('mailto:hi@example.com')).toBe(true);
    expect(isExternalUrl('tel:10086')).toBe(true);
  });

  it('站内路径与锚点不算外部链接', () => {
    expect(isExternalUrl('/about')).toBe(false);
    expect(isExternalUrl('#section')).toBe(false);
    expect(isExternalUrl('guide/getting-started')).toBe(false);
  });
});

describe('joinPath', () => {
  it('拼接多段路径并去除多余斜杠', () => {
    expect(joinPath('/blog/', '/posts/', 'hello')).toBe('/blog/posts/hello');
  });

  it('补充开头的斜杠', () => {
    expect(joinPath('guide', 'deploy')).toBe('/guide/deploy');
  });

  it('忽略空片段', () => {
    expect(joinPath('/', '', 'index.html')).toBe('/index.html');
  });
});
