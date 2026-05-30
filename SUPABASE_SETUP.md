# 🚀 Panduan Setup Supabase untuk SPMB Online

## Langkah 1: Buat Project Supabase

1. Kunjungi [https://supabase.com](https://supabase.com) dan login/daftar
2. Klik "New Project"
3. Isi nama project (contoh: `spmb-pesantren-hitech`)
4. Pilih region terdekat (Singapore untuk Indonesia)
5. Buat password database yang kuat
6. Klik "Create new project"

## Langkah 2: Dapatkan API Keys

1. Setelah project dibuat, buka **Settings** > **API**
2. Salin nilai berikut:
   - **Project URL** (contoh: `https://xxxxx.supabase.co`)
   - **anon public key** (contoh: `eyJhbGciOiJIUzI1NiIsInR5cCI6...`)

## Langkah 3: Konfigurasi Environment

1. Buat file `.env` di root project (copy dari `.env.example`)
2. Isi dengan kredensial Anda:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Langkah 4: Buat Database Tables

1. Buka **SQL Editor** di dashboard Supabase
2. Jalankan SQL berikut:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nama_lengkap TEXT NOT NULL,
  no_hp TEXT,
  asal_sekolah TEXT,
  tempat_lahir TEXT,
  tanggal_lahir DATE,
  jenis_kelamin TEXT CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')),
  alamat TEXT,
  nama_ayah TEXT,
  nama_ibu TEXT,
  no_hp_ortu TEXT,
  pekerjaan_ayah TEXT,
  pekerjaan_ibu TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pendaftaran table
CREATE TABLE pendaftaran (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status_pendaftaran TEXT CHECK (status_pendaftaran IN ('draft', 'submitted')) DEFAULT 'draft',
  rapor_url TEXT,
  ijazah_url TEXT,
  foto_url TEXT,
  tanggal_daftar TIMESTAMPTZ DEFAULT NOW()
);

-- Pembayaran table
CREATE TABLE pembayaran (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  jumlah_bayar NUMERIC DEFAULT 350000,
  bukti_transfer_url TEXT,
  status_pembayaran TEXT CHECK (status_pembayaran IN ('pending', 'verified', 'rejected')) DEFAULT 'pending',
  catatan_admin TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ujian table
CREATE TABLE ujian (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  nilai_ujian INTEGER DEFAULT 0,
  status_ujian TEXT CHECK (status_ujian IN ('belum_mulai', 'sedang_mengerjakan', 'selesai')) DEFAULT 'belum_mulai',
  jawaban JSONB,
  waktu_mulai TIMESTAMPTZ,
  waktu_selesai TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Pengumuman table
CREATE TABLE pengumuman (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status_kelulusan TEXT CHECK (status_kelulusan IN ('proses', 'lulus', 'tidak_lulus')) DEFAULT 'proses',
  catatan TEXT,
  no_surat TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pendaftaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE pembayaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE ujian ENABLE ROW LEVEL SECURITY;
ALTER TABLE pengumuman ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Policies for pendaftaran
CREATE POLICY "Users can view own pendaftaran" ON pendaftaran FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pendaftaran" ON pendaftaran FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pendaftaran" ON pendaftaran FOR UPDATE USING (auth.uid() = user_id);

-- Policies for pembayaran
CREATE POLICY "Users can view own pembayaran" ON pembayaran FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pembayaran" ON pembayaran FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pembayaran" ON pembayaran FOR UPDATE USING (auth.uid() = user_id);

-- Policies for ujian
CREATE POLICY "Users can view own ujian" ON ujian FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own ujian" ON ujian FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own ujian" ON ujian FOR UPDATE USING (auth.uid() = user_id);

-- Policies for pengumuman
CREATE POLICY "Users can view own pengumuman" ON pengumuman FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pengumuman" ON pengumuman FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own pengumuman" ON pengumuman FOR UPDATE USING (auth.uid() = user_id);
```

## Langkah 5: Setup Storage Buckets

1. Buka **Storage** di dashboard Supabase
2. Klik **New bucket** dan buat 2 bucket:
   - `bukti-transfer` (untuk bukti pembayaran)
   - `dokumen-santri` (untuk rapor, ijazah, foto)
3. Untuk setiap bucket, aktifkan **Public bucket** jika ingin file bisa diakses tanpa auth

### Storage Policies (opsional tapi direkomendasikan)

Jalankan SQL berikut untuk mengatur akses storage:

```sql
-- Allow users to upload to their own folder
CREATE POLICY "Users can upload to their own folder" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id IN ('bukti-transfer', 'dokumen-santri') AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow users to view their own files
CREATE POLICY "Users can view their own files" ON storage.objects
  FOR SELECT USING (
    bucket_id IN ('bukti-transfer', 'dokumen-santri') AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow public read for verified files (optional)
CREATE POLICY "Public read access" ON storage.objects
  FOR SELECT USING (bucket_id IN ('bukti-transfer', 'dokumen-santri'));
```

## Langkah 6: Konfigurasi Auth (Opsional)

### Disable Email Confirmation (untuk development)
1. Buka **Authentication** > **Providers** > **Email**
2. Matikan "Confirm email"

### Customize Auth Settings
1. Buka **Authentication** > **URL Configuration**
2. Set Site URL ke URL deployment Anda

## Langkah 7: Jalankan Aplikasi

```bash
npm run dev
```

Aplikasi sekarang akan terhubung ke Supabase! Indicator "Mode Supabase" akan muncul di sidebar.

---

## 🔧 Troubleshooting

### Error: "Invalid API key"
- Pastikan `VITE_SUPABASE_ANON_KEY` sudah benar
- Restart dev server setelah mengubah `.env`

### Error: "relation does not exist"
- Jalankan SQL schema di atas di SQL Editor

### Error: "new row violates row-level security policy"
- Pastikan semua RLS policies sudah dibuat
- Cek apakah user sudah login sebelum operasi database

### Upload file gagal
- Pastikan storage bucket sudah dibuat
- Pastikan storage policies sudah diterapkan
- Cek ukuran file (default max 50MB)

---

## 📊 Admin Panel (Opsional)

Untuk verifikasi pembayaran dan pengelolaan data santri, Anda bisa:

1. Gunakan Supabase Dashboard langsung
2. Buat admin panel terpisah
3. Gunakan Supabase Studio

### Query untuk Admin: Verifikasi Pembayaran
```sql
UPDATE pembayaran 
SET status_pembayaran = 'verified', updated_at = NOW()
WHERE user_id = 'user-uuid-here';
```

### Query untuk Admin: Update Status Kelulusan
```sql
UPDATE pengumuman 
SET status_kelulusan = 'lulus', 
    catatan = 'Selamat! Anda diterima.',
    no_surat = 'SK/SPMB/2025/001'
WHERE user_id = 'user-uuid-here';
```

---

## 📝 Struktur Database

| Table | Deskripsi |
|-------|-----------|
| `profiles` | Data diri santri (nama, alamat, orang tua, dll) |
| `pendaftaran` | Status pendaftaran & URL dokumen |
| `pembayaran` | Bukti transfer & status verifikasi |
| `ujian` | Hasil ujian CBT (nilai, jawaban, waktu) |
| `pengumuman` | Status kelulusan & surat |

---

Selamat! SPMB Online Anda sekarang terhubung ke Supabase! 🎉
