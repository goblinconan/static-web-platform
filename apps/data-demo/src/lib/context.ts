import type { TimeRange } from './data';

export interface DemoContext {
  range: TimeRange;
  setRange: (range: TimeRange) => void;
  live: boolean;
  setLive: (live: boolean) => void;
}
