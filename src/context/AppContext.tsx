import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { Profile, Pendaftaran, Pembayaran, Ujian, Pengumuman, AppPage, MockUser } from '@/types';
import { isSupabaseConfigured } from '@/lib/supabase';
import {
  authService,
  profileService,
  pendaftaranService,
  pembayaranService,
  ujianService,
  pengumumanService,
  storageService,
  initUserRecords,
  loadAllUserData,
} from '@/lib/services';
import {
  MOCK_USER_ID,
  MOCK_USER_EMAIL,
  MOCK_USER_PASSWORD,
  DUMMY_PROFILE,
  DUMMY_PENDAFTARAN,
  DUMMY_PEMBAYARAN,
  DUMMY_UJIAN,
  DUMMY_PENGUMUMAN,
  createMockProfile,
  createMockPendaftaran,
  createMockPembayaran,
  createMockUjian,
  createMockPengumuman,
} from '@/lib/mockData';

interface AppState {
  currentPage: AppPage;
  user: MockUser | null;
  profile: Profile | null;
  pendaftaran: Pendaftaran | null;
  pembayaran: Pembayaran | null;
  ujian: Ujian | null;
  pengumuman: Pengumuman | null;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  isSupabaseMode: boolean;
}

interface AppContextType extends AppState {
  navigate: (page: AppPage) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, namaLengkap: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
  submitPendaftaran: (data: Partial<Pendaftaran>) => Promise<void>;
  uploadBuktiTransfer: (file: File | string) => Promise<void>;
  uploadDokumen: (file: File, docType: 'rapor' | 'ijazah' | 'foto') => Promise<string>;
  startExam: () => Promise<void>;
  submitExam: (answers: Record<string, number>, score: number) => Promise<void>;
  refreshData: () => Promise<void>;
  clearError: () => void;
  clearSuccess: () => void;
  setLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const SB = isSupabaseConfigured();

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    currentPage: 'home',
    user: null,
    profile: null,
    pendaftaran: null,
    pembayaran: null,
    ujian: null,
    pengumuman: null,
    isLoading: false,
    error: null,
    successMessage: null,
    isSupabaseMode: SB,
  });

  // ── Session restore (Supabase only) ──────────────────────
  useEffect(() => {
    if (!SB) return;
    (async () => {
      try {
        const session = await authService.getSession();
        if (session?.user) {
          const all = await loadAllUserData(session.user.id);
          setState(prev => ({
            ...prev,
            user: {
              id: session.user.id,
              email: session.user.email || '',
              nama_lengkap: all.profile?.nama_lengkap || 'Santri',
            },
            ...all,
            currentPage: 'dashboard',
          }));
        }
      } catch (e) {
        console.error('Session restore error:', e);
      }
    })();
  }, []);

  // ── Helpers ──────────────────────────────────────────────
  const navigate = useCallback((page: AppPage) => {
    setState(p => ({ ...p, currentPage: page, error: null, successMessage: null }));
  }, []);

  const clearError = useCallback(() => setState(p => ({ ...p, error: null })), []);
  const clearSuccess = useCallback(() => setState(p => ({ ...p, successMessage: null })), []);
  const setLoading = useCallback((l: boolean) => setState(p => ({ ...p, isLoading: l })), []);

  // ── AUTH ─────────────────────────────────────────────────

  const login = useCallback(async (email: string, password: string) => {
    setState(p => ({ ...p, isLoading: true, error: null }));

    if (!email) {
      setState(p => ({ ...p, isLoading: false, error: 'Email wajib diisi' }));
      return;
    }

    try {
      if (SB) {
        const { user } = await authService.signIn(email, password);
        if (!user) throw new Error('Login gagal');
        const all = await loadAllUserData(user.id);
        setState(p => ({
          ...p,
          isLoading: false,
          user: { id: user.id, email: user.email || email, nama_lengkap: all.profile?.nama_lengkap || 'Santri' },
          ...all,
          currentPage: 'dashboard',
          successMessage: 'Berhasil masuk! Selamat datang di SPMB Online.',
        }));
      } else {
        await delay(800);
        
        // Check for dummy user credentials
        const isDummyUser = email === MOCK_USER_EMAIL && password === MOCK_USER_PASSWORD;
        const saved = loadLocal();
        
        // Use dummy data if credentials match, otherwise use saved or empty
        const profile = isDummyUser ? DUMMY_PROFILE : (saved.profile ?? createMockProfile());
        const pendaftaran = isDummyUser ? DUMMY_PENDAFTARAN : (saved.pendaftaran ?? createMockPendaftaran());
        const pembayaran = isDummyUser ? DUMMY_PEMBAYARAN : (saved.pembayaran ?? createMockPembayaran());
        const ujian = isDummyUser ? DUMMY_UJIAN : (saved.ujian ?? createMockUjian());
        const pengumuman = isDummyUser ? DUMMY_PENGUMUMAN : (saved.pengumuman ?? createMockPengumuman());
        
        // Save to localStorage
        saveLocal({ profile, pendaftaran, pembayaran, ujian, pengumuman });
        
        setState(p => ({
          ...p,
          isLoading: false,
          user: { id: MOCK_USER_ID, email: email || MOCK_USER_EMAIL, nama_lengkap: profile.nama_lengkap || 'Santri Demo' },
          profile,
          pendaftaran,
          pembayaran,
          ujian,
          pengumuman,
          currentPage: 'dashboard',
          successMessage: isDummyUser 
            ? 'Berhasil masuk sebagai user demo! Data sudah terisi lengkap.'
            : 'Berhasil masuk! Selamat datang di SPMB Online.',
        }));
      }
    } catch (e) {
      setState(p => ({ ...p, isLoading: false, error: msg(e, 'Gagal masuk. Periksa email dan password.') }));
    }
  }, []);

  const register = useCallback(async (email: string, password: string, namaLengkap: string) => {
    setState(p => ({ ...p, isLoading: true, error: null }));

    if (!email || !namaLengkap || !password) {
      setState(p => ({ ...p, isLoading: false, error: 'Semua field wajib diisi' }));
      return;
    }

    try {
      if (SB) {
        const { user } = await authService.signUp(email, password, namaLengkap);
        if (!user) throw new Error('Registrasi gagal');
        await initUserRecords(user.id, namaLengkap);
        const all = await loadAllUserData(user.id);
        setState(p => ({
          ...p,
          isLoading: false,
          user: { id: user.id, email: user.email || email, nama_lengkap: namaLengkap },
          ...all,
          currentPage: 'dashboard',
          successMessage: 'Pendaftaran akun berhasil! Silakan lengkapi data diri Anda.',
        }));
      } else {
        await delay(1000);
        const profile = { ...createMockProfile(), nama_lengkap: namaLengkap };
        const pendaftaran = createMockPendaftaran();
        const pembayaran = createMockPembayaran();
        const ujian = createMockUjian();
        const pengumuman = createMockPengumuman();
        saveLocal({ profile, pendaftaran, pembayaran, ujian, pengumuman });
        setState(p => ({
          ...p,
          isLoading: false,
          user: { id: MOCK_USER_ID, email, nama_lengkap: namaLengkap },
          profile, pendaftaran, pembayaran, ujian, pengumuman,
          currentPage: 'dashboard',
          successMessage: 'Pendaftaran akun berhasil! Silakan lengkapi data diri Anda.',
        }));
      }
    } catch (e) {
      setState(p => ({ ...p, isLoading: false, error: msg(e, 'Gagal mendaftar.') }));
    }
  }, []);

  const logout = useCallback(async () => {
    if (SB) { try { await authService.signOut(); } catch (_) { /* ignore */ } }
    setState({
      currentPage: 'home', user: null, profile: null, pendaftaran: null,
      pembayaran: null, ujian: null, pengumuman: null,
      isLoading: false, error: null, successMessage: null, isSupabaseMode: SB,
    });
  }, []);

  // ── DATA OPS ─────────────────────────────────────────────

  const refreshData = useCallback(async () => {
    if (!state.user || !SB) return;
    setState(p => ({ ...p, isLoading: true }));
    try {
      const all = await loadAllUserData(state.user.id);
      setState(p => ({ ...p, ...all, isLoading: false }));
    } catch (e) {
      setState(p => ({ ...p, isLoading: false, error: msg(e, 'Gagal memuat data') }));
    }
  }, [state.user]);

  const updateProfile = useCallback(async (data: Partial<Profile>) => {
    if (!state.user) return;
    setState(p => ({ ...p, isLoading: true, error: null }));
    try {
      if (SB) {
        const updated = await profileService.update(state.user.id, data);
        setState(p => ({ ...p, isLoading: false, profile: updated, successMessage: 'Profil berhasil diperbarui!' }));
      } else {
        await delay(600);
        setState(p => {
          const np = p.profile ? { ...p.profile, ...data } : null;
          if (np) localStorage.setItem('spmb_profile', JSON.stringify(np));
          return { ...p, isLoading: false, profile: np, successMessage: 'Profil berhasil diperbarui!' };
        });
      }
    } catch (e) {
      setState(p => ({ ...p, isLoading: false, error: msg(e, 'Gagal memperbarui profil') }));
    }
  }, [state.user]);

  const submitPendaftaran = useCallback(async (data: Partial<Pendaftaran>) => {
    if (!state.user) return;
    setState(p => ({ ...p, isLoading: true, error: null }));
    try {
      if (SB) {
        const updated = await pendaftaranService.update(state.user.id, { ...data, status_pendaftaran: 'submitted' });
        setState(p => ({ ...p, isLoading: false, pendaftaran: updated, successMessage: 'Formulir pendaftaran berhasil dikirim!' }));
      } else {
        await delay(800);
        setState(p => {
          const np = p.pendaftaran ? { ...p.pendaftaran, ...data, status_pendaftaran: 'submitted' as const } : null;
          if (np) localStorage.setItem('spmb_pendaftaran', JSON.stringify(np));
          return { ...p, isLoading: false, pendaftaran: np, successMessage: 'Formulir pendaftaran berhasil dikirim!' };
        });
      }
    } catch (e) {
      setState(p => ({ ...p, isLoading: false, error: msg(e, 'Gagal mengirim pendaftaran') }));
    }
  }, [state.user]);

  const uploadDokumen = useCallback(async (file: File, docType: 'rapor' | 'ijazah' | 'foto'): Promise<string> => {
    if (!state.user) throw new Error('User not found');
    if (SB) return storageService.uploadDokumen(state.user.id, file, docType);
    return file.name;
  }, [state.user]);

  const uploadBuktiTransfer = useCallback(async (file: File | string) => {
    if (!state.user) return;
    setState(p => ({ ...p, isLoading: true, error: null }));
    try {
      if (SB && file instanceof File) {
        await pembayaranService.uploadBukti(state.user.id, file);
        const updated = await pembayaranService.get(state.user.id);
        setState(p => ({ ...p, isLoading: false, pembayaran: updated, successMessage: 'Bukti transfer berhasil diunggah! Menunggu verifikasi admin.' }));
      } else {
        await delay(1200);
        const name = file instanceof File ? file.name : file;
        setState(p => {
          const np = p.pembayaran ? { ...p.pembayaran, bukti_transfer_url: name, status_pembayaran: 'pending' as const, updated_at: new Date().toISOString() } : null;
          if (np) localStorage.setItem('spmb_pembayaran', JSON.stringify(np));
          return { ...p, isLoading: false, pembayaran: np, successMessage: 'Bukti transfer berhasil diunggah! Menunggu verifikasi admin.' };
        });
      }
    } catch (e) {
      setState(p => ({ ...p, isLoading: false, error: msg(e, 'Gagal mengunggah bukti transfer') }));
    }
  }, [state.user]);

  // ── EXAM ─────────────────────────────────────────────────

  const startExam = useCallback(async () => {
    if (!state.user) return;
    try {
      if (SB) {
        const updated = await ujianService.start(state.user.id);
        setState(p => ({ ...p, ujian: updated }));
      } else {
        setState(p => {
          const nu = p.ujian ? { ...p.ujian, status_ujian: 'sedang_mengerjakan' as const, waktu_mulai: new Date().toISOString() } : null;
          if (nu) localStorage.setItem('spmb_ujian', JSON.stringify(nu));
          return { ...p, ujian: nu };
        });
      }
    } catch (e) {
      setState(p => ({ ...p, error: msg(e, 'Gagal memulai ujian') }));
    }
  }, [state.user]);

  const submitExam = useCallback(async (answers: Record<string, number>, score: number) => {
    if (!state.user) return;
    try {
      const passed = score >= 60;
      const pengumumanUpdate = {
        status_kelulusan: passed ? 'lulus' as const : 'tidak_lulus' as const,
        catatan: passed
          ? `Selamat! Anda dinyatakan LULUS dengan nilai ${score}. Silakan unduh surat kelulusan Anda.`
          : `Maaf, Anda belum memenuhi nilai minimum kelulusan (60). Nilai Anda: ${score}.`,
        no_surat: passed ? `SK/SPMB/${new Date().getFullYear()}/${Math.floor(Math.random() * 9000 + 1000)}` : null,
      };

      if (SB) {
        const updatedUjian = await ujianService.submit(state.user.id, answers, score);
        const updatedPengumuman = await pengumumanService.update(state.user.id, pengumumanUpdate);
        setState(p => ({
          ...p,
          ujian: updatedUjian,
          pengumuman: updatedPengumuman,
          successMessage: `Ujian selesai! Nilai Anda: ${score}/100`,
          currentPage: 'pengumuman',
        }));
      } else {
        setState(p => {
          const nu = p.ujian ? { ...p.ujian, status_ujian: 'selesai' as const, jawaban: answers, nilai_ujian: score, waktu_selesai: new Date().toISOString() } : null;
          const np = p.pengumuman ? { ...p.pengumuman, ...pengumumanUpdate } : null;
          if (nu) localStorage.setItem('spmb_ujian', JSON.stringify(nu));
          if (np) localStorage.setItem('spmb_pengumuman', JSON.stringify(np));
          return { ...p, ujian: nu, pengumuman: np, successMessage: `Ujian selesai! Nilai Anda: ${score}/100`, currentPage: 'pengumuman' };
        });
      }
    } catch (e) {
      setState(p => ({ ...p, error: msg(e, 'Gagal mengirim jawaban ujian') }));
    }
  }, [state.user]);

  // ── CONTEXT VALUE ────────────────────────────────────────

  return (
    <AppContext.Provider
      value={{
        ...state, navigate, login, register, logout,
        updateProfile, submitPendaftaran, uploadBuktiTransfer, uploadDokumen,
        startExam, submitExam, refreshData,
        clearError, clearSuccess, setLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// ── Utilities ──────────────────────────────────────────────

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

function msg(e: unknown, fallback: string) {
  return e instanceof Error ? e.message : fallback;
}

function loadLocal() {
  const g = (k: string) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } };
  return {
    profile: g('spmb_profile') as Profile | null,
    pendaftaran: g('spmb_pendaftaran') as Pendaftaran | null,
    pembayaran: g('spmb_pembayaran') as Pembayaran | null,
    ujian: g('spmb_ujian') as Ujian | null,
    pengumuman: g('spmb_pengumuman') as Pengumuman | null,
  };
}

function saveLocal(d: { profile: Profile; pendaftaran: Pendaftaran; pembayaran: Pembayaran; ujian: Ujian; pengumuman: Pengumuman }) {
  localStorage.setItem('spmb_profile', JSON.stringify(d.profile));
  localStorage.setItem('spmb_pendaftaran', JSON.stringify(d.pendaftaran));
  localStorage.setItem('spmb_pembayaran', JSON.stringify(d.pembayaran));
  localStorage.setItem('spmb_ujian', JSON.stringify(d.ujian));
  localStorage.setItem('spmb_pengumuman', JSON.stringify(d.pengumuman));
}
