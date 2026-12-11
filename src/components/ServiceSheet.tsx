import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Check, X } from 'lucide-react';
import { analytics, ui, type Service } from '../config/siteData';
import { buildWhatsAppUrl } from '../utils/deeplinks';
import { trackEvent } from '../utils/analytics';
import { Icon } from './Icon';

interface ServiceSheetProps {
  service: Service;
  onClose: () => void;
}

/** Шторка с описанием технологии и диплинком в WhatsApp. */
export function ServiceSheet({ service, onClose }: ServiceSheetProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  const href = buildWhatsAppUrl(service.message);

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      <div
        className="absolute inset-0 animate-fade-in bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-sheet-title"
        className="animate-sheet-in relative w-full max-w-[480px] rounded-t-[28px] border border-line bg-surface px-5 pb-[max(22px,env(safe-area-inset-bottom))] pt-4 shadow-[0_-12px_60px_rgba(0,0,0,0.5)]"
      >
        <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-line" aria-hidden="true" />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={ui.close}
          className="absolute right-4 top-5 flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted transition hover:text-ink"
        >
          <X size={17} />
        </button>

        <div className="flex items-center gap-3 pr-8">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <Icon name={service.icon} size={21} />
          </span>
          <h2 id="service-sheet-title" className="text-[18px] font-extrabold leading-tight">
            {service.title}
          </h2>
        </div>

        <ul className="mt-5 space-y-3">
          {service.details.map((detail) => (
            <li key={detail} className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted">
              <Check size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-brand" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>

        {service.priceFrom && (
          <p className="mt-5 inline-flex rounded-lg border border-brand/30 bg-brand/10 px-2.5 py-1.5 text-[11px] font-bold text-brand">
            {service.priceFrom}
          </p>
        )}

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            trackEvent(analytics.events.whatsappClick, {
              source: 'service_sheet',
              service: service.id,
            })
          }
          className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-[13px] font-extrabold text-white transition hover:bg-brand-hover active:scale-[0.99]"
        >
          <Icon name="whatsapp" size={19} />
          {ui.serviceCta}
        </a>
      </div>
    </div>,
    document.body,
  );
}
