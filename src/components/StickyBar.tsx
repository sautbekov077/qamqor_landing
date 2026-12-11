import { analytics, links, ui, whatsapp } from '../config/siteData';
import { trackEvent } from '../utils/analytics';
import { withUtm } from '../utils/utm';
import { Icon } from './Icon';

/**
 * Sticky-панель в потоке документа: пока листаем — прилипает к низу экрана,
 * а при доскролле до футера плавно «садится» над ним и не перекрывает контакты.
 */
export function StickyBar() {
  return (
    <nav
      aria-label="Быстрые действия"
      className="sticky bottom-0 z-30 border-t border-line bg-graphite/85 safe-bottom pt-3 backdrop-blur-xl"
    >
      <div className="flex items-center gap-2">
        <a
          href={whatsapp.estimateUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            trackEvent(analytics.events.whatsappClick, { source: 'sticky_bar' })
          }
          className="flex min-h-[48px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-3 text-[12px] font-extrabold text-white shadow-lg shadow-brand/15 transition hover:bg-brand-hover active:scale-[0.99]"
        >
          <Icon name="whatsapp" size={18} className="shrink-0" />
          <span className="truncate">{ui.stickyCta}</span>
        </a>

        <a
          href={withUtm(links.twoGis)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent(analytics.events.routeClick, { source: 'sticky_bar' })}
          className="flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 text-[12px] font-extrabold text-ink transition hover:border-brand/60 active:scale-[0.98]"
        >
          <Icon name="route" size={16} className="text-brand" />
          {ui.routeCta}
        </a>
      </div>
    </nav>
  );
}
