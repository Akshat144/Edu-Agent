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

export function HeroBackgroundArcs() {
  return (
    <>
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
    </>
  );
}

export function HeroManAnimation({
  className = "",
  handExtended,
}: {
  className?: string;
  handExtended?: boolean;
}) {
  const scrollControlled = typeof handExtended === "boolean";

  return (
    <div className={`relative ${className}`}>
      <img
        src="/assets/hero-man.png"
        alt="Student working on a laptop"
        className={`${
          scrollControlled ? "" : "man-frame-a "
        }relative z-0 block w-full select-none object-contain`}
        style={scrollControlled ? { opacity: handExtended ? 1 : 0 } : undefined}
      />
      <img
        src="/assets/hero-man-folded.png"
        alt=""
        aria-hidden="true"
        className={`${
          scrollControlled ? "" : "man-frame-b "
        }absolute inset-0 z-0 block w-full select-none object-contain`}
        style={scrollControlled ? { opacity: handExtended ? 0 : 1 } : undefined}
      />
    </div>
  );
}

export function HeroIllustrationScene({
  className = "",
  handExtended,
}: {
  className?: string;
  handExtended?: boolean;
}) {
  return (
    <div className={`relative items-end justify-end ${className}`}>
      <span
        className="pointer-events-none absolute left-10 top-12 h-3.5 w-3.5 rounded-full bg-peach/90"
        aria-hidden="true"
      />
      <img
        src="/assets/paper-plane.png"
        alt=""
        aria-hidden="true"
        className="animate-plane pointer-events-none absolute right-2 top-0 z-10 w-20 select-none"
      />
      <div className="animate-man relative w-full max-w-[390px] xl:max-w-[430px]">
        <OrbitPlanets className="absolute left-[13%] top-[12%] z-20 h-[60px] w-[60px]" />
        <HeroManAnimation handExtended={handExtended} />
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
    <div
      className={`hero-gradient relative overflow-hidden pt-32 md:pt-24 lg:pt-20 ${
        below ? "min-h-screen pb-12 sm:pb-16" : "min-h-screen pb-10 lg:h-screen lg:pb-12"
      }`}
    >
      <HeroBackgroundArcs />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-6xl items-end gap-8 px-5 sm:px-8 lg:h-[calc(100vh-8rem)] lg:grid-cols-[1.04fr_0.96fr]">
        {/* Left column: Eyebrow, Heading, Subtitle, White Form Card */}
        <div className="self-start pt-2 pb-4 lg:self-center lg:pt-0 lg:pb-8">
          <span className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-white/90">
            {eyebrow}
          </span>
          <h1 className="mt-1 font-display text-[34px] font-normal leading-[1.08] tracking-[-0.01em] text-white sm:text-[42px] lg:text-[46px]">
            {title}
          </h1>
          <p className="mt-2 max-w-md text-[14px] font-light leading-relaxed text-white/90 sm:text-[15px]">
            {subtitle}
          </p>

          <div className="mt-4 max-w-lg rounded-[24px] bg-white p-5 shadow-[0_20px_50px_rgba(22,60,72,0.14)] sm:p-6">
            {children}
          </div>
        </div>

        {/* Right column: Shared hero man illustration with orbiting planets & paper plane */}
        <HeroIllustrationScene className="hidden lg:flex" />
      </div>

      {below && (
        <div className="relative z-10 mx-auto max-w-5xl px-5 pb-16 pt-8 sm:px-8">
          {below}
        </div>
      )}
    </div>
  );
}
