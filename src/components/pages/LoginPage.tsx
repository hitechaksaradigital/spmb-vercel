import { useState } from 'react';
import { GraduationCap, Mail, Lock, ArrowLeft, LogIn, Eye, EyeOff, Database, HardDrive } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { isSupabaseConfigured } from '@/lib/supabase';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function LoginPage() {
  const { navigate, login, isLoading } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isSupabase = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-emerald-50 flex items-center justify-center px-4 py-12">
      {/* Back button */}
      <button
        onClick={() => navigate('home')}
        className="fixed top-4 left-4 flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 transition-colors z-10"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali
      </button>

      <div className="w-full max-w-md animate-fadeIn">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-xl shadow-primary-200 mb-4">
            <GraduationCap className="h-9 w-9 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Masuk ke SPMB</h1>
          <p className="text-sm text-slate-500 mt-2">Pondok Pesantren Hitech</p>
        </div>

        {/* Mode Notice */}
        {isSupabase ? (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-emerald-600" />
              <p className="text-sm text-emerald-800 font-medium">Mode Supabase</p>
            </div>
            <p className="text-xs text-emerald-600 mt-1">
              Aplikasi terhubung ke database Supabase. Gunakan akun yang sudah terdaftar.
            </p>
          </div>
        ) : (
          <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-amber-600" />
              <p className="text-sm text-amber-800 font-medium">Mode Demo (LocalStorage)</p>
            </div>
            <p className="text-xs text-amber-600 mt-1 mb-3">
              Gunakan akun demo untuk melihat data yang sudah terisi:
            </p>
            <div className="bg-white rounded-lg p-3 border border-amber-200">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">Email:</span>
                <code className="bg-amber-100 px-2 py-0.5 rounded font-mono text-amber-800">demo@pesantren.ac.id</code>
              </div>
              <div className="flex items-center justify-between text-xs mt-1.5">
                <span className="text-slate-600">Password:</span>
                <code className="bg-amber-100 px-2 py-0.5 rounded font-mono text-amber-800">demo123</code>
              </div>
            </div>
            <p className="text-xs text-amber-500 mt-2 italic">
              Atau gunakan email/password apapun untuk akun baru.
            </p>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
          {isLoading ? (
            <LoadingSpinner text="Memproses login..." />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="santri@pesantren-hitech.ac.id"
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
                    placeholder="Masukkan password"
                    className="w-full pl-11 pr-12 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                    required={isSupabase}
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

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-primary-200 transition-all hover:shadow-xl active:scale-[0.98]"
              >
                <LogIn className="h-5 w-5" />
                Masuk
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-slate-500 mt-6">
          Belum punya akun?{' '}
          <button onClick={() => navigate('register')} className="text-primary-600 font-semibold hover:underline">
            Daftar di sini
          </button>
        </p>
      </div>
    </div>
  );
}
