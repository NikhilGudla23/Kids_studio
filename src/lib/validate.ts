import type { BookingDraft } from '../services/whatsapp';
import { getMaxDateIso, getTodayIso } from './formatDate';

export type FieldErrors = Partial<Record<keyof BookingDraft, string>>;

/**
 * Validates a 10-digit Indian mobile number (accepts optional +91, 91, 0, spaces, dashes).
 */
export function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 11 && digits.startsWith('0')) return /^[6-9]\d{9}$/.test(digits.slice(1));
  if (digits.length === 12 && digits.startsWith('91')) return /^[6-9]\d{9}$/.test(digits.slice(2));
  return false;
}

export function validateBookingStep(step: number, draft: BookingDraft): FieldErrors {
  const errors: FieldErrors = {};

  if (step === 1) {
    if (!draft.parentName.trim() || draft.parentName.trim().length < 2) {
      errors.parentName = 'Please enter your name.';
    }
    if (!draft.phone.trim()) {
      errors.phone = 'Please enter a 10-digit mobile number.';
    } else if (!isValidIndianPhone(draft.phone)) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!draft.childAge.trim()) {
      errors.childAge = 'Please choose your child’s age.';
    }
  }

  if (step === 2) {
    if (!draft.packageId) {
      errors.packageId = 'Please select Indoor Studio or Outdoor Shoot.';
    }
    if (!draft.photographyType) {
      errors.photographyType = 'Please choose a photography type.';
    }
    if (draft.specialRequests.length > 500) {
      errors.specialRequests = 'Please keep your note under 500 characters.';
    }
  }

  if (step === 3) {
    const today = getTodayIso();
    const max = getMaxDateIso(90);
    if (!draft.preferredDate) {
      errors.preferredDate = 'Please pick your preferred date.';
    } else if (draft.preferredDate < today) {
      errors.preferredDate = 'Please choose today or a future date.';
    } else if (draft.preferredDate > max) {
      errors.preferredDate = 'Please choose a date within the next 90 days.';
    }
    if (!draft.slotId) {
      errors.slotId = 'Please select a preferred time slot.';
    }
  }

  return errors;
}
