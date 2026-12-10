import { Outlet } from 'react-router-dom';
import { useUiStore } from '../../stores/ui';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';

export function AppLayout() {
  const toast = useUiStore((state) => state.toast);

  return (
    <div className="min-h-screen bg-page">
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {toast && (
        <div
          className="fixed right-4 bottom-4 z-50 rounded-md bg-[#0f172a] px-4 py-3 text-sm text-white shadow-lg"
          role="status"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
