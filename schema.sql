-- ============================================================
-- SPMB ONLINE - PONDOK PESANTREN HITECH
-- Database Schema for Supabase
-- ============================================================
-- 
-- Cara penggunaan:
-- 1. Buka Supabase Dashboard > SQL Editor
-- 2. Copy seluruh isi file ini
-- 3. Klik "Run" untuk menjalankan
--
-- ============================================================

-- ============================================================
-- EXTENSIONS
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- ENUM TYPES (Optional - bisa juga pakai TEXT dengan CHECK)
-- ============================================================

-- Jenis Kelamin
DO $$ BEGIN
    CREATE TYPE jenis_kelamin_type AS ENUM ('Laki-laki', 'Perempuan');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Status Pendaftaran
DO $$ BEGIN
    CREATE TYPE status_pendaftaran_type AS ENUM ('draft', 'submitted');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Status Pembayaran
DO $$ BEGIN
    CREATE TYPE status_pembayaran_type AS ENUM ('pending', 'verified', 'rejected');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Status Ujian
DO $$ BEGIN
    CREATE TYPE status_ujian_type AS ENUM ('belum_mulai', 'sedang_mengerjakan', 'selesai');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Status Kelulusan
DO $$ BEGIN
    CREATE TYPE status_kelulusan_type AS ENUM ('proses', 'lulus', 'tidak_lulus');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- ============================================================
-- TABLE: profiles
-- Menyimpan data diri santri dan orang tua
-- ============================================================

CREATE TABLE IF NOT EXISTS profiles (
    -- Primary key, references auth.users
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Data Diri Santri
    nama_lengkap TEXT NOT NULL,
    no_hp TEXT,
    tempat_lahir TEXT,
    tanggal_lahir DATE,
    jenis_kelamin TEXT CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')),
    alamat TEXT,
    asal_sekolah TEXT,
    
    -- Data Orang Tua
    nama_ayah TEXT,
    nama_ibu TEXT,
    no_hp_ortu TEXT,
    pekerjaan_ayah TEXT,
    pekerjaan_ibu TEXT,
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index untuk pencarian
CREATE INDEX IF NOT EXISTS idx_profiles_nama ON profiles(nama_lengkap);
CREATE INDEX IF NOT EXISTS idx_profiles_asal_sekolah ON profiles(asal_sekolah);

-- ============================================================
-- TABLE: pendaftaran
-- Menyimpan status pendaftaran dan dokumen
-- ============================================================

CREATE TABLE IF NOT EXISTS pendaftaran (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    
    -- Status
    status_pendaftaran TEXT CHECK (status_pendaftaran IN ('draft', 'submitted')) DEFAULT 'draft',
    
    -- Dokumen URLs (dari Supabase Storage)
    rapor_url TEXT,
    ijazah_url TEXT,
    foto_url TEXT,
    
    -- Metadata
    tanggal_daftar TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraint: satu user hanya punya satu pendaftaran
    UNIQUE(user_id)
);

-- Index
CREATE INDEX IF NOT EXISTS idx_pendaftaran_user ON pendaftaran(user_id);
CREATE INDEX IF NOT EXISTS idx_pendaftaran_status ON pendaftaran(status_pendaftaran);

-- ============================================================
-- TABLE: pembayaran
-- Menyimpan data pembayaran dan verifikasi
-- ============================================================

CREATE TABLE IF NOT EXISTS pembayaran (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    
    -- Data Pembayaran
    jumlah_bayar NUMERIC(12, 2) DEFAULT 350000,
    bukti_transfer_url TEXT,
    
    -- Status & Verifikasi
    status_pembayaran TEXT CHECK (status_pembayaran IN ('pending', 'verified', 'rejected')) DEFAULT 'pending',
    catatan_admin TEXT,
    verified_by UUID REFERENCES auth.users(id),
    verified_at TIMESTAMPTZ,
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraint: satu user hanya punya satu pembayaran
    UNIQUE(user_id)
);

-- Index
CREATE INDEX IF NOT EXISTS idx_pembayaran_user ON pembayaran(user_id);
CREATE INDEX IF NOT EXISTS idx_pembayaran_status ON pembayaran(status_pembayaran);

-- ============================================================
-- TABLE: ujian
-- Menyimpan data ujian CBT
-- ============================================================

CREATE TABLE IF NOT EXISTS ujian (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    
    -- Hasil Ujian
    nilai_ujian INTEGER DEFAULT 0 CHECK (nilai_ujian >= 0 AND nilai_ujian <= 100),
    jawaban JSONB, -- Menyimpan jawaban dalam format {"1": 0, "2": 1, ...}
    
    -- Status & Waktu
    status_ujian TEXT CHECK (status_ujian IN ('belum_mulai', 'sedang_mengerjakan', 'selesai')) DEFAULT 'belum_mulai',
    waktu_mulai TIMESTAMPTZ,
    waktu_selesai TIMESTAMPTZ,
    durasi_menit INTEGER DEFAULT 30,
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraint: satu user hanya punya satu ujian
    UNIQUE(user_id)
);

-- Index
CREATE INDEX IF NOT EXISTS idx_ujian_user ON ujian(user_id);
CREATE INDEX IF NOT EXISTS idx_ujian_status ON ujian(status_ujian);
CREATE INDEX IF NOT EXISTS idx_ujian_nilai ON ujian(nilai_ujian);

-- ============================================================
-- TABLE: pengumuman
-- Menyimpan hasil kelulusan
-- ============================================================

CREATE TABLE IF NOT EXISTS pengumuman (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    
    -- Status Kelulusan
    status_kelulusan TEXT CHECK (status_kelulusan IN ('proses', 'lulus', 'tidak_lulus')) DEFAULT 'proses',
    catatan TEXT,
    no_surat TEXT,
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraint: satu user hanya punya satu pengumuman
    UNIQUE(user_id)
);

-- Index
CREATE INDEX IF NOT EXISTS idx_pengumuman_user ON pengumuman(user_id);
CREATE INDEX IF NOT EXISTS idx_pengumuman_status ON pengumuman(status_kelulusan);

-- ============================================================
-- TABLE: soal_ujian (Opsional - jika ingin menyimpan soal di DB)
-- ============================================================

CREATE TABLE IF NOT EXISTS soal_ujian (
    id SERIAL PRIMARY KEY,
    kategori TEXT CHECK (kategori IN ('akademis', 'keagamaan')) NOT NULL,
    pertanyaan TEXT NOT NULL,
    pilihan_a TEXT NOT NULL,
    pilihan_b TEXT NOT NULL,
    pilihan_c TEXT NOT NULL,
    pilihan_d TEXT NOT NULL,
    jawaban_benar INTEGER CHECK (jawaban_benar >= 0 AND jawaban_benar <= 3) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TABLE: admin_logs (Opsional - untuk audit trail)
-- ============================================================

CREATE TABLE IF NOT EXISTS admin_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID REFERENCES auth.users(id),
    action TEXT NOT NULL,
    table_name TEXT NOT NULL,
    record_id UUID,
    old_data JSONB,
    new_data JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- FUNCTIONS
-- ============================================================

-- Function untuk auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function untuk generate nomor surat
CREATE OR REPLACE FUNCTION generate_no_surat()
RETURNS TEXT AS $$
DECLARE
    tahun TEXT;
    nomor INTEGER;
BEGIN
    tahun := EXTRACT(YEAR FROM NOW())::TEXT;
    SELECT COALESCE(MAX(CAST(SPLIT_PART(no_surat, '/', 4) AS INTEGER)), 0) + 1
    INTO nomor
    FROM pengumuman
    WHERE no_surat LIKE 'SK/SPMB/' || tahun || '/%';
    
    RETURN 'SK/SPMB/' || tahun || '/' || LPAD(nomor::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Trigger untuk update updated_at pada profiles
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger untuk update updated_at pada pendaftaran
DROP TRIGGER IF EXISTS update_pendaftaran_updated_at ON pendaftaran;
CREATE TRIGGER update_pendaftaran_updated_at
    BEFORE UPDATE ON pendaftaran
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger untuk update updated_at pada pembayaran
DROP TRIGGER IF EXISTS update_pembayaran_updated_at ON pembayaran;
CREATE TRIGGER update_pembayaran_updated_at
    BEFORE UPDATE ON pembayaran
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger untuk update updated_at pada ujian
DROP TRIGGER IF EXISTS update_ujian_updated_at ON ujian;
CREATE TRIGGER update_ujian_updated_at
    BEFORE UPDATE ON ujian
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger untuk update updated_at pada pengumuman
DROP TRIGGER IF EXISTS update_pengumuman_updated_at ON pengumuman;
CREATE TRIGGER update_pengumuman_updated_at
    BEFORE UPDATE ON pengumuman
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS pada semua tabel
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pendaftaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE pembayaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE ujian ENABLE ROW LEVEL SECURITY;
ALTER TABLE pengumuman ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- RLS POLICIES: profiles
-- ============================================================

-- Users can view their own profile
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT
    USING (auth.uid() = id);

-- Users can insert their own profile
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Users can update their own profile
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- ============================================================
-- RLS POLICIES: pendaftaran
-- ============================================================

DROP POLICY IF EXISTS "Users can view own pendaftaran" ON pendaftaran;
CREATE POLICY "Users can view own pendaftaran" ON pendaftaran
    FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own pendaftaran" ON pendaftaran;
CREATE POLICY "Users can insert own pendaftaran" ON pendaftaran
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own pendaftaran" ON pendaftaran;
CREATE POLICY "Users can update own pendaftaran" ON pendaftaran
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- RLS POLICIES: pembayaran
-- ============================================================

DROP POLICY IF EXISTS "Users can view own pembayaran" ON pembayaran;
CREATE POLICY "Users can view own pembayaran" ON pembayaran
    FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own pembayaran" ON pembayaran;
CREATE POLICY "Users can insert own pembayaran" ON pembayaran
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own pembayaran" ON pembayaran;
CREATE POLICY "Users can update own pembayaran" ON pembayaran
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- RLS POLICIES: ujian
-- ============================================================

DROP POLICY IF EXISTS "Users can view own ujian" ON ujian;
CREATE POLICY "Users can view own ujian" ON ujian
    FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own ujian" ON ujian;
CREATE POLICY "Users can insert own ujian" ON ujian
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own ujian" ON ujian;
CREATE POLICY "Users can update own ujian" ON ujian
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- RLS POLICIES: pengumuman
-- ============================================================

DROP POLICY IF EXISTS "Users can view own pengumuman" ON pengumuman;
CREATE POLICY "Users can view own pengumuman" ON pengumuman
    FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own pengumuman" ON pengumuman;
CREATE POLICY "Users can insert own pengumuman" ON pengumuman
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own pengumuman" ON pengumuman;
CREATE POLICY "Users can update own pengumuman" ON pengumuman
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- STORAGE BUCKETS
-- Jalankan ini SETELAH membuat bucket di Supabase Dashboard
-- ============================================================

-- Catatan: Bucket harus dibuat manual di Supabase Dashboard:
-- 1. Buka Storage di sidebar
-- 2. Klik "New bucket"
-- 3. Buat bucket: "bukti-transfer" (public: false)
-- 4. Buat bucket: "dokumen-santri" (public: false)

-- Storage policies untuk bukti-transfer
DROP POLICY IF EXISTS "Users can upload bukti transfer" ON storage.objects;
CREATE POLICY "Users can upload bukti transfer" ON storage.objects
    FOR INSERT
    WITH CHECK (
        bucket_id = 'bukti-transfer' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

DROP POLICY IF EXISTS "Users can view own bukti transfer" ON storage.objects;
CREATE POLICY "Users can view own bukti transfer" ON storage.objects
    FOR SELECT
    USING (
        bucket_id = 'bukti-transfer' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

DROP POLICY IF EXISTS "Users can update own bukti transfer" ON storage.objects;
CREATE POLICY "Users can update own bukti transfer" ON storage.objects
    FOR UPDATE
    USING (
        bucket_id = 'bukti-transfer' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

DROP POLICY IF EXISTS "Users can delete own bukti transfer" ON storage.objects;
CREATE POLICY "Users can delete own bukti transfer" ON storage.objects
    FOR DELETE
    USING (
        bucket_id = 'bukti-transfer' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

-- Storage policies untuk dokumen-santri
DROP POLICY IF EXISTS "Users can upload dokumen" ON storage.objects;
CREATE POLICY "Users can upload dokumen" ON storage.objects
    FOR INSERT
    WITH CHECK (
        bucket_id = 'dokumen-santri' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

DROP POLICY IF EXISTS "Users can view own dokumen" ON storage.objects;
CREATE POLICY "Users can view own dokumen" ON storage.objects
    FOR SELECT
    USING (
        bucket_id = 'dokumen-santri' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

DROP POLICY IF EXISTS "Users can update own dokumen" ON storage.objects;
CREATE POLICY "Users can update own dokumen" ON storage.objects
    FOR UPDATE
    USING (
        bucket_id = 'dokumen-santri' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

DROP POLICY IF EXISTS "Users can delete own dokumen" ON storage.objects;
CREATE POLICY "Users can delete own dokumen" ON storage.objects
    FOR DELETE
    USING (
        bucket_id = 'dokumen-santri' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

-- ============================================================
-- SAMPLE DATA: Soal Ujian (Opsional)
-- ============================================================

INSERT INTO soal_ujian (kategori, pertanyaan, pilihan_a, pilihan_b, pilihan_c, pilihan_d, jawaban_benar) VALUES
-- Akademis - Matematika
('akademis', 'Hasil dari 15 × 12 - 48 ÷ 6 adalah ...', '170', '172', '174', '168', 1),
('akademis', 'Jika x + 5 = 12, maka nilai x² adalah ...', '25', '36', '49', '64', 2),
('akademis', 'Luas lingkaran dengan jari-jari 7 cm adalah ... (π = 22/7)', '144 cm²', '154 cm²', '164 cm²', '174 cm²', 1),
('akademis', 'Bilangan prima antara 20 dan 30 adalah ...', '21, 23, 27', '23, 29', '23, 27, 29', '21, 23, 29', 1),
('akademis', 'Volume balok dengan panjang 8 cm, lebar 5 cm, dan tinggi 3 cm adalah ...', '100 cm³', '110 cm³', '120 cm³', '130 cm³', 2),

-- Akademis - Bahasa Indonesia
('akademis', 'Kata baku dari "nasehat" adalah ...', 'Nasehat', 'Nasihat', 'Nasehad', 'Nasihad', 1),
('akademis', 'Kalimat efektif adalah kalimat yang ...', 'Menggunakan banyak kata', 'Mudah dipahami dan tidak ambigu', 'Menggunakan bahasa daerah', 'Panjang dan berbelit-belit', 1),
('akademis', 'Antonim dari kata "progresif" adalah ...', 'Agresif', 'Regresif', 'Ekspresif', 'Impresif', 1),

-- Akademis - IPA
('akademis', 'Proses fotosintesis menghasilkan ...', 'Oksigen dan air', 'Glukosa dan oksigen', 'Karbondioksida dan air', 'Nitrogen dan oksigen', 1),
('akademis', 'Planet terbesar dalam tata surya kita adalah ...', 'Saturnus', 'Jupiter', 'Uranus', 'Neptunus', 1),

-- Keagamaan
('keagamaan', 'Rukun Islam yang pertama adalah ...', 'Shalat', 'Syahadat', 'Puasa', 'Zakat', 1),
('keagamaan', 'Jumlah surah dalam Al-Quran adalah ...', '110', '112', '114', '116', 2),
('keagamaan', 'Nabi Muhammad SAW menerima wahyu pertama di ...', 'Masjidil Haram', 'Gua Hira', 'Gua Tsur', 'Masjid Nabawi', 1),
('keagamaan', 'Shalat wajib yang dilaksanakan 5 waktu sehari semalam, jumlah rakaatnya adalah ...', '15 rakaat', '17 rakaat', '19 rakaat', '20 rakaat', 1),
('keagamaan', 'Kitab suci yang diturunkan kepada Nabi Daud AS adalah ...', 'Taurat', 'Zabur', 'Injil', 'Al-Quran', 1),
('keagamaan', 'Bulan puasa Ramadhan merupakan bulan ke-... dalam kalender Hijriah.', '7', '8', '9', '10', 2),
('keagamaan', 'Hukum bacaan "Idzhar" berarti ...', 'Menyembunyikan', 'Melebur', 'Menjelaskan/terang', 'Mendengung', 2),
('keagamaan', 'Surah Al-Fatihah terdiri dari ... ayat.', '5', '6', '7', '8', 2),
('keagamaan', 'Peristiwa Isra Mi''raj terjadi pada tanggal ...', '17 Ramadhan', '27 Rajab', '1 Muharram', '12 Rabiul Awal', 1),
('keagamaan', 'Rukun Iman yang ke-6 adalah beriman kepada ...', 'Kitab-kitab Allah', 'Hari Akhir', 'Qada dan Qadar', 'Rasul-rasul Allah', 2)
ON CONFLICT DO NOTHING;

-- ============================================================
-- VIEWS (Opsional - untuk reporting)
-- ============================================================

-- View: Ringkasan pendaftar
CREATE OR REPLACE VIEW v_ringkasan_pendaftar AS
SELECT 
    p.id,
    p.nama_lengkap,
    p.asal_sekolah,
    p.jenis_kelamin,
    pd.status_pendaftaran,
    pb.status_pembayaran,
    u.status_ujian,
    u.nilai_ujian,
    pg.status_kelulusan,
    p.created_at as tanggal_daftar
FROM profiles p
LEFT JOIN pendaftaran pd ON p.id = pd.user_id
LEFT JOIN pembayaran pb ON p.id = pb.user_id
LEFT JOIN ujian u ON p.id = u.user_id
LEFT JOIN pengumuman pg ON p.id = pg.user_id
ORDER BY p.created_at DESC;

-- View: Statistik pendaftaran
CREATE OR REPLACE VIEW v_statistik_pendaftaran AS
SELECT 
    COUNT(*) as total_pendaftar,
    COUNT(*) FILTER (WHERE status_pendaftaran = 'submitted') as sudah_submit,
    COUNT(*) FILTER (WHERE status_pembayaran = 'verified') as pembayaran_verified,
    COUNT(*) FILTER (WHERE status_ujian = 'selesai') as sudah_ujian,
    COUNT(*) FILTER (WHERE status_kelulusan = 'lulus') as lulus,
    COUNT(*) FILTER (WHERE status_kelulusan = 'tidak_lulus') as tidak_lulus,
    AVG(nilai_ujian) FILTER (WHERE status_ujian = 'selesai') as rata_rata_nilai
FROM v_ringkasan_pendaftar;

-- ============================================================
-- GRANTS (untuk service role jika diperlukan)
-- ============================================================

-- Grant usage on schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Grant access to tables
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;

-- Grant access to sequences
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- ============================================================
-- DONE!
-- ============================================================

-- Verifikasi tabel yang dibuat
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_type = 'BASE TABLE'
ORDER BY table_name;
