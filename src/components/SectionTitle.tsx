interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-4">
      {eyebrow && (
        <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[19px] font-extrabold leading-tight tracking-[-0.02em]">{title}</h2>
      {subtitle && <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
