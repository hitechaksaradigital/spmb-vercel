import { useState } from 'react';
import { GraduationCap, Mail, Lock, User, ArrowLeft, UserPlus, Eye, EyeOff, Database, HardDrive } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { isSupabaseConfigured } from '@/lib/supabase';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function RegisterPage() {
  const { navigate, register, isLoading } = useApp();
  const [namaLengkap, setNamaLengkap] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');

  const isSupabase = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (password !== confirmPassword) {
      setLocalError('Password dan konfirmasi password tidak cocok');
      return;
    }
    if (isSupabase && password.length < 6) {
      setLocalError('Password minimal 6 karakter');
      return;
    }

    await register(email, password, namaLengkap);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-emerald-50 flex items-center justify-center px-4 py-12">
      <button
        onClick={() => navigate('home')}
        className="fixed top-4 left-4 flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 transition-colors z-10"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali
      </button>

      <div className="w-full max-w-md animate-fadeIn">
        <div className="text-center mb-8">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-xl shadow-emerald-200 mb-4">
            <GraduationCap className="h-9 w-9 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Daftar Akun SPMB</h1>
          <p className="text-sm text-slate-500 mt-2">Buat akun untuk memulai pendaftaran</p>
        </div>

        {/* Mode Notice */}
        {isSupabase ? (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-emerald-600" />
              <p className="text-sm text-emerald-800 font-medium">Mode Supabase</p>
            </div>
            <p className="text-xs text-emerald-600 mt-1">
              Akun akan disimpan di database Supabase. Email verifikasi mungkin diperlukan.
            </p>
          </div>
        ) : (
          <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-amber-600" />
              <p className="text-sm text-amber-800 font-medium">Mode Demo (LocalStorage)</p>
            </div>
            <p className="text-xs text-amber-600 mt-1">
              Supabase tidak dikonfigurasi. Data akan disimpan di browser lokal Anda.
            </p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
          {isLoading ? (
            <LoadingSpinner text="Membuat akun..." />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {localError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-sm text-red-700">{localError}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={namaLengkap}
                    onChange={(e) => setNamaLengkap(e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isSupabase ? "Minimal 6 karakter" : "Password apapun"}
                    className="w-full pl-11 pr-12 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Konfirmasi Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi password"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-emerald-200 transition-all hover:shadow-xl active:scale-[0.98]"
              >
                <UserPlus className="h-5 w-5" />
                Buat Akun
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-slate-500 mt-6">
          Sudah punya akun?{' '}
          <button onClick={() => navigate('login')} className="text-primary-600 font-semibold hover:underline">
            Masuk di sini
          </button>
        </p>
      </div>
    </div>
  );
}
