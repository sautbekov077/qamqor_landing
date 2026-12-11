import { standards } from '../config/siteData';
import { Icon } from './Icon';
import { SectionTitle } from './SectionTitle';

export function StandardsSection() {
  return (
    <section className="px-5 pb-8">
      <SectionTitle title={standards.title} subtitle={standards.subtitle} />

      <div className="grid grid-cols-2 gap-2.5">
        {standards.items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-line bg-surface p-3.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Icon name={item.icon} size={19} />
            </span>
            <p className="mt-3 text-[12px] font-extrabold leading-tight">{item.title}</p>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
