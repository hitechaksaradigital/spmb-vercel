import { AppProvider, useApp } from '@/context/AppContext';
import Toast from '@/components/ui/Toast';
import Sidebar from '@/components/layout/Sidebar';
import HomePage from '@/components/pages/HomePage';
import LoginPage from '@/components/pages/LoginPage';
import RegisterPage from '@/components/pages/RegisterPage';
import DashboardPage from '@/components/pages/DashboardPage';
import PendaftaranPage from '@/components/pages/PendaftaranPage';
import PembayaranPage from '@/components/pages/PembayaranPage';
import UjianPage from '@/components/pages/UjianPage';
import PengumumanPage from '@/components/pages/PengumumanPage';

function AppContent() {
  const { currentPage, error, successMessage, clearError, clearSuccess } = useApp();

  // Public pages (no sidebar)
  if (currentPage === 'home') return <HomePage />;
  if (currentPage === 'login') return (
    <>
      {error && <Toast message={error} type="error" onClose={clearError} />}
      {successMessage && <Toast message={successMessage} type="success" onClose={clearSuccess} />}
      <LoginPage />
    </>
  );
  if (currentPage === 'register') return (
    <>
      {error && <Toast message={error} type="error" onClose={clearError} />}
      {successMessage && <Toast message={successMessage} type="success" onClose={clearSuccess} />}
      <RegisterPage />
    </>
  );

  // Authenticated pages with sidebar
  const pageMap: Record<string, React.ReactNode> = {
    dashboard: <DashboardPage />,
    pendaftaran: <PendaftaranPage />,
    pembayaran: <PembayaranPage />,
    ujian: <UjianPage />,
    pengumuman: <PengumumanPage />,
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Toast notifications */}
      {error && <Toast message={error} type="error" onClose={clearError} />}
      {successMessage && <Toast message={successMessage} type="success" onClose={clearSuccess} />}

      <Sidebar />

      {/* Main Content */}
      <main className="lg:ml-72 pt-16 lg:pt-0">
        <div className="p-4 sm:p-6 lg:p-8 max-w-5xl">
          {pageMap[currentPage] || <DashboardPage />}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
