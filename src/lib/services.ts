import { getSupabase } from './supabase';
import type { Profile, Pendaftaran, Pembayaran, Ujian, Pengumuman } from '@/types';

function sb() {
  return getSupabase();
}

// ============================================================
// AUTHENTICATION
// ============================================================

export const authService = {
  async signUp(email: string, password: string, namaLengkap: string) {
    const { data, error } = await sb().auth.signUp({
      email,
      password,
      options: { data: { nama_lengkap: namaLengkap } },
    });
    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await sb().auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await sb().auth.signOut();
    if (error) throw error;
  },

  async getSession() {
    const { data, error } = await sb().auth.getSession();
    if (error) throw error;
    return data.session;
  },
};

// ============================================================
// PROFILES
// ============================================================

export const profileService = {
  async create(profile: Profile) {
    const { data, error } = await sb().from('profiles').insert(profile).select().single();
    if (error) throw error;
    return data as Profile;
  },

  async get(userId: string): Promise<Profile | null> {
    const { data, error } = await sb().from('profiles').select('*').eq('id', userId).single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data as Profile;
  },

  async update(userId: string, updates: Partial<Profile>) {
    const { data, error } = await sb().from('profiles').update(updates).eq('id', userId).select().single();
    if (error) throw error;
    return data as Profile;
  },
};

// ============================================================
// PENDAFTARAN
// ============================================================

export const pendaftaranService = {
  async create(userId: string) {
    const { data, error } = await sb()
      .from('pendaftaran')
      .insert({ user_id: userId, status_pendaftaran: 'draft' })
      .select()
      .single();
    if (error) throw error;
    return data as Pendaftaran;
  },

  async get(userId: string): Promise<Pendaftaran | null> {
    const { data, error } = await sb().from('pendaftaran').select('*').eq('user_id', userId).single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data as Pendaftaran;
  },

  async update(userId: string, updates: Partial<Pendaftaran>) {
    const { data, error } = await sb()
      .from('pendaftaran')
      .update({ ...updates, tanggal_daftar: new Date().toISOString() })
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return data as Pendaftaran;
  },
};

// ============================================================
// PEMBAYARAN
// ============================================================

export const pembayaranService = {
  async create(userId: string) {
    const { data, error } = await sb()
      .from('pembayaran')
      .insert({ user_id: userId, jumlah_bayar: 350000, status_pembayaran: 'pending' })
      .select()
      .single();
    if (error) throw error;
    return data as Pembayaran;
  },

  async get(userId: string): Promise<Pembayaran | null> {
    const { data, error } = await sb().from('pembayaran').select('*').eq('user_id', userId).single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data as Pembayaran;
  },

  async update(userId: string, updates: Partial<Pembayaran>) {
    const { data, error } = await sb()
      .from('pembayaran')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return data as Pembayaran;
  },

  async uploadBukti(userId: string, file: File) {
    const ext = file.name.split('.').pop();
    const path = `${userId}/bukti-${Date.now()}.${ext}`;
    const { error } = await sb().storage.from('bukti-transfer').upload(path, file);
    if (error) throw error;
    const { data: urlData } = sb().storage.from('bukti-transfer').getPublicUrl(path);
    await this.update(userId, { bukti_transfer_url: urlData.publicUrl, status_pembayaran: 'pending' });
    return urlData.publicUrl;
  },
};

// ============================================================
// UJIAN
// ============================================================

export const ujianService = {
  async create(userId: string) {
    const { data, error } = await sb()
      .from('ujian')
      .insert({ user_id: userId, nilai_ujian: 0, status_ujian: 'belum_mulai' })
      .select()
      .single();
    if (error) throw error;
    return data as Ujian;
  },

  async get(userId: string): Promise<Ujian | null> {
    const { data, error } = await sb().from('ujian').select('*').eq('user_id', userId).single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data as Ujian;
  },

  async start(userId: string) {
    const { data, error } = await sb()
      .from('ujian')
      .update({ status_ujian: 'sedang_mengerjakan', waktu_mulai: new Date().toISOString() })
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return data as Ujian;
  },

  async submit(userId: string, answers: Record<string, number>, score: number) {
    const { data, error } = await sb()
      .from('ujian')
      .update({
        status_ujian: 'selesai',
        jawaban: answers,
        nilai_ujian: score,
        waktu_selesai: new Date().toISOString(),
      })
      .eq('user_id', userId)
      .select()
      .single();
    if (error) throw error;
    return data as Ujian;
  },
};

// ============================================================
// PENGUMUMAN
// ============================================================

export const pengumumanService = {
  async create(userId: string) {
    const { data, error } = await sb()
      .from('pengumuman')
      .insert({ user_id: userId, status_kelulusan: 'proses' })
      .select()
      .single();
    if (error) throw error;
    return data as Pengumuman;
  },

  async get(userId: string): Promise<Pengumuman | null> {
    const { data, error } = await sb().from('pengumuman').select('*').eq('user_id', userId).single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data as Pengumuman;
  },

  async update(userId: string, updates: Partial<Pengumuman>) {
    const { data, error } = await sb().from('pengumuman').update(updates).eq('user_id', userId).select().single();
    if (error) throw error;
    return data as Pengumuman;
  },
};

// ============================================================
// STORAGE
// ============================================================

export const storageService = {
  async uploadDokumen(userId: string, file: File, docType: string) {
    const ext = file.name.split('.').pop();
    const path = `${userId}/${docType}-${Date.now()}.${ext}`;
    const { error } = await sb().storage.from('dokumen-santri').upload(path, file);
    if (error) throw error;
    const { data } = sb().storage.from('dokumen-santri').getPublicUrl(path);
    return data.publicUrl;
  },
};

// ============================================================
// INIT: Create all records for new user
// ============================================================

export async function initUserRecords(userId: string, namaLengkap: string) {
  await profileService.create({
    id: userId,
    nama_lengkap: namaLengkap,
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
  await pendaftaranService.create(userId);
  await pembayaranService.create(userId);
  await ujianService.create(userId);
  await pengumumanService.create(userId);
}

// ============================================================
// LOAD: Fetch all user data at once
// ============================================================

export async function loadAllUserData(userId: string) {
  const [profile, pendaftaran, pembayaran, ujian, pengumuman] = await Promise.all([
    profileService.get(userId),
    pendaftaranService.get(userId),
    pembayaranService.get(userId),
    ujianService.get(userId),
    pengumumanService.get(userId),
  ]);
  return { profile, pendaftaran, pembayaran, ujian, pengumuman };
}
