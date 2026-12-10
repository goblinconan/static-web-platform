import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout';
import { CodecPage } from './pages/codec';
import { CsvPage } from './pages/csv';
import { HomePage } from './pages/home';
import { JsonPage } from './pages/json';
import { NotFoundPage } from './pages/not-found';
import { TextPage } from './pages/text';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/json" element={<JsonPage />} />
        <Route path="/text" element={<TextPage />} />
        <Route path="/codec" element={<CodecPage />} />
        <Route path="/csv" element={<CsvPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
