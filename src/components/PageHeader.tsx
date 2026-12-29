interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, rightSlot }: PageHeaderProps) {
  return (
    <section className="no-print relative overflow-hidden bg-transparent px-5 pt-28 pb-8 sm:px-8 sm:pt-32 sm:pb-10">
      {/* Subtle geometric accents */}
      <span
        className="pointer-events-none absolute -right-12 -top-8 h-52 w-52 rounded-full border border-white/25"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-24 bottom-4 h-4 w-4 rounded-full bg-peach/80"
        aria-hidden="true"
      />
      <img
        src="/assets/paper-plane.png"
        alt=""
        aria-hidden="true"
        className="animate-plane pointer-events-none absolute right-10 top-24 hidden w-16 select-none opacity-90 md:block"
      />

      <div className="relative mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="font-condensed text-[13px] font-bold uppercase tracking-[0.14em] text-white/90">
            {eyebrow}
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-normal tracking-[-0.01em] text-white sm:text-[44px] sm:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-[15px]">
            {subtitle}
          </p>
        </div>
        {rightSlot && <div className="relative z-10">{rightSlot}</div>}
      </div>
    </section>
  );
}
