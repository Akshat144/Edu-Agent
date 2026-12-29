interface SplitPageLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  below?: React.ReactNode;
}

export function OrbitPlanets({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none relative select-none ${className}`}
      aria-hidden="true"
    >
      <span className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16829a]" />
      <div className="orbit-ring-outer absolute inset-0 rounded-full border border-[#262b2d]">
        <span className="absolute left-1 top-1 h-2.5 w-2.5 rounded-full bg-[#262b2d]" />
        <span className="absolute bottom-1 left-2 h-3.5 w-3.5 rounded-full bg-[#f3cbb7]" />
      </div>
    </div>
  );
}

export function SplitPageLayout({
  eyebrow,
  title,
  subtitle,
  children,
  below,
}: SplitPageLayoutProps) {
  return (
    <div className="hero-gradient relative min-h-screen overflow-hidden pt-24 pb-12 sm:pt-28 lg:pb-0">
      {/* Concentric subtle white arcs in top-right background */}
      <span
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full border border-white/20"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -right-44 -top-44 h-[720px] w-[720px] rounded-full border border-white/15"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -right-64 -top-64 h-[980px] w-[980px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-6xl items-end gap-10 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr]">
        {/* Left column: Eyebrow, Heading, Subtitle, White Form Card */}
        <div className="self-center pb-8 lg:pb-16">
          <span className="font-condensed text-[13px] font-bold uppercase tracking-[0.14em] text-white/90">
            {eyebrow}
          </span>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.01em] text-white sm:text-[50px] lg:text-[56px]">
            {title}
          </h1>
          <p className="mt-3.5 max-w-md text-[15px] font-light leading-relaxed text-white/90 sm:text-[16px]">
            {subtitle}
          </p>

          <div className="mt-7 max-w-lg rounded-[28px] bg-white p-6 shadow-[0_20px_50px_rgba(22,60,72,0.14)] sm:p-7">
            {children}
          </div>
        </div>

        {/* Right column: Anchored hero man illustration with orbiting planets & paper plane */}
        <div className="relative hidden items-end justify-end lg:flex">
          <span
            className="pointer-events-none absolute left-10 top-14 h-3.5 w-3.5 rounded-full bg-peach/90"
            aria-hidden="true"
          />
          <img
            src="/assets/paper-plane.png"
            alt=""
            aria-hidden="true"
            className="animate-plane pointer-events-none absolute right-2 top-0 z-10 w-24 select-none"
          />
          <div className="animate-man relative w-full max-w-[460px] xl:max-w-[500px]">
            <OrbitPlanets className="absolute left-[13%] top-[12%] z-20 h-[66px] w-[66px]" />
            <img
              src="/assets/hero-man.png"
              alt="Student working on a laptop"
              className="relative z-0 block w-full select-none object-contain"
            />
          </div>
        </div>
      </div>

      {below && (
        <div className="relative z-10 mx-auto max-w-5xl px-5 pb-16 pt-8 sm:px-8">
          {below}
        </div>
      )}
    </div>
  );
}
