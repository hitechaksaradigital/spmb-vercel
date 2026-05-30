import {
  FileText,
  CreditCard,
  ClipboardCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  Circle,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import StatusBadge from '@/components/ui/StatusBadge';

export default function DashboardPage() {
  const { navigate, profile, pendaftaran, pembayaran, ujian, pengumuman } = useApp();

  const steps = [
    {
      label: 'Pendaftaran',
      page: 'pendaftaran' as const,
      icon: FileText,
      status: pendaftaran?.status_pendaftaran || 'draft',
      completed: pendaftaran?.status_pendaftaran === 'submitted',
      desc: 'Lengkapi formulir data diri dan dokumen',
    },
    {
      label: 'Pembayaran',
      page: 'pembayaran' as const,
      icon: CreditCard,
      status: pembayaran?.status_pembayaran || 'pending',
      completed: pembayaran?.status_pembayaran === 'verified',
      desc: 'Bayar biaya pendaftaran & upload bukti',
    },
    {
      label: 'Ujian Seleksi',
      page: 'ujian' as const,
      icon: ClipboardCheck,
      status: ujian?.status_ujian || 'belum_mulai',
      completed: ujian?.status_ujian === 'selesai',
      desc: 'Kerjakan soal ujian masuk online',
    },
    {
      label: 'Pengumuman',
      page: 'pengumuman' as const,
      icon: Award,
      status: pengumuman?.status_kelulusan || 'proses',
      completed: pengumuman?.status_kelulusan === 'lulus',
      desc: 'Lihat hasil kelulusan & unduh surat',
    },
  ];

  const completedSteps = steps.filter((s) => s.completed).length;
  const progressPercent = Math.round((completedSteps / steps.length) * 100);

  return (
    <div className="animate-fadeIn">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-2xl p-6 sm:p-8 text-white mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Assalamu'alaikum, {profile?.nama_lengkap || 'Calon Santri'} 👋
          </h1>
          <p className="mt-2 text-primary-100 text-sm sm:text-base">
            Selamat datang di Sistem Penerimaan Murid Baru Pondok Pesantren Hitech.
          </p>

          {/* Progress */}
          <div className="mt-6 bg-white/10 backdrop-blur rounded-xl p-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium">Progress Pendaftaran</span>
              <span className="font-bold">{progressPercent}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-300 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-primary-200 mt-2">
              {completedSteps} dari {steps.length} tahap selesai
            </p>
          </div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <button
              key={step.page}
              onClick={() => navigate(step.page)}
              className="bg-white rounded-2xl border border-slate-100 p-5 text-left hover:shadow-lg hover:border-primary-100 transition-all duration-300 group hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    step.completed
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-slate-50 text-slate-400 group-hover:bg-primary-50 group-hover:text-primary-600'
                  } transition-colors`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400">Tahap {i + 1}</span>
                    </div>
                    <h3 className="font-bold text-slate-900">{step.label}</h3>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-primary-500 transition-colors" />
              </div>
              <p className="text-sm text-slate-500 mb-3">{step.desc}</p>
              <StatusBadge status={step.status} />
            </button>
          );
        })}
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-6">Timeline Pendaftaran</h2>
        <div className="space-y-0">
          {steps.map((step, i) => {
            const isCompleted = step.completed;
            const isActive = !isCompleted && (i === 0 || steps[i - 1].completed);
            return (
              <div key={step.page} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    isCompleted
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : isActive
                      ? 'bg-primary-500 border-primary-500 text-white animate-pulse-slow'
                      : 'bg-white border-slate-200 text-slate-400'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : isActive ? (
                      <AlertCircle className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-0.5 h-12 ${isCompleted ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                  )}
                </div>
                <div className="pb-8">
                  <p className={`text-sm font-semibold ${
                    isCompleted ? 'text-emerald-700' : isActive ? 'text-primary-700' : 'text-slate-500'
                  }`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
