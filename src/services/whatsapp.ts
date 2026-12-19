import { STUDIO } from '../data/studio';
import { PACKAGES, type PackageId } from '../data/packages';
import { PHOTOGRAPHY_TYPES, TIME_SLOTS, type TimeSlot } from '../data/slots';
import { formatBookingDate } from '../lib/formatDate';

export interface BookingDraft {
  parentName: string;
  phone: string;
  childName: string;
  childAge: string;
  packageId: PackageId | '';
  photographyType: string;
  specialRequests: string;
  preferredDate: string; // YYYY-MM-DD
  slotId: TimeSlot['id'] | '';
}

export const EMPTY_BOOKING_DRAFT: BookingDraft = {
  parentName: '',
  phone: '',
  childName: '',
  childAge: '',
  packageId: '',
  photographyType: '',
  specialRequests: '',
  preferredDate: '',
  slotId: '',
};

/**
 * Single isolated module that builds WhatsApp enquiry URLs.
 * Later, `submitBooking` can be updated to POST to a backend API
 * while returning the WhatsApp link as a fallback.
 */
export function buildWhatsAppMessage(draft: BookingDraft): string {
  const pkg = PACKAGES.find((p) => p.id === draft.packageId);
  const typeObj = PHOTOGRAPHY_TYPES.find((t) => t.id === draft.photographyType);
  const slotObj = TIME_SLOTS.find((s) => s.id === draft.slotId);

  const lines: string[] = [
    `Hello ${STUDIO.displayName}!`,
    '',
    'I would like to enquire about a photography session.',
    '',
    `Parent Name: ${draft.parentName.trim()}`,
    `Phone: ${draft.phone.trim()}`,
  ];

  if (draft.childName.trim()) {
    lines.push(`Child Name: ${draft.childName.trim()}`);
  }
  if (draft.childAge.trim()) {
    lines.push(`Child's Age: ${draft.childAge.trim()}`);
  }
  if (typeObj) {
    lines.push(`Photography Type: ${typeObj.label}`);
  } else if (draft.photographyType.trim()) {
    lines.push(`Photography Type: ${draft.photographyType.trim()}`);
  }
  if (pkg) {
    lines.push(`Package: ${pkg.shortName}`);
  }
  if (draft.preferredDate) {
    lines.push(`Preferred Date: ${formatBookingDate(draft.preferredDate)}`);
  }
  if (slotObj) {
    lines.push(`Preferred Slot: ${slotObj.whatsappLabel}`);
  }
  if (draft.specialRequests.trim()) {
    lines.push(`Special Requests: ${draft.specialRequests.trim()}`);
  }

  lines.push('', 'Please confirm availability and the final package price.', 'Thank you!');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return STUDIO.whatsappBaseUrl;
  }
  return `${STUDIO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Hello ${STUDIO.displayName}! I have a question about ${topic}.`
    : `Hello ${STUDIO.displayName}! I would like to know more about your kids photography packages and available slots.`;
  return buildWhatsAppUrl(text);
}

export async function submitBooking(
  draft: BookingDraft
): Promise<{ whatsappUrl: string; message: string }> {
  const message = buildWhatsAppMessage(draft);
  const whatsappUrl = buildWhatsAppUrl(message);
  return { whatsappUrl, message };
}
