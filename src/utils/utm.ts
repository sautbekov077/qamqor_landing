/**
 * Легкая UTM-подсистема: перехватываем метки из адреса один раз,
 * храним в sessionStorage и дописываем во все внешние ссылки.
 * Это позволяет видеть источник перехода даже после перехода в мессенджер.
 */

const STORAGE_KEY = 'qamqor_utm';
const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'ttclid',
] as const;

export function captureUtm(): void {
  try {
    const incoming = new URLSearchParams(window.location.search);
    const stored = new URLSearchParams();

    // Если метки уже сохранены — не теряем их при повторном заходе.
    const previous = sessionStorage.getItem(STORAGE_KEY);
    if (previous) new URLSearchParams(previous).forEach((value, key) => stored.set(key, value));

    TRACKED_PARAMS.forEach((key) => {
      const value = incoming.get(key);
      if (value) stored.set(key, value);
    });

    if (stored.toString()) sessionStorage.setItem(STORAGE_KEY, stored.toString());
  } catch {
    // sessionStorage может быть недоступен (приватный режим) — работаем без меток.
  }
}

/** Добавляет сохранённые UTM-метки к любой абсолютной ссылке. */
export function withUtm(url: string): string {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return url;

    const parsed = new URL(url, window.location.origin);
    new URLSearchParams(saved).forEach((value, key) => {
      if (!parsed.searchParams.has(key)) parsed.searchParams.set(key, value);
    });
    return parsed.toString();
  } catch {
    return url;
  }
}
