import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'large';
}

const statusConfig: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  draft: { label: 'Draft', color: 'bg-slate-100 text-slate-700 border-slate-200', icon: Clock },
  submitted: { label: 'Terkirim', color: 'bg-primary-50 text-primary-700 border-primary-200', icon: CheckCircle },
  pending: { label: 'Menunggu', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: Clock },
  verified: { label: 'Terverifikasi', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: CheckCircle },
  rejected: { label: 'Ditolak', color: 'bg-red-50 text-red-700 border-red-200', icon: XCircle },
  belum_mulai: { label: 'Belum Mulai', color: 'bg-slate-100 text-slate-700 border-slate-200', icon: Clock },
  sedang_mengerjakan: { label: 'Sedang Mengerjakan', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: AlertCircle },
  selesai: { label: 'Selesai', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: CheckCircle },
  proses: { label: 'Dalam Proses', color: 'bg-amber-50 text-amber-700 border-amber-200', icon: Clock },
  lulus: { label: 'LULUS', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: CheckCircle },
  tidak_lulus: { label: 'TIDAK LULUS', color: 'bg-red-50 text-red-700 border-red-200', icon: XCircle },
};

export default function StatusBadge({ status, variant = 'default' }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Clock,
  };
  const Icon = config.icon;

  if (variant === 'large') {
    return (
      <span className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${config.color}`}>
        <Icon className="h-5 w-5" />
        {config.label}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.color}`}>
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </span>
  );
}
