import { brand, hero } from '../config/siteData';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section className="relative px-5 pb-7 pt-7">
      {/* Тонкая технологичная линия вместо тяжёлого градиента */}
      <span className="absolute left-0 top-0 h-px w-24 bg-brand/70" aria-hidden="true" />

      <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
        <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-muted">
          {brand.categoryLabel}
        </span>
      </div>

      <h1 className="mt-4 text-[30px] font-extrabold leading-[1.09] tracking-[-0.035em] sm:text-[33px]">
        {hero.title.lead} <span className="text-brand">{hero.title.accent}</span>{' '}
        {hero.title.tail}
      </h1>

      <p className="mt-3 text-[12.5px] leading-[1.65] text-muted">{hero.subtitle}</p>

      <div className="mt-5 grid grid-cols-3 gap-1.5">
        {hero.badges.map((badge) => (
          <div
            key={badge.id}
            className="flex min-h-[58px] flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-1.5 py-2 text-center"
          >
            <Icon name={badge.icon} size={16} className="text-brand" />
            <span className="text-[9px] font-semibold leading-[1.2] text-ink">{badge.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
