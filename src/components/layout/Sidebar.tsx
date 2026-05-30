import {
  GraduationCap,
  LayoutDashboard,
  FileText,
  CreditCard,
  ClipboardCheck,
  Award,
  LogOut,
  Menu,
  X,
  Database,
  HardDrive,
} from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import type { AppPage } from '@/types';

const menuItems: { page: AppPage; label: string; icon: typeof LayoutDashboard }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { page: 'pendaftaran', label: 'Pendaftaran', icon: FileText },
  { page: 'pembayaran', label: 'Pembayaran', icon: CreditCard },
  { page: 'ujian', label: 'Ujian Seleksi', icon: ClipboardCheck },
  { page: 'pengumuman', label: 'Pengumuman', icon: Award },
];

export default function Sidebar() {
  const { currentPage, navigate, logout, profile, isSupabaseMode } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: AppPage) => {
    navigate(page);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg shadow-primary-200">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-tight">SPMB Online</h1>
            <p className="text-xs text-slate-500 leading-tight">PP Hitech</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-sm">
            {(profile?.nama_lengkap || 'S')[0].toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900 truncate">
              {profile?.nama_lengkap || 'Calon Santri'}
            </p>
            <p className="text-xs text-slate-500 truncate">Calon Santri Baru</p>
          </div>
        </div>
      </div>

      {/* Mode Indicator */}
      <div className="px-6 py-3 border-b border-slate-100">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
          isSupabaseMode 
            ? 'bg-emerald-50 text-emerald-700' 
            : 'bg-amber-50 text-amber-700'
        }`}>
          {isSupabaseMode ? (
            <>
              <Database className="h-3.5 w-3.5" />
              <span>Mode Supabase</span>
            </>
          ) : (
            <>
              <HardDrive className="h-3.5 w-3.5" />
              <span>Mode Demo</span>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.page;
          return (
            <button
              key={item.page}
              onClick={() => handleNav(item.page)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-primary-50 text-primary-700 shadow-sm border border-primary-100'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-primary-600' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
        >
          <LogOut className="h-5 w-5" />
          Keluar
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-primary-700">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">SPMB Online</span>
            {isSupabaseMode ? (
              <Database className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <HardDrive className="h-3.5 w-3.5 text-amber-600" />
            )}
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl animate-slideIn">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-72 bg-white border-r border-slate-100 z-30">
        {sidebarContent}
      </div>
    </>
  );
}
