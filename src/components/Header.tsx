import { brand, whatsapp } from '../config/siteData';
import { Icon } from './Icon';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line/80 px-5 py-3.5">
      <a href="#top" className="group flex items-center gap-2.5" aria-label="QAMQOR — наверх">
        <Logo size={34} className="shrink-0 transition-transform group-active:scale-95" />
        <span className="flex flex-col">
          <span className="text-[16px] font-extrabold leading-none tracking-[0.17em]">
            {brand.name}
          </span>
          <span className="mt-1.5 text-[8.5px] font-semibold uppercase leading-none tracking-[0.22em] text-muted">
            {brand.tagline}
          </span>
        </span>
      </a>

      <a
        href={whatsapp.estimateUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Написать в WhatsApp"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-brand transition hover:border-brand/60 active:scale-95"
      >
        <Icon name="whatsapp" size={19} />
      </a>
    </header>
  );
}
