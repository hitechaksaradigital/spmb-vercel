import type { Profile, Pendaftaran, Pembayaran, Ujian, Pengumuman, ExamQuestion } from '@/types';

// ============================================================
// DUMMY USER CREDENTIALS
// ============================================================
// Email: demo@pesantren.ac.id
// Password: demo123
// ============================================================

export const MOCK_USER_ID = 'demo-user-001';
export const MOCK_USER_EMAIL = 'demo@pesantren.ac.id';
export const MOCK_USER_PASSWORD = 'demo123';

// Pre-filled dummy profile
export const DUMMY_PROFILE: Profile = {
  id: MOCK_USER_ID,
  nama_lengkap: 'Ahmad Fauzan Hakim',
  no_hp: '081234567890',
  asal_sekolah: 'SMP Negeri 1 Jakarta',
  tempat_lahir: 'Jakarta',
  tanggal_lahir: '2010-05-15',
  jenis_kelamin: 'Laki-laki',
  alamat: 'Jl. Merdeka No. 123, Kelurahan Menteng, Kecamatan Menteng, Jakarta Pusat 10310',
  nama_ayah: 'H. Muhammad Hakim',
  nama_ibu: 'Hj. Siti Aminah',
  no_hp_ortu: '081298765432',
  pekerjaan_ayah: 'Wiraswasta',
  pekerjaan_ibu: 'Ibu Rumah Tangga',
  created_at: '2025-01-15T08:00:00.000Z',
};

export const DUMMY_PENDAFTARAN: Pendaftaran = {
  id: 'pend-001',
  user_id: MOCK_USER_ID,
  status_pendaftaran: 'submitted',
  rapor_url: 'rapor_ahmad_fauzan.pdf',
  ijazah_url: 'ijazah_ahmad_fauzan.pdf',
  foto_url: 'foto_ahmad_fauzan.jpg',
  tanggal_daftar: '2025-01-15T09:30:00.000Z',
};

export const DUMMY_PEMBAYARAN: Pembayaran = {
  id: 'pay-001',
  user_id: MOCK_USER_ID,
  jumlah_bayar: 350000,
  bukti_transfer_url: 'bukti_transfer_ahmad.jpg',
  status_pembayaran: 'verified',
  catatan_admin: 'Pembayaran telah dikonfirmasi oleh admin.',
  created_at: '2025-01-15T10:00:00.000Z',
  updated_at: '2025-01-15T14:00:00.000Z',
};

export const DUMMY_UJIAN: Ujian = {
  id: 'exam-001',
  user_id: MOCK_USER_ID,
  nilai_ujian: 0,
  status_ujian: 'belum_mulai',
  jawaban: null,
  waktu_mulai: null,
  waktu_selesai: null,
  created_at: '2025-01-15T08:00:00.000Z',
};

export const DUMMY_PENGUMUMAN: Pengumuman = {
  id: 'ann-001',
  user_id: MOCK_USER_ID,
  status_kelulusan: 'proses',
  catatan: null,
  no_surat: null,
  created_at: '2025-01-15T08:00:00.000Z',
};

// Factory functions for new empty profile
export const createMockProfile = (): Profile => ({
  id: MOCK_USER_ID,
  nama_lengkap: '',
  no_hp: '',
  asal_sekolah: '',
  tempat_lahir: '',
  tanggal_lahir: '',
  jenis_kelamin: 'Laki-laki',
  alamat: '',
  nama_ayah: '',
  nama_ibu: '',
  no_hp_ortu: '',
  pekerjaan_ayah: '',
  pekerjaan_ibu: '',
  created_at: new Date().toISOString(),
});

export const createMockPendaftaran = (): Pendaftaran => ({
  id: 'pend-001',
  user_id: MOCK_USER_ID,
  status_pendaftaran: 'draft',
  rapor_url: null,
  ijazah_url: null,
  foto_url: null,
  tanggal_daftar: new Date().toISOString(),
});

export const createMockPembayaran = (): Pembayaran => ({
  id: 'pay-001',
  user_id: MOCK_USER_ID,
  jumlah_bayar: 350000,
  bukti_transfer_url: null,
  status_pembayaran: 'pending',
  catatan_admin: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

export const createMockUjian = (): Ujian => ({
  id: 'exam-001',
  user_id: MOCK_USER_ID,
  nilai_ujian: 0,
  status_ujian: 'belum_mulai',
  jawaban: null,
  waktu_mulai: null,
  waktu_selesai: null,
  created_at: new Date().toISOString(),
});

export const createMockPengumuman = (): Pengumuman => ({
  id: 'ann-001',
  user_id: MOCK_USER_ID,
  status_kelulusan: 'proses',
  catatan: null,
  no_surat: null,
  created_at: new Date().toISOString(),
});

// ============================================================
// EXAM QUESTIONS
// ============================================================

export const examQuestions: ExamQuestion[] = [
  // Akademis - Matematika
  {
    id: 1,
    category: 'akademis',
    question: 'Hasil dari 15 × 12 - 48 ÷ 6 adalah ...',
    options: ['170', '172', '174', '168'],
    correctAnswer: 1,
  },
  {
    id: 2,
    category: 'akademis',
    question: 'Jika x + 5 = 12, maka nilai x² adalah ...',
    options: ['25', '36', '49', '64'],
    correctAnswer: 2,
  },
  {
    id: 3,
    category: 'akademis',
    question: 'Luas lingkaran dengan jari-jari 7 cm adalah ... (π = 22/7)',
    options: ['144 cm²', '154 cm²', '164 cm²', '174 cm²'],
    correctAnswer: 1,
  },
  {
    id: 4,
    category: 'akademis',
    question: 'Bilangan prima antara 20 dan 30 adalah ...',
    options: ['21, 23, 27', '23, 29', '23, 27, 29', '21, 23, 29'],
    correctAnswer: 1,
  },
  {
    id: 5,
    category: 'akademis',
    question: 'Volume balok dengan panjang 8 cm, lebar 5 cm, dan tinggi 3 cm adalah ...',
    options: ['100 cm³', '110 cm³', '120 cm³', '130 cm³'],
    correctAnswer: 2,
  },
  // Akademis - Bahasa Indonesia
  {
    id: 6,
    category: 'akademis',
    question: 'Kata baku dari "nasehat" adalah ...',
    options: ['Nasehat', 'Nasihat', 'Nasehad', 'Nasihad'],
    correctAnswer: 1,
  },
  {
    id: 7,
    category: 'akademis',
    question: 'Kalimat efektif adalah kalimat yang ...',
    options: [
      'Menggunakan banyak kata',
      'Mudah dipahami dan tidak ambigu',
      'Menggunakan bahasa daerah',
      'Panjang dan berbelit-belit',
    ],
    correctAnswer: 1,
  },
  {
    id: 8,
    category: 'akademis',
    question: 'Antonim dari kata "progresif" adalah ...',
    options: ['Agresif', 'Regresif', 'Ekspresif', 'Impresif'],
    correctAnswer: 1,
  },
  // Akademis - IPA
  {
    id: 9,
    category: 'akademis',
    question: 'Proses fotosintesis menghasilkan ...',
    options: ['Oksigen dan air', 'Glukosa dan oksigen', 'Karbondioksida dan air', 'Nitrogen dan oksigen'],
    correctAnswer: 1,
  },
  {
    id: 10,
    category: 'akademis',
    question: 'Planet terbesar dalam tata surya kita adalah ...',
    options: ['Saturnus', 'Jupiter', 'Uranus', 'Neptunus'],
    correctAnswer: 1,
  },
  // Keagamaan
  {
    id: 11,
    category: 'keagamaan',
    question: 'Rukun Islam yang pertama adalah ...',
    options: ['Shalat', 'Syahadat', 'Puasa', 'Zakat'],
    correctAnswer: 1,
  },
  {
    id: 12,
    category: 'keagamaan',
    question: 'Jumlah surah dalam Al-Quran adalah ...',
    options: ['110', '112', '114', '116'],
    correctAnswer: 2,
  },
  {
    id: 13,
    category: 'keagamaan',
    question: 'Nabi Muhammad SAW menerima wahyu pertama di ...',
    options: ['Masjidil Haram', 'Gua Hira', 'Gua Tsur', 'Masjid Nabawi'],
    correctAnswer: 1,
  },
  {
    id: 14,
    category: 'keagamaan',
    question: 'Shalat wajib yang dilaksanakan 5 waktu sehari semalam, jumlah rakaatnya adalah ...',
    options: ['15 rakaat', '17 rakaat', '19 rakaat', '20 rakaat'],
    correctAnswer: 1,
  },
  {
    id: 15,
    category: 'keagamaan',
    question: 'Kitab suci yang diturunkan kepada Nabi Daud AS adalah ...',
    options: ['Taurat', 'Zabur', 'Injil', 'Al-Quran'],
    correctAnswer: 1,
  },
  {
    id: 16,
    category: 'keagamaan',
    question: 'Bulan puasa Ramadhan merupakan bulan ke-... dalam kalender Hijriah.',
    options: ['7', '8', '9', '10'],
    correctAnswer: 2,
  },
  {
    id: 17,
    category: 'keagamaan',
    question: 'Hukum bacaan "Idzhar" berarti ...',
    options: ['Menyembunyikan', 'Melebur', 'Menjelaskan/terang', 'Mendengung'],
    correctAnswer: 2,
  },
  {
    id: 18,
    category: 'keagamaan',
    question: 'Surah Al-Fatihah terdiri dari ... ayat.',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
  },
  {
    id: 19,
    category: 'keagamaan',
    question: 'Peristiwa Isra Mi\'raj terjadi pada tanggal ...',
    options: ['17 Ramadhan', '27 Rajab', '1 Muharram', '12 Rabiul Awal'],
    correctAnswer: 1,
  },
  {
    id: 20,
    category: 'keagamaan',
    question: 'Rukun Iman yang ke-6 adalah beriman kepada ...',
    options: ['Kitab-kitab Allah', 'Hari Akhir', 'Qada dan Qadar', 'Rasul-rasul Allah'],
    correctAnswer: 2,
  },
];

// Exam duration in seconds (30 minutes)
export const EXAM_DURATION = 30 * 60;
