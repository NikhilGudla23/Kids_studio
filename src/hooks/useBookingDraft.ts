import { useCallback, useEffect, useState } from 'react';
import { EMPTY_BOOKING_DRAFT, type BookingDraft } from '../services/whatsapp';

const STORAGE_KEY = 'dreamland_booking_draft_v1';
const EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

interface StoredDraft {
  savedAt: number;
  draft: BookingDraft;
}

function readDraft(): BookingDraft {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_BOOKING_DRAFT;
    const parsed = JSON.parse(raw) as StoredDraft;
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > EXPIRY_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return EMPTY_BOOKING_DRAFT;
    }
    return { ...EMPTY_BOOKING_DRAFT, ...parsed.draft };
  } catch {
    return EMPTY_BOOKING_DRAFT;
  }
}

export function useBookingDraft() {
  const [draft, setDraft] = useState<BookingDraft>(() => readDraft());

  useEffect(() => {
    try {
      const payload: StoredDraft = { savedAt: Date.now(), draft };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [draft]);

  const updateDraft = useCallback((patch: Partial<BookingDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearDraft = useCallback(() => {
    setDraft(EMPTY_BOOKING_DRAFT);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return { draft, updateDraft, clearDraft };
}
