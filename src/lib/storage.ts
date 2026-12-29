import { DEFAULT_PORTFOLIO_STATE } from '../data/defaultPortfolio';
import type { PortfolioState } from '../types/portfolio';

const STATE_STORAGE_KEY = 'digital_portfolio_state_v1';
const DB_NAME = 'digital_portfolio_media_v1';
const DB_VERSION = 1;
const STORE_NAME = 'files';

export const PROFILE_PHOTO_KEY = 'profile-photo';

export function getAssignmentPdfKey(assignmentId: number): string {
  return `assignment-pdf-${assignmentId}`;
}

export function getAssignmentImageKey(assignmentId: number, imageId: string): string {
  return `assignment-img-${assignmentId}-${imageId}`;
}

export function loadPortfolioState(): PortfolioState {
  try {
    const raw = window.localStorage.getItem(STATE_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_STATE;
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    if (!parsed.profile || !Array.isArray(parsed.assignments) || !parsed.reflection) {
      return DEFAULT_PORTFOLIO_STATE;
    }

    const mergedAssignments = DEFAULT_PORTFOLIO_STATE.assignments.map((defaultItem) => {
      const saved = parsed.assignments?.find((item) => item.id === defaultItem.id);
      if (!saved) return defaultItem;
      return {
        ...defaultItem,
        ...saved,
        checklistHint: defaultItem.checklistHint,
        images: Array.isArray(saved.images) ? saved.images : [],
        links: Array.isArray(saved.links) ? saved.links : [],
      };
    });

    return {
      profile: {
        ...DEFAULT_PORTFOLIO_STATE.profile,
        ...parsed.profile,
        portfolioPurpose: Array.isArray(parsed.profile.portfolioPurpose)
          ? parsed.profile.portfolioPurpose
          : DEFAULT_PORTFOLIO_STATE.profile.portfolioPurpose,
      },
      assignments: mergedAssignments,
      reflection: {
        ...DEFAULT_PORTFOLIO_STATE.reflection,
        ...parsed.reflection,
      },
      lastSavedAt: parsed.lastSavedAt || new Date().toISOString(),
    };
  } catch {
    return DEFAULT_PORTFOLIO_STATE;
  }
}

export function savePortfolioState(state: PortfolioState): void {
  try {
    window.localStorage.setItem(
      STATE_STORAGE_KEY,
      JSON.stringify({
        ...state,
        lastSavedAt: new Date().toISOString(),
      }),
    );
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaBlob(key: string, blob: Blob): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, key);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function getMediaBlob(key: string): Promise<Blob | null> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const request = tx.objectStore(STORE_NAME).get(key);
      request.onsuccess = () => {
        db.close();
        resolve((request.result as Blob) || null);
      };
      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  } catch {
    return null;
  }
}

export async function deleteMediaBlob(key: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignore delete failures gracefully
  }
}

export async function clearAllMediaBlobs(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignore clear failures gracefully
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatVietnameseDate(isoDate?: string): string {
  if (!isoDate) return '';
  try {
    const d = new Date(isoDate);
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return '';
  }
}
