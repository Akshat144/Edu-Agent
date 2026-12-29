interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, rightSlot }: PageHeaderProps) {
  return (
    <section className="no-print inner-hero-gradient relative overflow-hidden rounded-b-[40px] px-5 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-20">
      {/* Subtle geometric accents */}
      <span
        className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full border border-white/25"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-24 bottom-6 h-5 w-5 rounded-full bg-peach/70"
        aria-hidden="true"
      />
      <img
        src="/assets/paper-plane.png"
        alt=""
        aria-hidden="true"
        className="animate-plane pointer-events-none absolute right-8 top-6 hidden w-16 select-none opacity-90 md:block"
      />

      <div className="relative mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="font-condensed text-[13px] font-bold uppercase tracking-[0.14em] text-white/90">
            {eyebrow}
          </span>
          <h1 className="mt-1.5 text-3xl font-medium tracking-[-0.02em] text-white sm:text-[42px] sm:leading-[1.12]">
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
