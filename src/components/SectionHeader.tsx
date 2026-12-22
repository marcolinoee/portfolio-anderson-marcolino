interface SectionHeaderProps {
  number?: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-3 mb-3.5">
        {number && (
          <span className="tabular-nums-mono text-[12px] font-medium tracking-[0.08em] text-ink bg-subtle border border-hairline px-2 py-0.5 rounded-[2px]">
            {number}
          </span>
        )}
        <span className="tabular-nums-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          {eyebrow}
        </span>
        <span className="flex-1 h-px bg-hairline" aria-hidden="true" />
      </div>
      <h2 className="font-editorial text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-ink font-medium max-w-[26ch]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15.5px] leading-[1.65] text-ink-secondary max-w-[66ch]">
          {description}
        </p>
      )}
    </div>
  );
}
