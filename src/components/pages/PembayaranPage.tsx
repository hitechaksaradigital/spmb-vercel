import { useState, useRef } from 'react';
import {
  CreditCard,
  Upload,
  CheckCircle,
  Clock,
  XCircle,
  Copy,
  Building2,
  Receipt,
  ArrowRight,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';

export default function PembayaranPage() {
  const { pembayaran, uploadBuktiTransfer, isLoading, navigate, isSupabaseMode, refreshData } = useApp();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [copied, setCopied] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const status = pembayaran?.status_pembayaran || 'pending';
  const hasUpload = !!pembayaran?.bukti_transfer_url;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (selectedFile) {
      await uploadBuktiTransfer(selectedFile);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshData();
    setIsRefreshing(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return <LoadingSpinner text="Mengunggah bukti transfer..." />;
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Pembayaran</h1>
          <p className="text-sm text-slate-500 mt-1">Lakukan pembayaran biaya pendaftaran dan unggah bukti transfer.</p>
        </div>
        {isSupabaseMode && (
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Payment Info */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-emerald-100">Biaya Pendaftaran</p>
                <p className="text-2xl font-extrabold">Rp 350.000</p>
              </div>
            </div>
            <p className="text-sm text-emerald-100">
              Pembayaran satu kali untuk proses seleksi calon santri baru.
            </p>
          </div>

          <div className="p-6 space-y-5">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-slate-400" />
              Informasi Rekening
            </h3>

            {[
              { label: 'Bank', value: 'Bank Syariah Indonesia (BSI)' },
              { label: 'No. Rekening', value: '7171 0088 9900', copyable: true },
              { label: 'Atas Nama', value: 'Yayasan Pondok Pesantren Hitech' },
              { label: 'Kode Transfer', value: 'SPMB-2025-' + (pembayaran?.id?.slice(-4) || '0001'), copyable: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-500">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">{item.value}</span>
                  {item.copyable && (
                    <button
                      onClick={() => copyToClipboard(item.value)}
                      className="p-1 rounded hover:bg-slate-100 transition-colors"
                      title="Salin"
                    >
                      <Copy className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {copied && (
              <div className="flex items-center gap-2 text-emerald-600 text-xs font-medium">
                <CheckCircle className="h-3.5 w-3.5" />
                Tersalin!
              </div>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-amber-700">
                  <p className="font-semibold">Penting:</p>
                  <ul className="mt-1 space-y-1 list-disc ml-4">
                    <li>Pastikan jumlah transfer sesuai: <b>Rp 350.000</b></li>
                    <li>Sertakan kode transfer pada berita/catatan</li>
                    <li>Verifikasi dilakukan maks. 2×24 jam</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upload & Status */}
        <div className="space-y-6">
          {/* Status Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Receipt className="h-5 w-5 text-slate-400" />
              Status Pembayaran
            </h3>

            <div className="flex items-center gap-4 mb-4">
              <StatusBadge status={status} variant="large" />
            </div>

            {status === 'pending' && !hasUpload && (
              <p className="text-sm text-slate-500">
                Belum ada bukti transfer. Silakan lakukan pembayaran dan unggah bukti transfer.
              </p>
            )}
            {status === 'pending' && hasUpload && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-amber-500" />
                  <div>
                    <p className="text-sm font-semibold text-amber-800">Menunggu Verifikasi</p>
                    <p className="text-xs text-amber-600 mt-1">
                      Bukti transfer telah diunggah. Admin sedang memverifikasi pembayaran Anda.
                    </p>
                  </div>
                </div>
              </div>
            )}
            {status === 'verified' && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-800">Pembayaran Terverifikasi</p>
                    <p className="text-xs text-emerald-600 mt-1">
                      Pembayaran Anda telah dikonfirmasi. Silakan lanjut ke ujian seleksi.
                    </p>
                  </div>
                </div>
              </div>
            )}
            {status === 'rejected' && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="text-sm font-semibold text-red-800">Pembayaran Ditolak</p>
                    <p className="text-xs text-red-600 mt-1">
                      {pembayaran?.catatan_admin || 'Bukti transfer tidak valid. Silakan unggah ulang.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {pembayaran?.updated_at && hasUpload && (
              <p className="text-xs text-slate-400 mt-3">
                Terakhir diperbarui:{' '}
                {new Date(pembayaran.updated_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            )}
          </div>

          {/* Upload Form */}
          {(status === 'pending' || status === 'rejected') && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Upload className="h-5 w-5 text-slate-400" />
                Unggah Bukti Transfer
              </h3>

              <label className="block border-2 border-dashed border-slate-200 rounded-xl p-8 text-center cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 transition-all">
                <Upload className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                <p className="text-sm font-medium text-slate-600">
                  {selectedFile?.name || 'Klik atau drag & drop bukti transfer'}
                </p>
                <p className="text-xs text-slate-400 mt-1">JPG, PNG, atau PDF (maks 5MB)</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={handleFileSelect}
                />
              </label>

              {selectedFile && (
                <div className="mt-4 flex items-center justify-between bg-primary-50 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary-600" />
                    <span className="text-sm text-primary-700 font-medium truncate max-w-[200px]">{selectedFile.name}</span>
                  </div>
                  <button
                    onClick={handleUpload}
                    disabled={isLoading}
                    className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow hover:shadow-lg transition-all active:scale-95 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    Unggah
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Simulate Actions - Demo */}
          {!isSupabaseMode && (
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-700 mb-3 text-sm">🔧 Simulasi (Mode Demo)</h3>
              <p className="text-xs text-slate-500 mb-4">
                Dalam mode demo, Anda bisa mensimulasikan verifikasi pembayaran:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    const updated = { ...pembayaran!, status_pembayaran: 'verified' as const, updated_at: new Date().toISOString() };
                    localStorage.setItem('spmb_pembayaran', JSON.stringify(updated));
                    window.location.reload();
                  }}
                  className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg font-medium hover:bg-emerald-200 transition-colors"
                >
                  ✅ Simulasi Terverifikasi
                </button>
                <button
                  onClick={() => {
                    const updated = { ...pembayaran!, status_pembayaran: 'rejected' as const, catatan_admin: 'Nominal tidak sesuai', updated_at: new Date().toISOString() };
                    localStorage.setItem('spmb_pembayaran', JSON.stringify(updated));
                    window.location.reload();
                  }}
                  className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded-lg font-medium hover:bg-red-200 transition-colors"
                >
                  ❌ Simulasi Ditolak
                </button>
              </div>
            </div>
          )}

          {status === 'verified' && (
            <button
              onClick={() => navigate('ujian')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-primary-200 hover:shadow-xl transition-all active:scale-95"
            >
              Lanjut ke Ujian Seleksi
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
