import { analytics } from '../config/siteData';
import { withUtm } from './utm';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
  }
}

/**
 * Единая точка отправки событий. Пока enabled: false — ничего не делаем.
 * Когда в index.html будут добавлены базовые коды пикселей, достаточно
 * заменить ID и включить analytics.enabled в siteData.ts.
 */
export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  if (!analytics.enabled) return;

  if (analytics.metaPixelId) window.fbq?.('trackCustom', event, params);
  if (analytics.tiktokPixelId) window.ttq?.track(event, params);
}

/** Универсальный переход по внешней ссылке с UTM и событием. */
export function trackOutbound(url: string, event?: string, params?: Record<string, unknown>): string {
  if (event) trackEvent(event, params);
  return withUtm(url);
}
