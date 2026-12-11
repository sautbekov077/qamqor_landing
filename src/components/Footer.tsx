import { analytics, brand, location } from '../config/siteData';
import { trackEvent } from '../utils/analytics';
import { withUtm } from '../utils/utm';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer
      id="contacts"
      className="border-t border-line bg-surface/70 px-5 pb-[max(22px,env(safe-area-inset-bottom))] pt-6"
    >
      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand">
        Контакты
      </p>
      <h2 className="mt-1.5 text-[17px] font-extrabold">
        {brand.name} · {brand.city}
      </h2>
      <p className="mt-2 text-[12px] leading-relaxed text-muted">{location.address}</p>
      <p className="mt-1 flex items-center gap-1.5 text-[12px] text-muted">
        <Icon name="clock" size={13} />
        {location.hours}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {location.links.map((link) => {
          return (
            <a
              key={link.id}
              href={withUtm(link.url)}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent(analytics.events.routeClick, {
                  source: 'footer',
                  target: link.id,
                })
              }
              className="flex min-h-[42px] items-center gap-2 rounded-xl border border-line bg-surface px-3 text-[11px] font-bold text-ink transition hover:border-brand/60 active:scale-[0.98]"
            >
              <Icon name={link.icon} size={16} className="shrink-0 text-brand" />
              <span className="truncate">{link.label}</span>
            </a>
          );
        })}
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-muted/70">{location.note}</p>
      <p className="mt-3 text-center text-[10px] text-muted/50">
        © {new Date().getFullYear()} {brand.name} · {brand.city}
      </p>
    </footer>
  );
}
