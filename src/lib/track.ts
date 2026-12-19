export type TrackEventName =
  | 'whatsapp_send'
  | 'whatsapp_click'
  | 'call_tap'
  | 'filter_use'
  | 'package_select'
  | 'book_click'
  | 'lightbox_open';

/**
 * Analytics-ready event hook. No third-party vendor is installed yet,
 * so no cookie banner is required. Wire your analytics provider here later.
 */
export function track(_event: TrackEventName, _payload?: Record<string, string | number>): void {
  // Intentionally a no-op until analytics vendor is selected.
}
