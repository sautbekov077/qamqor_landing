import { useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import { Clock3, MoveHorizontal } from 'lucide-react';
import { analytics, beforeAfter, ui } from '../config/siteData';
import { trackEvent } from '../utils/analytics';
import { SectionTitle } from './SectionTitle';

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/** Сравнение «До / После» с поддержкой свайпа, мыши и клавиатуры. */
export function BeforeAfterSection() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const activeCase = beforeAfter.items[caseIndex];
  const transition = dragging ? 'none' : 'left 180ms ease-out, clip-path 180ms ease-out';

  const updateFromClientX = (clientX: number) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isDragging.current) updateFromClientX(event.clientX);
  };

  const stopDragging = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowRight: 5 };
    if (event.key in steps) {
      event.preventDefault();
      setPosition((current) => clamp(current + steps[event.key]));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  };

  const selectCase = (index: number) => {
    setCaseIndex(index);
    setPosition(50);
    trackEvent(analytics.events.caseChange, { case: beforeAfter.items[index].id });
  };

  return (
    <section id="cases" className="px-5 pb-7">
      <SectionTitle
        eyebrow="Наши работы"
        title="До / После"
        subtitle={ui.dragHint}
      />

      <div className="rounded-2xl border border-line bg-surface p-2.5">
        {/* Область сравнения: touch-action: pan-y разрешает вертикальный скролл страницы */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          className="relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-xl bg-graphite-deep"
        >
          <img
            src={activeCase.before}
            alt={`${activeCase.title}: до ремонта`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            key={activeCase.id}
            src={activeCase.after}
            alt={`${activeCase.title}: после ремонта`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              clipPath: `inset(0 0 0 ${position}%)`,
              transition: dragging ? 'none' : 'clip-path 180ms ease-out',
            }}
          />

          <span className="absolute left-2.5 top-2.5 rounded-md bg-black/65 px-2 py-1 text-[10px] font-extrabold tracking-[0.12em] text-ink">
            {ui.before}
          </span>
          <span className="absolute right-2.5 top-2.5 rounded-md bg-black/65 px-2 py-1 text-[10px] font-extrabold tracking-[0.12em] text-brand">
            {ui.after}
          </span>

          {/* Разделитель */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/85"
            style={{ left: `${position}%`, transition }}
            aria-hidden="true"
          />

          {/* Ручка-слайдер: доступна с клавиатуры */}
          <div
            role="slider"
            tabIndex={0}
            aria-label={ui.compareAria}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            className="absolute top-1/2 z-20 flex h-10 w-10 touch-none items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg shadow-black/40 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
            style={{ left: `${position}%`, transform: 'translate(-50%, -50%)', transition }}
          >
            <MoveHorizontal size={18} strokeWidth={2.2} aria-hidden="true" />
          </div>
        </div>

        <p className="mt-2 text-center text-[9.5px] text-muted">{beforeAfter.placeholderNote}</p>

        {/* Переключатель примеров */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {beforeAfter.items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectCase(index)}
              aria-pressed={index === caseIndex}
              className={`rounded-lg border px-1 py-2 text-[10px] font-bold transition ${
                index === caseIndex
                  ? 'border-brand bg-brand/10 text-brand'
                  : 'border-line text-muted hover:border-brand/50 hover:text-ink'
              }`}
            >
              <span className="mr-1 font-medium opacity-60">{item.label}</span>
              {item.shortTitle}
            </button>
          ))}
        </div>

        {/* Подпись к текущему кейсу */}
        <div className="mt-3 flex items-end justify-between gap-3 border-t border-line px-1 pt-3">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-extrabold">{activeCase.title}</p>
            <p className="mt-0.5 text-[11px] text-muted">{activeCase.car}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="flex items-center justify-end gap-1 text-[11px] text-muted">
              <Clock3 size={12} aria-hidden="true" />
              {activeCase.duration}
            </p>
            <p className="mt-1 text-[10px] font-bold text-brand">{activeCase.warranty}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
