// =========================================================================
// Cyber Esport UKM — Unified API Client
// Membaca VITE_API_URL (default relatif '/api') tanpa hardcode localhost.
// Jika backend tidak aktif (mis. preview statis di GitKarya / gitrun),
// otomatis fallback ke localStorage pre-seeded data agar aplikasi tetap
// 100% terisi dan interaktif untuk demonstrasi.
// =========================================================================

import {
  SEED_ASPIRATIONS,
  SEED_PROGRAMS,
  SEED_REGISTRATIONS,
  SEED_SCHEDULES,
  SEED_USERS,
} from '../data/seedData';

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

const KEYS = {
  token: 'ce_jwt_token',
  user: 'ce_current_user',
  programs: 'ce_demo_programs',
  schedules: 'ce_demo_schedules',
  users: 'ce_demo_users',
  registrations: 'ce_demo_registrations',
  aspirations: 'ce_demo_aspirations',
  mode: 'ce_api_mode', // 'live' | 'demo'
};

// Local demo password map (only for standalone offline preview)
const DEMO_PASSWORDS = {
  'admin@ukmesport.ac.id': 'Admin123!',
  'user@ukmesport.ac.id': 'User123!',
};

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function ensureDemoSeeds() {
  readStore(KEYS.programs, SEED_PROGRAMS);
  readStore(KEYS.schedules, SEED_SCHEDULES);
  readStore(KEYS.users, SEED_USERS);
  readStore(KEYS.registrations, SEED_REGISTRATIONS);
  readStore(KEYS.aspirations, SEED_ASPIRATIONS);
}

function getDemoPasswords() {
  const custom = readStore('ce_demo_pw', {});
  return { ...DEMO_PASSWORDS, ...custom };
}

function setDemoPassword(email, password) {
  const custom = readStore('ce_demo_pw', {});
  custom[email.toLowerCase()] = password;
  writeStore('ce_demo_pw', custom);
}

export function getToken() {
  return localStorage.getItem(KEYS.token);
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(KEYS.user);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(token, user) {
  if (token) localStorage.setItem(KEYS.token, token);
  if (user) localStorage.setItem(KEYS.user, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(KEYS.token);
  localStorage.removeItem(KEYS.user);
}

export function getApiMode() {
  return localStorage.getItem(KEYS.mode) || 'live';
}

function setApiMode(mode) {
  localStorage.setItem(KEYS.mode, mode);
}

function buildError(message, status = 400, errors = null) {
  const err = new Error(message);
  err.status = status;
  err.errors = errors;
  return err;
}

function parseJsonResponse(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function fileToDataUrl(file) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

/**
 * Core HTTP wrapper. Returns { ok: true, data } when Laravel responds with JSON.
 * Throws `{ isNetworkOrStaticFallback: true }` when API endpoint is unavailable
 * (network error or static host returning HTML instead of JSON).
 */
async function requestLive(path, options = {}) {
  const token = getToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    Accept: 'application/json',
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    const err = new Error('Backend tidak terjangkau');
    err.isUnavailable = true;
    throw err;
  }

  const contentType = res.headers.get('content-type') || '';
  const text = await res.text();
  const data = parseJsonResponse(text);

  // When frontend runs on a static server, /api/* often returns index.html (text/html) or 404/405 without JSON
  if (!contentType.includes('application/json') && (res.status === 404 || res.status === 405 || text.trim().startsWith('<!'))) {
    const err = new Error('API JSON tidak tersedia');
    err.isUnavailable = true;
    throw err;
  }

  if (res.status >= 500 && !data) {
    const err = new Error('Server API sedang tidak aktif');
    err.isUnavailable = true;
    throw err;
  }

  if (!res.ok) {
    const firstFieldErr = data?.errors ? Object.values(data.errors).flat()[0] : null;
    throw buildError(
      firstFieldErr || data?.message || data?.error || `Permintaan gagal (${res.status}).`,
      res.status,
      data?.errors || null
    );
  }

  setApiMode('live');
  return data;
}

function resolveProgramImageUrl(item) {
  if (!item) return '/images/program-tournament.jpg';
  if (item.image_url) return item.image_url;
  if (!item.image) return '/images/program-tournament.jpg';
  if (
    item.image.startsWith('http://') ||
    item.image.startsWith('https://') ||
    item.image.startsWith('data:') ||
    item.image.startsWith('/')
  ) {
    return item.image;
  }
  if (item.image.startsWith('images/')) return `/${item.image}`;
  return `/storage/${item.image}`;
}

export function normalizeProgram(item) {
  return {
    ...item,
    category: item.category || 'Umum',
    status: item.status || 'Perencanaan',
    image_url: resolveProgramImageUrl(item),
  };
}

// =========================================================================
// AUTH ENDPOINTS
// =========================================================================
export const authApi = {
  async login({ email, password }) {
    try {
      const data = await requestLive('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      saveSession(data.access_token, data.user);
      return { token: data.access_token, user: data.user, mode: 'live' };
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const users = readStore(KEYS.users, SEED_USERS);
      const pwMap = getDemoPasswords();
      const normalized = email.trim().toLowerCase();
      const found = users.find((u) => u.email.toLowerCase() === normalized);
      if (!found || pwMap[normalized] !== password) {
        throw buildError('Email atau password salah.', 401);
      }
      const fakeToken = `demo.${btoa(`${found.id}:${found.role}`)}`;
      saveSession(fakeToken, found);
      return { token: fakeToken, user: found, mode: 'demo' };
    }
  },

  async register({ name, email, division, password, password_confirmation }) {
    try {
      const data = await requestLive('/register', {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          division: division || 'Umum',
          password,
          password_confirmation,
        }),
      });
      saveSession(data.access_token, data.user);
      return { token: data.access_token, user: data.user, mode: 'live' };
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const users = readStore(KEYS.users, SEED_USERS);
      const normalized = email.trim().toLowerCase();
      if (password !== password_confirmation) {
        throw buildError('Konfirmasi password tidak cocok.', 422);
      }
      if (password.length < 6) {
        throw buildError('Password minimal 6 karakter.', 422);
      }
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        throw buildError('Email sudah terdaftar. Silakan gunakan email lain atau login.', 422);
      }
      // Always force role to 'user' for self-registration security
      const newUser = {
        id: Date.now(),
        name: name.trim(),
        email: normalized,
        role: 'user',
        division: division || 'Umum',
        created_at: new Date().toISOString(),
      };
      users.unshift(newUser);
      writeStore(KEYS.users, users);
      setDemoPassword(normalized, password);
      const fakeToken = `demo.${btoa(`${newUser.id}:user`)}`;
      saveSession(fakeToken, newUser);
      return { token: fakeToken, user: newUser, mode: 'demo' };
    }
  },

  async me() {
    try {
      const data = await requestLive('/me', { method: 'GET' });
      if (data?.user) saveSession(getToken(), data.user);
      return data.user;
    } catch (err) {
      if (!err.isUnavailable) {
        clearSession();
        throw err;
      }
      setApiMode('demo');
      return getStoredUser();
    }
  },

  async updateProfile({ name, division, current_password, new_password, new_password_confirmation }) {
    try {
      const data = await requestLive('/me', {
        method: 'PUT',
        body: JSON.stringify({
          name,
          division: division || undefined,
          current_password: current_password || undefined,
          new_password: new_password || undefined,
          new_password_confirmation: new_password_confirmation || undefined,
        }),
      });
      if (data?.user) saveSession(getToken(), data.user);
      return data;
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const current = getStoredUser();
      if (!current) throw buildError('Sesi berakhir. Silakan login kembali.', 401);
      if (new_password) {
        const pwMap = getDemoPasswords();
        if (pwMap[current.email.toLowerCase()] !== current_password) {
          throw buildError('Password saat ini tidak sesuai.', 422);
        }
        if (new_password !== new_password_confirmation) {
          throw buildError('Konfirmasi password baru tidak cocok.', 422);
        }
        setDemoPassword(current.email, new_password);
      }
      const updated = {
        ...current,
        name: name.trim(),
        division: division || current.division || 'Umum',
      };
      const users = readStore(KEYS.users, SEED_USERS).map((u) =>
        u.id === current.id ? updated : u
      );
      writeStore(KEYS.users, users);
      saveSession(getToken(), updated);
      return { message: 'Profil berhasil diperbarui.', user: updated };
    }
  },

  async logout() {
    try {
      await requestLive('/logout', { method: 'POST' });
    } catch {
      // ignore on offline/expired token
    } finally {
      clearSession();
    }
  },
};

// =========================================================================
// PROGRAMS ENDPOINTS (Public Read, Admin CRUD)
// =========================================================================
export const programsApi = {
  async list({ status, category, search } = {}) {
    const params = new URLSearchParams();
    if (status && status !== 'Semua') params.set('status', status);
    if (category && category !== 'Semua') params.set('category', category);
    if (search) params.set('search', search);
    const qs = params.toString() ? `?${params.toString()}` : '';

    try {
      const data = await requestLive(`/programs${qs}`, { method: 'GET' });
      return (data.data || []).map(normalizeProgram);
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      let list = readStore(KEYS.programs, SEED_PROGRAMS).map(normalizeProgram);
      if (status && status !== 'Semua') list = list.filter((p) => p.status === status);
      if (category && category !== 'Semua') list = list.filter((p) => p.category === category);
      if (search) {
        const kw = search.toLowerCase();
        list = list.filter(
          (p) =>
            p.judul.toLowerCase().includes(kw) ||
            p.deskripsi.toLowerCase().includes(kw) ||
            (p.category || '').toLowerCase().includes(kw)
        );
      }
      return list;
    }
  },

  async create(payload, imageFile) {
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') formData.append(k, v);
    });
    if (imageFile) formData.append('image', imageFile);

    try {
      const data = await requestLive('/programs', { method: 'POST', body: formData });
      return normalizeProgram(data.data);
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const dataUrl = imageFile ? await fileToDataUrl(imageFile) : null;
      const list = readStore(KEYS.programs, SEED_PROGRAMS);
      const newItem = normalizeProgram({
        id: Date.now(),
        judul: payload.judul,
        category: payload.category || 'Umum',
        icon: payload.icon || 'trophy',
        deskripsi: payload.deskripsi,
        status: payload.status || 'Perencanaan',
        tanggal: payload.tanggal || null,
        image: dataUrl || 'images/program-tournament.jpg',
        image_url: dataUrl || '/images/program-tournament.jpg',
        created_at: new Date().toISOString(),
      });
      list.unshift(newItem);
      writeStore(KEYS.programs, list);
      return newItem;
    }
  },

  async update(id, payload, imageFile) {
    const formData = new FormData();
    formData.append('_method', 'PUT');
    Object.entries(payload).forEach(([k, v]) => {
      if (v !== null && v !== undefined) formData.append(k, v);
    });
    if (imageFile) formData.append('image', imageFile);

    try {
      const data = await requestLive(`/programs/${id}`, { method: 'POST', body: formData });
      return normalizeProgram(data.data);
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const dataUrl = imageFile ? await fileToDataUrl(imageFile) : null;
      const list = readStore(KEYS.programs, SEED_PROGRAMS);
      let updatedItem = null;
      const next = list.map((item) => {
        if (String(item.id) !== String(id)) return item;
        updatedItem = normalizeProgram({
          ...item,
          ...payload,
          image: dataUrl || item.image,
          image_url: dataUrl || item.image_url,
        });
        return updatedItem;
      });
      if (!updatedItem) throw buildError('Program kerja tidak ditemukan.', 404);
      writeStore(KEYS.programs, next);
      return updatedItem;
    }
  },

  async remove(id) {
    try {
      return await requestLive(`/programs/${id}`, { method: 'DELETE' });
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const list = readStore(KEYS.programs, SEED_PROGRAMS).filter(
        (item) => String(item.id) !== String(id)
      );
      writeStore(KEYS.programs, list);
      return { message: 'Program kerja berhasil dihapus.' };
    }
  },
};

// =========================================================================
// SCHEDULES ENDPOINTS (Public Read, Admin CRUD)
// =========================================================================
export const schedulesApi = {
  async list({ division, type } = {}) {
    const params = new URLSearchParams();
    if (division && division !== 'Semua') params.set('division', division);
    if (type && type !== 'Semua') params.set('type', type);
    const qs = params.toString() ? `?${params.toString()}` : '';

    try {
      const data = await requestLive(`/schedules${qs}`, { method: 'GET' });
      return data.data || [];
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const currentUser = getStoredUser();
      const isAuth = Boolean(currentUser);
      const regs = readStore(KEYS.registrations, SEED_REGISTRATIONS);
      let list = readStore(KEYS.schedules, SEED_SCHEDULES);
      if (division && division !== 'Semua') list = list.filter((s) => s.division === division);
      if (type && type !== 'Semua') list = list.filter((s) => s.type === type);
      return list.map((s) => ({
        ...s,
        room_link: isAuth ? s.room_link || null : null,
        captain_contact: isAuth ? s.captain_contact || null : null,
        is_private_locked: !isAuth,
        is_registered: isAuth
          ? regs.some((r) => String(r.user_id) === String(currentUser.id) && String(r.schedule_id) === String(s.id))
          : false,
        registrations_count: regs.filter((r) => String(r.schedule_id) === String(s.id)).length,
      }));
    }
  },

  async create(payload) {
    try {
      const data = await requestLive('/schedules', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      return data.data;
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const list = readStore(KEYS.schedules, SEED_SCHEDULES);
      const newItem = {
        id: Date.now(),
        ...payload,
        created_at: new Date().toISOString(),
      };
      list.unshift(newItem);
      writeStore(KEYS.schedules, list);
      return newItem;
    }
  },

  async update(id, payload) {
    try {
      const data = await requestLive(`/schedules/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      return data.data;
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const list = readStore(KEYS.schedules, SEED_SCHEDULES);
      let updatedItem = null;
      const next = list.map((item) => {
        if (String(item.id) !== String(id)) return item;
        updatedItem = { ...item, ...payload };
        return updatedItem;
      });
      if (!updatedItem) throw buildError('Jadwal tidak ditemukan.', 404);
      writeStore(KEYS.schedules, next);
      return updatedItem;
    }
  },

  async remove(id) {
    try {
      return await requestLive(`/schedules/${id}`, { method: 'DELETE' });
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const list = readStore(KEYS.schedules, SEED_SCHEDULES).filter(
        (item) => String(item.id) !== String(id)
      );
      writeStore(KEYS.schedules, list);
      return { message: 'Jadwal berhasil dihapus.' };
    }
  },
};

// =========================================================================
// MEMBER ENDPOINTS (Auth required: daftar scrim/event & kirim aspirasi)
// =========================================================================
export const memberApi = {
  async myRegistrations() {
    try {
      const data = await requestLive('/member/registrations', { method: 'GET' });
      return data.data || [];
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const user = getStoredUser();
      if (!user) throw buildError('Silakan login terlebih dahulu.', 401);
      const regs = readStore(KEYS.registrations, SEED_REGISTRATIONS).filter(
        (r) => String(r.user_id) === String(user.id)
      );
      const schedules = readStore(KEYS.schedules, SEED_SCHEDULES);
      return regs.map((r) => ({
        ...r,
        schedule: schedules.find((s) => String(s.id) === String(r.schedule_id)) || null,
      }));
    }
  },

  async registerSchedule(scheduleId, note = '') {
    try {
      return await requestLive(`/schedules/${scheduleId}/register`, {
        method: 'POST',
        body: JSON.stringify({ note: note || null }),
      });
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const user = getStoredUser();
      if (!user) throw buildError('Silakan login terlebih dahulu.', 401);
      const schedules = readStore(KEYS.schedules, SEED_SCHEDULES);
      const schedule = schedules.find((s) => String(s.id) === String(scheduleId));
      if (!schedule) throw buildError('Jadwal tidak ditemukan.', 404);
      const regs = readStore(KEYS.registrations, SEED_REGISTRATIONS);
      const existing = regs.find(
        (r) => String(r.user_id) === String(user.id) && String(r.schedule_id) === String(scheduleId)
      );
      if (existing) {
        return { message: 'Kamu sudah terdaftar pada jadwal kegiatan ini.', data: { ...existing, schedule } };
      }
      const created = {
        id: Date.now(),
        user_id: user.id,
        schedule_id: schedule.id,
        note: note || null,
        status: 'Terdaftar',
        created_at: new Date().toISOString(),
      };
      regs.unshift(created);
      writeStore(KEYS.registrations, regs);
      return { message: 'Berhasil mendaftar ke jadwal kegiatan ini!', data: { ...created, schedule } };
    }
  },

  async cancelSchedule(scheduleId) {
    try {
      return await requestLive(`/schedules/${scheduleId}/register`, {
        method: 'DELETE',
      });
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user) throw buildError('Silakan login terlebih dahulu.', 401);
      const regs = readStore(KEYS.registrations, SEED_REGISTRATIONS).filter(
        (r) => !(String(r.user_id) === String(user.id) && String(r.schedule_id) === String(scheduleId))
      );
      writeStore(KEYS.registrations, regs);
      return { message: 'Pendaftaran kegiatan berhasil dibatalkan.' };
    }
  },

  async myAspirations() {
    try {
      const data = await requestLive('/member/aspirations', { method: 'GET' });
      return data.data || [];
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const user = getStoredUser();
      if (!user) throw buildError('Silakan login terlebih dahulu.', 401);
      return readStore(KEYS.aspirations, SEED_ASPIRATIONS).filter(
        (a) => String(a.user_id) === String(user.id)
      );
    }
  },

  async submitAspiration({ category, subject, message }) {
    try {
      return await requestLive('/aspirations', {
        method: 'POST',
        body: JSON.stringify({ category, subject, message }),
      });
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const user = getStoredUser();
      if (!user) throw buildError('Silakan login terlebih dahulu.', 401);
      if (!message || message.trim().length < 10) {
        throw buildError('Pesan minimal 10 karakter.', 422);
      }
      const list = readStore(KEYS.aspirations, SEED_ASPIRATIONS);
      const created = {
        id: Date.now(),
        user_id: user.id,
        category: category || 'Saran',
        subject: subject.trim(),
        message: message.trim(),
        status: 'Menunggu',
        created_at: new Date().toISOString(),
      };
      list.unshift(created);
      writeStore(KEYS.aspirations, list);
      return { message: 'Aspirasi/saran berhasil dikirim ke pengurus UKM.', data: created };
    }
  },
};

// =========================================================================
// ADMIN STATS & USERS ENDPOINTS
// =========================================================================
export const adminApi = {
  async stats() {
    try {
      return await requestLive('/admin/stats', { method: 'GET' });
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const programs = readStore(KEYS.programs, SEED_PROGRAMS);
      const schedules = readStore(KEYS.schedules, SEED_SCHEDULES);
      const users = readStore(KEYS.users, SEED_USERS);
      const regs = readStore(KEYS.registrations, SEED_REGISTRATIONS);
      const aspirations = readStore(KEYS.aspirations, SEED_ASPIRATIONS);
      const totalPrograms = programs.length;
      const donePrograms = programs.filter((p) => p.status === 'Terlaksana').length;

      return {
        programs: {
          total: totalPrograms,
          running: programs.filter((p) => p.status === 'Sedang Berjalan').length,
          planned: programs.filter((p) => p.status === 'Perencanaan').length,
          done: donePrograms,
          percentage: totalPrograms > 0 ? Math.round((donePrograms / totalPrograms) * 100) : 0,
        },
        schedules: {
          total: schedules.length,
          scrim: schedules.filter((s) => s.type === 'Scrim').length,
          turnamen: schedules.filter((s) => s.type === 'Turnamen').length,
          workshop: schedules.filter((s) => s.type === 'Workshop').length,
          byDivision: {
            Valorant: schedules.filter((s) => s.division === 'Valorant').length,
            MLBB: schedules.filter((s) => s.division === 'MLBB').length,
            Caster: schedules.filter((s) => s.division === 'Caster').length,
          },
        },
        users: {
          total: users.length,
          admins: users.filter((u) => u.role === 'admin').length,
          members: users.filter((u) => u.role === 'user').length,
          registrations: regs.length,
          aspirations: aspirations.length,
        },
      };
    }
  },

  async users() {
    try {
      const data = await requestLive('/admin/users', { method: 'GET' });
      return data.data || [];
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      return readStore(KEYS.users, SEED_USERS);
    }
  },

  async aspirations() {
    try {
      const data = await requestLive('/admin/aspirations', { method: 'GET' });
      return data.data || [];
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      ensureDemoSeeds();
      const users = readStore(KEYS.users, SEED_USERS);
      return readStore(KEYS.aspirations, SEED_ASPIRATIONS).map((a) => ({
        ...a,
        user: users.find((u) => String(u.id) === String(a.user_id)) || null,
      }));
    }
  },

  async updateAspirationStatus(id, status) {
    try {
      const data = await requestLive(`/admin/aspirations/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      return data.data;
    } catch (err) {
      if (!err.isUnavailable) throw err;
      setApiMode('demo');
      const user = getStoredUser();
      if (!user || user.role !== 'admin') {
        throw buildError('Akses ditolak. Khusus Admin (Pengurus UKM).', 403);
      }
      const list = readStore(KEYS.aspirations, SEED_ASPIRATIONS);
      const users = readStore(KEYS.users, SEED_USERS);
      let updated = null;
      const next = list.map((a) => {
        if (String(a.id) !== String(id)) return a;
        updated = { ...a, status };
        return updated;
      });
      if (!updated) throw buildError('Aspirasi tidak ditemukan.', 404);
      writeStore(KEYS.aspirations, next);
      return { ...updated, user: users.find((u) => String(u.id) === String(updated.user_id)) || null };
    }
  },
};
