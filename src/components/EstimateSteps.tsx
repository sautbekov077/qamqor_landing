import { estimate } from '../config/siteData';
import { Icon } from './Icon';
import { SectionTitle } from './SectionTitle';

export function EstimateSteps() {
  return (
    <section className="px-5 pb-7">
      <SectionTitle
        eyebrow="Быстрый расчёт"
        title={estimate.title}
        subtitle={estimate.subtitle}
      />

      <ol className="space-y-2.5">
        {estimate.steps.map((step, index) => (
          <li
            key={step.id}
            className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-3.5"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Icon name={step.icon} size={19} />
              <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand text-[9px] font-extrabold text-white">
                {index + 1}
              </span>
            </div>
            <div className="min-w-0 pt-0.5">
              <p className="text-[12.5px] font-extrabold leading-tight">{step.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
