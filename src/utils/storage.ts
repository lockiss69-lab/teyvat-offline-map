import { UserMapState } from '../types';

const DB_NAME = 'teyvat_offline_map_db';
const DB_VERSION = 1;
const STORE_NAME = 'user_state';
const STATE_KEY = 'main_state_v1';
const FALLBACK_LS_KEY = 'teyvat_offline_map_fallback_v1';

export const DEFAULT_USER_STATE: UserMapState = {
  foundIds: [],
  customPins: [],
  pinNotes: {},
  pinExtraImages: {}
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function loadUserState(): Promise<UserMapState> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        const val = req.result as UserMapState | undefined;
        resolve(val ? { ...DEFAULT_USER_STATE, ...val } : DEFAULT_USER_STATE);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(FALLBACK_LS_KEY);
      if (raw) {
        return { ...DEFAULT_USER_STATE, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage fallback error
    }
    return DEFAULT_USER_STATE;
  }
}

export async function saveUserState(state: UserMapState): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(state, STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage fallback error
    }
  }
}

/**
 * Compresses an uploaded image file on an offscreen canvas so offline storage
 * remains fast and lightweight on mobile devices.
 */
export function compressImageFile(file: File, maxDim = 960, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function normalizeImportedState(raw: unknown): UserMapState {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Format JSON tidak valid');
  }
  const obj = raw as Partial<UserMapState>;
  return {
    foundIds: Array.isArray(obj.foundIds) ? obj.foundIds.filter((x) => typeof x === 'string') : [],
    customPins: Array.isArray(obj.customPins) ? obj.customPins : [],
    pinNotes: obj.pinNotes && typeof obj.pinNotes === 'object' ? obj.pinNotes : {},
    pinExtraImages: obj.pinExtraImages && typeof obj.pinExtraImages === 'object' ? obj.pinExtraImages : {}
  };
}
