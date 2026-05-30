export interface Profile {
  id: string;
  nama_lengkap: string;
  no_hp: string;
  asal_sekolah: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: 'Laki-laki' | 'Perempuan';
  alamat: string;
  nama_ayah: string;
  nama_ibu: string;
  no_hp_ortu: string;
  pekerjaan_ayah: string;
  pekerjaan_ibu: string;
  created_at: string;
}

export interface Pendaftaran {
  id: string;
  user_id: string;
  status_pendaftaran: 'draft' | 'submitted';
  rapor_url: string | null;
  ijazah_url: string | null;
  foto_url: string | null;
  tanggal_daftar: string;
}

export interface Pembayaran {
  id: string;
  user_id: string;
  jumlah_bayar: number;
  bukti_transfer_url: string | null;
  status_pembayaran: 'pending' | 'verified' | 'rejected';
  catatan_admin: string | null;
  created_at: string;
  updated_at: string;
}

export interface Ujian {
  id: string;
  user_id: string;
  nilai_ujian: number;
  status_ujian: 'belum_mulai' | 'sedang_mengerjakan' | 'selesai';
  jawaban: Record<string, number> | null;
  waktu_mulai: string | null;
  waktu_selesai: string | null;
  created_at: string;
}

export interface Pengumuman {
  id: string;
  user_id: string;
  status_kelulusan: 'proses' | 'lulus' | 'tidak_lulus';
  catatan: string | null;
  no_surat: string | null;
  created_at: string;
}

export interface ExamQuestion {
  id: number;
  category: 'akademis' | 'keagamaan';
  question: string;
  options: string[];
  correctAnswer: number;
}

export type AppPage = 'home' | 'login' | 'register' | 'dashboard' | 'pendaftaran' | 'pembayaran' | 'ujian' | 'pengumuman';

export interface MockUser {
  id: string;
  email: string;
  nama_lengkap: string;
}
