import {
  Download,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Star,
  GraduationCap,
  CalendarDays,
  Trophy,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import StatusBadge from '@/components/ui/StatusBadge';

export default function PengumumanPage() {
  const { profile, ujian, pengumuman } = useApp();

  const status = pengumuman?.status_kelulusan || 'proses';
  const isLulus = status === 'lulus';
  const isTidakLulus = status === 'tidak_lulus';

  const handleDownloadPDF = () => {
    // Generate a simple PDF-like document using HTML and trigger download
    const content = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Surat Kelulusan - SPMB PP Hitech</title>
<style>
  @page { size: A4; margin: 2cm; }
  body { font-family: 'Times New Roman', serif; color: #1a1a1a; line-height: 1.8; margin: 0; padding: 40px; }
  .header { text-align: center; border-bottom: 3px double #1a1a1a; padding-bottom: 20px; margin-bottom: 30px; }
  .header h1 { font-size: 18px; margin: 0; letter-spacing: 2px; }
  .header h2 { font-size: 24px; margin: 5px 0; }
  .header p { font-size: 12px; margin: 2px 0; color: #555; }
  .title { text-align: center; margin: 30px 0; }
  .title h3 { font-size: 16px; text-decoration: underline; letter-spacing: 1px; }
  .title p { font-size: 12px; color: #555; }
  .content { margin: 20px 0; font-size: 14px; }
  .content table { margin: 20px auto; border-collapse: collapse; }
  .content td { padding: 5px 15px; font-size: 14px; }
  .content td:first-child { font-weight: normal; }
  .footer { margin-top: 50px; text-align: right; font-size: 14px; }
  .signature { margin-top: 80px; }
  .stamp { text-align: center; margin-top: 30px; padding: 15px; border: 2px solid #065f46; color: #065f46; font-weight: bold; display: inline-block; }
</style>
</head>
<body>
  <div class="header">
    <h1>YAYASAN PONDOK PESANTREN HITECH</h1>
    <h2>PONDOK PESANTREN HITECH</h2>
    <p>Jl. Pesantren No. 1, Kota Hitech | Telp: (021) 1234-5678</p>
    <p>Email: info@pesantren-hitech.ac.id | Website: www.pesantren-hitech.ac.id</p>
  </div>

  <div class="title">
    <h3>SURAT KETERANGAN KELULUSAN</h3>
    <p>Nomor: ${pengumuman?.no_surat || '-'}</p>
  </div>

  <div class="content">
    <p>Assalamu'alaikum Warahmatullahi Wabarakatuh,</p>
    <p>Dengan ini menerangkan bahwa:</p>
    
    <table>
      <tr><td>Nama Lengkap</td><td>:</td><td><strong>${profile?.nama_lengkap || '-'}</strong></td></tr>
      <tr><td>Asal Sekolah</td><td>:</td><td>${profile?.asal_sekolah || '-'}</td></tr>
      <tr><td>Tempat, Tgl. Lahir</td><td>:</td><td>${profile?.tempat_lahir || '-'}, ${profile?.tanggal_lahir ? new Date(profile.tanggal_lahir).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}</td></tr>
      <tr><td>Nilai Ujian Seleksi</td><td>:</td><td><strong>${ujian?.nilai_ujian || 0}/100</strong></td></tr>
    </table>

    <p>Berdasarkan hasil ujian seleksi penerimaan santri baru tahun ajaran ${new Date().getFullYear()}/${new Date().getFullYear() + 1}, yang bersangkutan dinyatakan:</p>
    
    <div style="text-align: center; margin: 25px 0;">
      <div class="stamp">✅ LULUS / DITERIMA</div>
    </div>

    <p>Sebagai calon santri baru Pondok Pesantren Hitech. Yang bersangkutan diharapkan melakukan daftar ulang paling lambat 14 hari setelah surat ini diterbitkan.</p>
    
    <p>Demikian surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.</p>
    <p>Wassalamu'alaikum Warahmatullahi Wabarakatuh.</p>
  </div>

  <div class="footer">
    <p>Kota Hitech, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
    <p>Panitia SPMB PP Hitech</p>
    <div class="signature">
      <p><strong><u>Dr. H. Ahmad Fathoni, M.Pd.I</u></strong></p>
      <p>Ketua Panitia</p>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Surat_Kelulusan_${(profile?.nama_lengkap || 'Santri').replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Pengumuman Kelulusan</h1>
        <p className="text-sm text-slate-500 mt-1">Hasil seleksi penerimaan santri baru Pondok Pesantren Hitech.</p>
      </div>

      {/* Main Result Card */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden max-w-2xl mx-auto">
        {/* Header */}
        <div className={`p-8 text-center ${
          isLulus
            ? 'bg-gradient-to-br from-emerald-500 to-emerald-700'
            : isTidakLulus
            ? 'bg-gradient-to-br from-red-500 to-red-700'
            : 'bg-gradient-to-br from-amber-500 to-amber-700'
        } text-white relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/3" />
          
          <div className="relative">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur mb-4">
              {isLulus ? (
                <Trophy className="h-10 w-10" />
              ) : isTidakLulus ? (
                <XCircle className="h-10 w-10" />
              ) : (
                <Clock className="h-10 w-10" />
              )}
            </div>

            <h2 className="text-3xl font-extrabold mb-2">
              {isLulus ? '🎉 SELAMAT!' : isTidakLulus ? 'Mohon Maaf' : 'Dalam Proses'}
            </h2>

            <StatusBadge status={status} variant="large" />

            {isLulus && (
              <p className="mt-4 text-emerald-100 max-w-md mx-auto">
                Anda dinyatakan <b>LULUS</b> seleksi penerimaan santri baru Pondok Pesantren Hitech!
              </p>
            )}
            {isTidakLulus && (
              <p className="mt-4 text-red-100 max-w-md mx-auto">
                Anda belum memenuhi kriteria kelulusan. Tetap semangat dan jangan menyerah!
              </p>
            )}
            {status === 'proses' && (
              <p className="mt-4 text-amber-100 max-w-md mx-auto">
                Hasil seleksi masih dalam proses penilaian. Silakan cek kembali nanti.
              </p>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Student info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <GraduationCap className="h-4 w-4" />
                <span className="text-xs font-medium">Nama</span>
              </div>
              <p className="font-bold text-slate-900">{profile?.nama_lengkap || '-'}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Star className="h-4 w-4" />
                <span className="text-xs font-medium">Nilai Ujian</span>
              </div>
              <p className="font-bold text-slate-900 text-2xl">
                {ujian?.nilai_ujian ?? '-'}<span className="text-sm text-slate-400">/100</span>
              </p>
            </div>
          </div>

          {/* Note */}
          {pengumuman?.catatan && (
            <div className={`rounded-xl p-4 ${
              isLulus ? 'bg-emerald-50 border border-emerald-100' : isTidakLulus ? 'bg-red-50 border border-red-100' : 'bg-amber-50 border border-amber-100'
            }`}>
              <div className="flex items-start gap-3">
                {isLulus ? (
                  <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                ) : isTidakLulus ? (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <Clock className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-800">Catatan</p>
                  <p className="text-sm text-slate-600 mt-1">{pengumuman.catatan}</p>
                </div>
              </div>
            </div>
          )}

          {/* Document number */}
          {pengumuman?.no_surat && (
            <div className="flex items-center justify-between bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-slate-400" />
                <span className="text-sm text-slate-500">No. Surat</span>
              </div>
              <span className="text-sm font-semibold text-slate-900 font-mono">{pengumuman.no_surat}</span>
            </div>
          )}

          {/* Date */}
          <div className="flex items-center justify-between bg-slate-50 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-500">Tanggal Pengumuman</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">
              {pengumuman?.created_at
                ? new Date(pengumuman.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : '-'}
            </span>
          </div>

          {/* Download Button */}
          {isLulus && (
            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={handleDownloadPDF}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold py-4 rounded-xl shadow-xl shadow-emerald-200 transition-all hover:shadow-2xl active:scale-[0.98]"
              >
                <Download className="h-5 w-5" />
                Unduh Surat Kelulusan
              </button>
              <p className="text-xs text-center text-slate-400 mt-3">
                Format: HTML (dapat dicetak/simpan sebagai PDF)
              </p>
            </div>
          )}

          {/* Retry info for failed */}
          {isTidakLulus && (
            <div className="pt-4 border-t border-slate-100">
              <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 text-center">
                <p className="text-sm text-primary-800 font-medium">
                  💪 Jangan berkecil hati! Anda masih bisa mendaftar di periode selanjutnya.
                </p>
                <p className="text-xs text-primary-600 mt-2">
                  Hubungi panitia untuk informasi lebih lanjut: (021) 1234-5678
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
