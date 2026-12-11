import { whatsapp } from '../config/siteData';
import { withUtm } from './utm';

/**
 * Собирает диплинк вида https://wa.me/{PHONE}?text=...
 * Текст кодируется через encodeURIComponent, UTM-метки добавляются
 * отдельными параметрами и не портят предзаполненное сообщение.
 */
export function buildWhatsAppUrl(message: string = whatsapp.defaultMessage): string {
  const base = `https://wa.me/${whatsapp.phone}?text=${encodeURIComponent(message)}`;
  return withUtm(base);
}
