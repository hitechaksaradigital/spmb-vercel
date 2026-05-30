import {
  BookOpen,
  GraduationCap,
  Shield,
  Users,
  ChevronRight,
  Wifi,
  Clock,
  FileText,
  CreditCard,
  ClipboardCheck,
  Award,
  Star,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function HomePage() {
  const { navigate } = useApp();

  const features = [
    {
      icon: FileText,
      title: 'Pendaftaran Online',
      desc: 'Formulir pendaftaran digital yang mudah dan cepat tanpa perlu datang ke lokasi.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: CreditCard,
      title: 'Pembayaran Digital',
      desc: 'Upload bukti transfer dengan verifikasi otomatis dan tracking status pembayaran.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: ClipboardCheck,
      title: 'Ujian Online (CBT)',
      desc: 'Tes seleksi akademis & keagamaan berbasis komputer dengan timer dan skor otomatis.',
      color: 'from-violet-500 to-purple-500',
    },
    {
      icon: Award,
      title: 'Pengumuman & Surat',
      desc: 'Lihat hasil kelulusan secara online dan unduh surat kelulusan resmi dalam format PDF.',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  const stats = [
    { number: '500+', label: 'Santri Aktif' },
    { number: '50+', label: 'Tenaga Pengajar' },
    { number: '15', label: 'Tahun Berdiri' },
    { number: '98%', label: 'Tingkat Kelulusan' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg shadow-primary-200">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">PP Hitech</h1>
                <p className="text-xs text-slate-500 leading-tight hidden sm:block">Pondok Pesantren Hitech</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('login')}
                className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors px-4 py-2"
              >
                Masuk
              </button>
              <button
                onClick={() => navigate('register')}
                className="text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 px-5 py-2.5 rounded-xl shadow-lg shadow-primary-200 transition-all hover:shadow-xl hover:shadow-primary-300 active:scale-95"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/60 via-white to-emerald-50/40" />
        {/* Decorative Islamic geometric pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e40af' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-100/40 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 rounded-full px-4 py-1.5 mb-6">
              <Wifi className="h-4 w-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">Pendaftaran Online Dibuka</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Penerimaan Murid Baru{' '}
              <span className="bg-gradient-to-r from-primary-600 to-emerald-500 bg-clip-text text-transparent">
                Pondok Pesantren Hitech
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Mendidik generasi unggul yang menguasai ilmu agama dan teknologi. Daftar secara online, ikuti seleksi,
              dan mulai perjalanan baru Anda bersama kami.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('register')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 px-8 py-4 rounded-2xl shadow-xl shadow-primary-200 transition-all hover:shadow-2xl hover:shadow-primary-300 active:scale-95"
              >
                Mulai Pendaftaran
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => navigate('login')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-semibold text-slate-700 bg-white border-2 border-slate-200 hover:border-primary-300 hover:text-primary-700 px-8 py-4 rounded-2xl transition-all"
              >
                <Clock className="h-5 w-5" />
                Cek Status Pendaftaran
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/80 backdrop-blur border border-slate-100 shadow-sm">
                <div className="text-3xl font-extrabold text-primary-700">{stat.number}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Alur Pendaftaran Digital</h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Proses penerimaan santri baru yang transparan, mudah, dan sepenuhnya online.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary-100 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-sm font-bold text-slate-300 group-hover:text-primary-300 transition-colors">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Keunggulan Pondok Pesantren Hitech</h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Memadukan tradisi pesantren dengan pendidikan modern berbasis teknologi.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Kurikulum Terpadu',
                desc: 'Menggabungkan kurikulum nasional, diniyah, dan program tahfidz Al-Quran secara komprehensif.',
              },
              {
                icon: Shield,
                title: 'Lingkungan Islami',
                desc: 'Lingkungan yang aman, nyaman, dan kondusif untuk belajar dengan bimbingan ustadz berpengalaman.',
              },
              {
                icon: Users,
                title: 'Ekstrakurikuler Lengkap',
                desc: 'Robotik, coding, olahraga, seni, dan berbagai kegiatan pengembangan minat bakat santri.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4 p-6 rounded-2xl bg-primary-50/40 border border-primary-100/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm border border-primary-100 flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Kata Alumni</h2>
            <p className="mt-4 text-lg text-primary-200 max-w-2xl mx-auto">
              Dengarkan pengalaman mereka yang telah menjadi bagian dari keluarga besar PP Hitech.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ahmad Fauzi',
                year: 'Alumni 2023',
                text: 'Alhamdulillah, pendidikan di PP Hitech sangat membantu saya menghafal Al-Quran sambil tetap berprestasi akademis.',
              },
              {
                name: 'Siti Aisyah',
                year: 'Alumni 2022',
                text: 'Lingkungan yang sangat mendukung, guru-guru yang kompeten, dan fasilitas modern membuat proses belajar jadi menyenangkan.',
              },
              {
                name: 'Muhammad Rizki',
                year: 'Alumni 2024',
                text: 'Program coding dan robotik di sini luar biasa. Sekarang saya diterima di PTN favorit berkat bekal dari pesantren.',
              },
            ].map((testimonial) => (
              <div key={testimonial.name} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-primary-100 text-sm leading-relaxed mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-primary-300">{testimonial.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Siap Bergabung?
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Daftarkan diri Anda sekarang dan jadilah bagian dari generasi santri cerdas yang berakhlak mulia.
          </p>
          <button
            onClick={() => navigate('register')}
            className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 px-10 py-4 rounded-2xl shadow-xl shadow-primary-200 transition-all hover:shadow-2xl active:scale-95"
          >
            Daftar Sekarang
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">PP Hitech</h3>
                  <p className="text-xs text-slate-400">Pondok Pesantren Hitech</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Mendidik generasi unggul yang menguasai ilmu agama dan teknologi untuk masa depan umat yang lebih baik.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Kontak</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p>📍 Jl. Pesantren No. 1, Kota Hitech</p>
                <p>📞 (021) 1234-5678</p>
                <p>✉️ info@pesantren-hitech.ac.id</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Jam Operasional</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p>Senin - Jumat: 08:00 - 16:00</p>
                <p>Sabtu: 08:00 - 12:00</p>
                <p>Minggu: Tutup</p>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} Pondok Pesantren Hitech. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
