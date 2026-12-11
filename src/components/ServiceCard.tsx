import { ChevronRight } from 'lucide-react';
import type { Service } from '../config/siteData';
import { Icon } from './Icon';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
  /** Последняя карточка при нечётном количестве услуг занимает всю ширину. */
  featured?: boolean;
}

export function ServiceCard({ service, onSelect, featured = false }: ServiceCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      aria-label={`Подробнее: ${service.title}`}
      className={`group relative flex rounded-2xl border border-line bg-surface text-left transition duration-200 hover:border-brand/60 active:scale-[0.985] ${
        featured ? 'col-span-2 flex-row items-center gap-3 p-3.5' : 'flex-col p-3.5'
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand/20 ${
          featured ? '' : 'mb-3'
        }`}
      >
        <Icon name={service.icon} size={19} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-bold leading-tight text-ink">
          {service.title}
        </span>
        <span className="mt-1 block text-[10.5px] leading-snug text-muted">
          {service.short}
        </span>
      </span>

      <ChevronRight
        size={15}
        className={featured ? 'ml-1 shrink-0 text-muted' : 'absolute right-3 top-3.5 text-muted/70'}
        aria-hidden="true"
      />
    </button>
  );
}
