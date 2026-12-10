import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { DemoLayout } from './components/layout';
import type { TimeRange } from './lib/data';
import { OverviewPage } from './pages/overview';
import { TopologyPage } from './pages/topology';
import { TrafficPage } from './pages/traffic';

export function App() {
  const [range, setRange] = useState<TimeRange>('24h');
  const [live, setLive] = useState(true);

  return (
    <Routes>
      <Route
        element={<DemoLayout range={range} setRange={setRange} live={live} setLive={setLive} />}
      >
        <Route index element={<OverviewPage />} />
        <Route path="/traffic" element={<TrafficPage />} />
        <Route path="/topology" element={<TopologyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
