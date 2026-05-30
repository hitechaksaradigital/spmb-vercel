import { useState } from 'react';
import {
  User,
  MapPin,
  Calendar,
  Phone,
  School,
  Users,
  Briefcase,
  FileUp,
  Save,
  Send,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import StatusBadge from '@/components/ui/StatusBadge';

export default function PendaftaranPage() {
  const { profile, pendaftaran, updateProfile, submitPendaftaran, uploadDokumen, isLoading, navigate, isSupabaseMode } = useApp();
  const [activeTab, setActiveTab] = useState(0);
  const [uploadingDoc, setUploadingDoc] = useState<string | null>(null);

  // Form state
  const [form, setForm] = useState({
    nama_lengkap: profile?.nama_lengkap || '',
    tempat_lahir: profile?.tempat_lahir || '',
    tanggal_lahir: profile?.tanggal_lahir || '',
    jenis_kelamin: profile?.jenis_kelamin || 'Laki-laki',
    no_hp: profile?.no_hp || '',
    alamat: profile?.alamat || '',
    asal_sekolah: profile?.asal_sekolah || '',
    nama_ayah: profile?.nama_ayah || '',
    nama_ibu: profile?.nama_ibu || '',
    no_hp_ortu: profile?.no_hp_ortu || '',
    pekerjaan_ayah: profile?.pekerjaan_ayah || '',
    pekerjaan_ibu: profile?.pekerjaan_ibu || '',
  });

  const [files, setFiles] = useState<{
    rapor: { name: string; url: string | null };
    ijazah: { name: string; url: string | null };
    foto: { name: string; url: string | null };
  }>({
    rapor: { name: pendaftaran?.rapor_url || '', url: pendaftaran?.rapor_url || null },
    ijazah: { name: pendaftaran?.ijazah_url || '', url: pendaftaran?.ijazah_url || null },
    foto: { name: pendaftaran?.foto_url || '', url: pendaftaran?.foto_url || null },
  });

  const isSubmitted = pendaftaran?.status_pendaftaran === 'submitted';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (type: 'rapor' | 'ijazah' | 'foto') => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingDoc(type);
    
    try {
      if (isSupabaseMode) {
        const url = await uploadDokumen(file, type);
        setFiles((prev) => ({ ...prev, [type]: { name: file.name, url } }));
      } else {
        // Demo mode - just store filename
        setFiles((prev) => ({ ...prev, [type]: { name: file.name, url: file.name } }));
      }
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploadingDoc(null);
    }
  };

  const removeFile = (type: 'rapor' | 'ijazah' | 'foto') => {
    setFiles((prev) => ({ ...prev, [type]: { name: '', url: null } }));
  };

  const handleSaveDraft = async () => {
    await updateProfile(form);
  };

  const handleSubmit = async () => {
    await updateProfile(form);
    await submitPendaftaran({
      rapor_url: files.rapor.url,
      ijazah_url: files.ijazah.url,
      foto_url: files.foto.url,
    });
  };

  const tabs = [
    { label: 'Data Diri', icon: User },
    { label: 'Data Orang Tua', icon: Users },
    { label: 'Berkas', icon: FileUp },
  ];

  if (isLoading && !uploadingDoc) {
    return <LoadingSpinner text="Menyimpan data..." />;
  }

  if (isSubmitted) {
    return (
      <div className="animate-fadeIn">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 mb-6">
            <CheckCircle className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Pendaftaran Terkirim!</h2>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            Formulir pendaftaran Anda telah berhasil dikirim. Silakan lanjutkan ke tahap pembayaran.
          </p>
          <StatusBadge status="submitted" variant="large" />

          {/* Summary */}
          <div className="mt-8 bg-slate-50 rounded-xl p-6 text-left max-w-lg mx-auto">
            <h3 className="font-semibold text-slate-900 mb-4">Ringkasan Data</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Nama Lengkap</span>
                <span className="font-medium text-slate-900">{profile?.nama_lengkap}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Asal Sekolah</span>
                <span className="font-medium text-slate-900">{profile?.asal_sekolah || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">No. HP</span>
                <span className="font-medium text-slate-900">{profile?.no_hp || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tanggal Daftar</span>
                <span className="font-medium text-slate-900">
                  {pendaftaran?.tanggal_daftar
                    ? new Date(pendaftaran.tanggal_daftar).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })
                    : '-'}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('pembayaran')}
            className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-200 hover:shadow-xl transition-all active:scale-95"
          >
            Lanjut ke Pembayaran
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Formulir Pendaftaran</h1>
        <p className="text-sm text-slate-500 mt-1">Lengkapi data diri, data orang tua, dan berkas pendukung.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab, i) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.label}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === i
                  ? 'bg-primary-50 text-primary-700 border border-primary-200 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 border border-transparent'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8">
        {/* Tab 0: Data Diri */}
        {activeTab === 0 && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><User className="h-4 w-4 text-slate-400" /> Nama Lengkap</span>
                </label>
                <input
                  name="nama_lengkap"
                  value={form.nama_lengkap}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><Phone className="h-4 w-4 text-slate-400" /> No. HP</span>
                </label>
                <input
                  name="no_hp"
                  value={form.no_hp}
                  onChange={handleChange}
                  placeholder="08xxxxxxxxxx"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-slate-400" /> Tempat Lahir</span>
                </label>
                <input
                  name="tempat_lahir"
                  value={form.tempat_lahir}
                  onChange={handleChange}
                  placeholder="Kota/Kabupaten"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-slate-400" /> Tanggal Lahir</span>
                </label>
                <input
                  type="date"
                  name="tanggal_lahir"
                  value={form.tanggal_lahir}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Jenis Kelamin</label>
                <select
                  name="jenis_kelamin"
                  value={form.jenis_kelamin}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all bg-white"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><School className="h-4 w-4 text-slate-400" /> Asal Sekolah</span>
                </label>
                <input
                  name="asal_sekolah"
                  value={form.asal_sekolah}
                  onChange={handleChange}
                  placeholder="Nama sekolah asal"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-slate-400" /> Alamat Lengkap</span>
              </label>
              <textarea
                name="alamat"
                value={form.alamat}
                onChange={handleChange}
                rows={3}
                placeholder="Masukkan alamat lengkap"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all resize-none"
              />
            </div>
          </div>
        )}

        {/* Tab 1: Data Orang Tua */}
        {activeTab === 1 && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-slate-400" /> Nama Ayah</span>
                </label>
                <input
                  name="nama_ayah"
                  value={form.nama_ayah}
                  onChange={handleChange}
                  placeholder="Nama lengkap ayah"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-slate-400" /> Pekerjaan Ayah</span>
                </label>
                <input
                  name="pekerjaan_ayah"
                  value={form.pekerjaan_ayah}
                  onChange={handleChange}
                  placeholder="Pekerjaan ayah"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-slate-400" /> Nama Ibu</span>
                </label>
                <input
                  name="nama_ibu"
                  value={form.nama_ibu}
                  onChange={handleChange}
                  placeholder="Nama lengkap ibu"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-slate-400" /> Pekerjaan Ibu</span>
                </label>
                <input
                  name="pekerjaan_ibu"
                  value={form.pekerjaan_ibu}
                  onChange={handleChange}
                  placeholder="Pekerjaan ibu"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                <span className="flex items-center gap-1.5"><Phone className="h-4 w-4 text-slate-400" /> No. HP Orang Tua/Wali</span>
              </label>
              <input
                name="no_hp_ortu"
                value={form.no_hp_ortu}
                onChange={handleChange}
                placeholder="08xxxxxxxxxx"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-100 outline-none text-sm transition-all"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Berkas */}
        {activeTab === 2 && (
          <div className="space-y-6">
            {[
              { key: 'rapor' as const, label: 'Rapor / Nilai Terakhir', desc: 'Upload scan/foto rapor semester terakhir (PDF/JPG/PNG, maks 5MB)' },
              { key: 'ijazah' as const, label: 'Ijazah / SKL', desc: 'Upload scan/foto ijazah atau Surat Keterangan Lulus (PDF/JPG/PNG, maks 5MB)' },
              { key: 'foto' as const, label: 'Pas Foto (3x4)', desc: 'Upload pas foto terbaru ukuran 3x4 dengan latar belakang merah/biru (JPG/PNG, maks 2MB)' },
            ].map((doc) => (
              <div key={doc.key} className="border border-slate-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{doc.label}</h3>
                    <p className="text-xs text-slate-500 mt-1">{doc.desc}</p>
                  </div>
                  {files[doc.key].name && !uploadingDoc && (
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                  )}
                </div>

                {uploadingDoc === doc.key ? (
                  <div className="flex items-center justify-center gap-2 py-4 text-primary-600">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-sm">Mengunggah...</span>
                  </div>
                ) : files[doc.key].name ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl py-3 px-4">
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                      <span className="text-sm text-emerald-700 font-medium truncate">{files[doc.key].name}</span>
                    </div>
                    <button
                      onClick={() => removeFile(doc.key)}
                      className="p-1 rounded-full hover:bg-emerald-100 text-emerald-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl py-4 px-4 cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 transition-all">
                    <FileUp className="h-5 w-5 text-slate-400" />
                    <span className="text-sm text-slate-500">Klik untuk memilih file</span>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange(doc.key)}
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Navigation & Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 pt-6 border-t border-slate-100 gap-3">
          <div className="flex gap-2 w-full sm:w-auto">
            {activeTab > 0 && (
              <button
                onClick={() => setActiveTab(activeTab - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                Sebelumnya
              </button>
            )}
            {activeTab < 2 && (
              <button
                onClick={() => setActiveTab(activeTab + 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
              >
                Selanjutnya
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleSaveDraft}
              disabled={isLoading}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              Simpan Draft
            </button>
            {activeTab === 2 && (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-200 hover:shadow-xl transition-all active:scale-95 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                Kirim Pendaftaran
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
