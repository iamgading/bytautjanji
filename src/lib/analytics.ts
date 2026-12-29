export type TautJanjiEvent = 'ViewDemo' | 'StartOrder' | 'ContactWhatsApp' | 'CompleteAdventure';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, payload?: Record<string, unknown>) => void };
  }
}

const META_EVENT_MAP: Record<TautJanjiEvent, string> = {
  ViewDemo: 'ViewContent',
  StartOrder: 'InitiateCheckout',
  ContactWhatsApp: 'Contact',
  CompleteAdventure: 'ViewContent',
};

const TIKTOK_EVENT_MAP: Record<TautJanjiEvent, string> = {
  ViewDemo: 'ViewContent',
  StartOrder: 'InitiateCheckout',
  ContactWhatsApp: 'Contact',
  CompleteAdventure: 'ViewContent',
};

export function trackEvent(
  eventName: TautJanjiEvent,
  params: Record<string, string | number> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', META_EVENT_MAP[eventName], {
        ...params,
        content_category: 'wedding_invitation',
      });
    }
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track(TIKTOK_EVENT_MAP[eventName], {
        ...params,
        content_type: 'product',
      });
    }
  } catch {
    // never break UX due to blocked analytics scripts
  }
}

export function getStoredUtmLabel(): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = sessionStorage.getItem('tautjanji_utm');
    if (!raw) return '';
    const utm = JSON.parse(raw) as Record<string, string>;
    const parts = [utm.utm_source, utm.utm_medium, utm.utm_campaign].filter(Boolean);
    return parts.join(' / ');
  } catch {
    return '';
  }
}
