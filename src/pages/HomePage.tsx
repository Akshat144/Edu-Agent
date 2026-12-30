import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BrandMark } from "../components/Navbar";
import {
  HeroBackgroundArcs,
  HeroIllustrationScene,
  HeroManAnimation,
  OrbitPlanets,
} from "../components/SplitPageLayout";
import type { PageId } from "../types";

interface HomePageProps {
  onNavigate: (page: PageId, initialTopic?: string) => void;
  navbar?: React.ReactNode;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function segmentProgress(p: number, start: number, end: number) {
  return clamp01((p - start) / (end - start));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

const STEPS: Array<{
  num: string;
  page: PageId;
  title: string;
  description: string;
  offset: boolean;
}> = [
  {
    num: "01",
    page: "research",
    title: "Research any topic",
    description:
      "Turn any computer science or interview subject into a structured, readable study guide in seconds.",
    offset: false,
  },
  {
    num: "02",
    page: "technical",
    title: "Solve timed coding rounds",
    description:
      "Practice fresh coding questions generated for your role with instant code review and complexity feedback.",
    offset: true,
  },
  {
    num: "03",
    page: "hr",
    title: "Practice HR conversations",
    description:
      "Run realistic multi-turn behavioral interviews tailored to your experience level and get a clear report.",
    offset: false,
  },
  {
    num: "04",
    page: "resume",
    title: "Export ATS-ready resumes",
    description:
      "Build on a classic single-page navy serif template with optional AI tailoring and crisp PDF export.",
    offset: true,
  },
];

const FEATURE_CARDS: Array<{
  id: PageId;
  tag: string;
  title: string;
  description: string;
  art: string;
  artAlt: string;
}> = [
  {
    id: "research",
    tag: "RESEARCH",
    title: "Structured study guides on any topic in seconds",
    description:
      "Get organized headers, clear explanations, and key takeaways for interviews or exams.",
    art: "/assets/card-clock.png",
    artAlt: "Clock illustration",
  },
  {
    id: "technical",
    tag: "TECHNICAL",
    title: "Timed coding rounds with instant evaluation",
    description:
      "Fresh role-specific coding problems with live timer, scoring, and complexity review.",
    art: "/assets/card-window.png",
    artAlt: "Code interface illustration",
  },
  {
    id: "hr",
    tag: "HR & RESUME",
    title: "Mock behavioral chats & ATS-ready PDF resumes",
    description:
      "Practice multi-turn HR interviews and export single-page classic serif resumes.",
    art: "/assets/card-pie.png",
    artAlt: "Analytics chart illustration",
  },
];

export function HomePage({ onNavigate, navbar }: HomePageProps) {
  const cardsSlotRef = useRef<HTMLDivElement | null>(null);
  const ctaSlotRef = useRef<HTMLDivElement | null>(null);
  const wasAwayFromHeroRef = useRef(false);
  const [cardArtProgress, setCardArtProgress] = useState(0);
  const [heroHandKey, setHeroHandKey] = useState(0);
  const [footerProgress, setFooterProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const isDesktop = window.innerWidth >= 1024;
      const awayThreshold = isDesktop ? vh * 1.05 : vh * 0.6;
      const returnThreshold = isDesktop ? vh * 0.55 : vh * 0.1;

      if (window.scrollY >= awayThreshold) {
        wasAwayFromHeroRef.current = true;
      } else if (wasAwayFromHeroRef.current && window.scrollY <= returnThreshold) {
        wasAwayFromHeroRef.current = false;
        setHeroHandKey((k) => k + 1);
      }

      const cardsEl = cardsSlotRef.current;
      if (cardsEl) {
        const top = cardsEl.getBoundingClientRect().top;
        setCardArtProgress(clamp01(-top / (vh * 0.72)));
      }

      const footerEl = ctaSlotRef.current;
      if (footerEl) {
        const top = footerEl.getBoundingClientRect().top;
        if (window.innerWidth >= 1024) {
          // On desktop, footer slot starts at y=0 as Card 3 begins lifting and finishes at -380px
          setFooterProgress(clamp01(-top / 380));
        } else {
          // On mobile/tablet, scrub as the footer enters from the bottom of the viewport
          setFooterProgress(clamp01((vh - top) / 360));
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const cardArtT = easeOutCubic(cardArtProgress);
  const footerTextT = easeOutCubic(segmentProgress(footerProgress, 0.04, 0.72));
  const leafLeftT = easeOutCubic(segmentProgress(footerProgress, 0.1, 0.78));
  const leafRightT = easeOutCubic(segmentProgress(footerProgress, 0.2, 0.85));
  const planeT = easeOutCubic(segmentProgress(footerProgress, 0.3, 0.95));
  const popT = easeOutCubic(segmentProgress(footerProgress, 0.45, 1));

  return (
    <div className="reveal-wrapper bg-cream text-ink">
      {/* Card 1 (z-index: 4): Hero — navbar lives inside so both stay locked together on scroll */}
      <div className="reveal-slot">
        <section className="reveal-card hero-gradient flex flex-col justify-between overflow-hidden rounded-b-[36px] pt-[92px] pb-8 sm:rounded-b-[64px] sm:pt-28 sm:pb-10 lg:rounded-b-[88px] lg:pt-24 lg:pb-8">
          {navbar}
          <HeroBackgroundArcs />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-6 sm:px-8 lg:grid-cols-[1.06fr_0.94fr]">
            <div className="order-2 py-2 text-center lg:order-1 lg:text-left">
              <h1 className="animate-drop delay-100 font-display text-[38px] font-normal leading-[1.08] tracking-[-0.01em] text-white sm:text-[48px] lg:text-[58px]">
                Your next big
                <br className="hidden sm:inline" /> idea starts here
              </h1>
              <p className="animate-drop delay-200 mx-auto mt-3.5 max-w-sm text-[15px] font-light leading-relaxed text-white/95 sm:mt-4 sm:max-w-md sm:text-[17px] lg:mx-0">
                The ideal workspace to research topics, crack interviews, and
                build clean ATS resumes.
              </p>
              <div className="animate-drop delay-300 mt-6">
                <a
                  href="#features"
                  className="btn-peach inline-flex items-center px-10 py-3.5 text-[15px] uppercase"
                >
                  <span>Start for free</span>
                </a>
              </div>
            </div>

            <HeroIllustrationScene
              handReplayKey={heroHandKey}
              className="order-1 flex justify-center lg:order-2 lg:justify-end [&>div]:max-w-[270px] sm:[&>div]:max-w-[330px] lg:[&>div]:max-w-[400px]"
            />
          </div>
        </section>
      </div>

      {/* Card 2 (z-index: 3): Syllabus — woman stays static at bottom while enlarged text scrolls */}
      <div className="reveal-slot">
        <section className="reveal-card-syllabus reveal-card-static flex items-start rounded-b-[28px] bg-cream px-5 py-10 sm:rounded-b-[64px] sm:px-8 lg:rounded-b-[88px] lg:py-0">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-12">
            <div className="flex justify-center rounded-3xl bg-peach/20 px-4 pt-4 pb-0 lg:block lg:rounded-none lg:bg-transparent lg:p-0">
              <div className="relative w-full max-w-[340px] sm:max-w-[430px] lg:sticky lg:top-0 lg:flex lg:h-screen lg:max-w-none lg:items-end lg:justify-start lg:pointer-events-none">
                <div className="relative w-full lg:-ml-[16%] lg:w-[128%] lg:max-w-[720px]">
                  <img
                    src="/assets/syllabus-woman-up.png"
                    alt="Learner raising hand toward tablet"
                    className="woman-frame-a block w-full select-none object-contain object-bottom lg:max-h-[92vh]"
                  />
                  <img
                    src="/assets/syllabus-woman-click.png"
                    alt=""
                    aria-hidden="true"
                    className="woman-frame-b absolute inset-0 block w-full select-none object-contain object-bottom lg:max-h-[92vh]"
                  />
                </div>
              </div>
            </div>

            <div className="relative z-10 pb-4 lg:pt-[calc(100vh+6rem)] lg:pb-24">
              <h2 className="mb-5 font-display text-[30px] font-normal leading-[1.08] tracking-[-0.01em] text-ink sm:mb-7 sm:text-[36px] lg:mb-12 lg:text-[44px]">
                How EduAgent works
              </h2>

              <div className="relative space-y-4 lg:space-y-16">
                {STEPS.map((step, i) => (
                  <div
                    key={step.num}
                    className={`relative ${
                      step.offset ? "lg:pl-12" : "lg:pr-8"
                    }`}
                  >
                    <button
                      onClick={() => onNavigate(step.page)}
                      className="flex w-full items-center gap-4 rounded-2xl border border-line/80 bg-white px-4 py-3.5 text-left shadow-[0_6px_16px_rgba(22,60,72,0.06)] lg:items-start lg:gap-4 lg:border-0 lg:bg-transparent lg:p-1.5 lg:shadow-none"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#368da1] font-condensed text-[14px] font-bold text-white lg:mt-0.5 lg:h-11 lg:w-11 lg:rounded-[48%_52%_58%_42%/52%_44%_56%_48%] lg:text-[17px]">
                        {step.num}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[16px] font-semibold leading-[1.2] text-ink sm:text-[19px] lg:text-[23px]">
                          {step.title}
                        </h3>
                        <p className="mt-1 max-w-xl text-[13px] leading-[1.5] text-secondary sm:text-[14.5px] lg:mt-2 lg:text-[16px]">
                          {step.description}
                        </p>
                      </div>

                      <ChevronRight
                        className="h-5 w-5 shrink-0 text-teal/70 lg:hidden"
                        aria-hidden="true"
                      />
                    </button>

                    {i < STEPS.length - 1 && !step.offset && (
                      <svg
                        viewBox="0 0 80 96"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-4 top-20 hidden h-24 w-16 text-[#368da1]/70 lg:block"
                      >
                        <path
                          d="M6 6 C68 12, 68 62, 42 88"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeDasharray="4 4"
                        />
                        <path
                          d="M40 80 L42 88 L50 86"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {i < STEPS.length - 1 && step.offset && (
                      <svg
                        viewBox="0 0 80 96"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-4 top-20 hidden h-24 w-16 text-[#368da1]/70 lg:block"
                      >
                        <path
                          d="M74 6 C12 12, 12 62, 38 88"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeDasharray="4 4"
                        />
                        <path
                          d="M30 86 L38 88 L40 80"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Card 3 (z-index: 2): Feature Cards — larger roomier cards on mobile; exact c27133a on laptop */}
      <div id="features" ref={cardsSlotRef} className="reveal-slot">
        <section className="reveal-card reveal-card-static band-gradient-reverse flex flex-col justify-start overflow-hidden rounded-b-[28px] px-5 py-10 sm:rounded-b-[64px] sm:px-8 lg:justify-end lg:rounded-b-[88px] lg:pt-20 lg:pb-0">
          <div className="relative mx-auto w-full max-w-6xl">
            <h2 className="mb-7 font-display text-[30px] font-normal leading-tight tracking-[-0.01em] text-white sm:mb-8 sm:text-[38px] lg:mb-12 lg:text-[44px]">
              Everything you need to prepare
            </h2>
            <div className="grid gap-4 md:grid-cols-3 md:gap-7">
              {FEATURE_CARDS.map((card) => (
                <button
                  key={card.id}
                  onClick={() => onNavigate(card.id)}
                  className="relative flex min-h-[210px] flex-col justify-between rounded-[24px] bg-[#f8f0e8] p-6 text-left shadow-[0_14px_38px_rgba(22,60,72,0.12)] sm:p-7 lg:min-h-[70vh] lg:rounded-t-[24px] lg:rounded-b-none lg:p-8"
                >
                  <div className="relative z-10 pr-24 md:pr-0">
                    <span className="font-condensed text-[13px] font-semibold uppercase tracking-[0.08em] text-secondary sm:text-[15px]">
                      {card.tag}
                    </span>
                    <h3 className="mt-1.5 text-[20px] font-semibold leading-snug text-ink sm:mt-2 sm:text-[22px] lg:mt-3 lg:text-[24px]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-secondary sm:mt-3 sm:text-[14px] lg:mt-4">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 flex items-end justify-between gap-2 lg:mt-10">
                    <span className="inline-flex items-center gap-1.5 font-condensed text-[15px] font-bold uppercase tracking-[0.08em] text-teal sm:text-[16px]">
                      Read more
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    <div
                      style={
                        { "--card-art-t": cardArtT } as React.CSSProperties
                      }
                      className="card-art-up -mr-2 -mb-2 lg:-mr-4 lg:-mb-4"
                    >
                      <img
                        src={card.art}
                        alt={card.artAlt}
                        className="pointer-events-none w-28 select-none object-contain sm:w-36 lg:w-52"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Card 4 (z-index: 1): Footer / Closing Brand Band — animations scrub reversibly with scroll */}
      <div ref={ctaSlotRef} className="reveal-slot">
        <section className="reveal-card-footer hero-gradient relative flex items-end overflow-hidden px-6 pt-8 pb-0 sm:px-10 sm:pt-10">
          {/* Subtle decorative rings on mobile/tablet background */}
          <span
            className="pointer-events-none -right-20 -top-20 h-60 w-60 rounded-full border border-white/15 lg:hidden"
            aria-hidden="true"
            style={{ position: "absolute" }}
          />
          <span
            className="pointer-events-none -bottom-16 -left-16 h-52 w-52 rounded-full border border-white/10 lg:hidden"
            aria-hidden="true"
            style={{ position: "absolute" }}
          />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
            <div
              className="flex flex-col items-start gap-4 py-8 will-change-transform sm:py-10"
              style={{
                opacity: footerTextT,
                transform: `translateY(${((1 - footerTextT) * 56).toFixed(2)}px) scale(${(
                  0.98 +
                  0.02 * footerTextT
                ).toFixed(4)})`,
              }}
            >
              <div className="flex w-full items-end justify-between gap-4 pb-3">
                <div className="space-y-2.5">
                  <h2 className="font-display text-[28px] font-normal leading-tight text-white sm:text-[34px]">
                    Ready to ace your next interview?
                  </h2>
                  <p className="max-w-md text-[14px] leading-relaxed text-white/85">
                    Research any topic, solve timed coding rounds, rehearse HR
                    chats, and export a clean ATS resume.
                  </p>
                  <div className="pt-1">
                    <button
                      onClick={() => onNavigate("technical")}
                      className="btn-peach inline-flex items-center px-8 py-2.5 text-[14px] uppercase"
                    >
                      <span>Start practicing</span>
                    </button>
                  </div>
                </div>

                {/* Compact illustrated card accent visible on tablet */}
                <div className="hidden shrink-0 flex-col items-center rounded-t-2xl border border-b-0 border-white/25 bg-teal/70 px-2.5 pt-2.5 pb-1 shadow-lg sm:flex lg:hidden">
                  <HeroManAnimation className="w-24" />
                </div>
              </div>

              <div className="h-px w-full max-w-md bg-white/20" />

              <BrandMark light size="md" />
              <div className="hidden flex-wrap items-center gap-6 lg:flex">
                {(
                  [
                    ["research", "RESEARCH"],
                    ["technical", "TECHNICAL"],
                    ["hr", "HR"],
                    ["resume", "RESUME"],
                  ] as Array<[PageId, string]>
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => onNavigate(id)}
                    className="font-condensed text-[15px] font-semibold uppercase tracking-[0.08em] text-white/90 transition-colors hover:text-peach"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/75">
                © 2026 EduAgent. All rights reserved.
              </p>
            </div>

            <div className="relative hidden min-h-[320px] items-end justify-center lg:flex">
              <img
                src="/assets/paper-plane.png"
                alt=""
                className="pointer-events-none absolute left-4 top-6 z-20 w-16 select-none will-change-transform"
                style={{
                  opacity: planeT,
                  transform: `translate(${(-(1 - planeT) * 90).toFixed(2)}px, ${(
                    (1 - planeT) *
                    55
                  ).toFixed(2)}px) rotate(${(-(1 - planeT) * 18).toFixed(
                    2
                  )}deg) scale(${(0.8 + 0.2 * planeT).toFixed(4)})`,
                }}
              />

              <span
                className="absolute left-8 top-36 z-10 h-4 w-4 rounded-full bg-peach will-change-transform"
                style={{
                  opacity: popT,
                  transform: `scale(${popT.toFixed(4)})`,
                }}
                aria-hidden="true"
              />
              <span
                className="absolute left-16 top-48 z-10 h-2.5 w-2.5 rounded-full bg-ink will-change-transform"
                style={{
                  opacity: popT,
                  transform: `scale(${popT.toFixed(4)})`,
                }}
                aria-hidden="true"
              />
              <span
                className="absolute right-10 top-8 z-10 h-4 w-4 rounded-full border-2 border-ink will-change-transform"
                style={{
                  opacity: popT,
                  transform: `scale(${popT.toFixed(4)})`,
                }}
                aria-hidden="true"
              />

              <div
                className="absolute bottom-0 left-10 z-0 h-[150px] w-[120px] rounded-tl-[100px] rounded-tr-[36px] border border-ink/50 bg-peach will-change-transform"
                style={{
                  opacity: leafLeftT,
                  transform: `translateX(${((1 - leafLeftT) * 48).toFixed(
                    2
                  )}px) translateY(${((1 - leafLeftT) * 30).toFixed(
                    2
                  )}px) scale(${(0.6 + 0.4 * leafLeftT).toFixed(4)})`,
                }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 right-8 z-0 h-[195px] w-[130px] rounded-tl-[52px] rounded-tr-[96px] border border-ink/50 bg-peach will-change-transform"
                style={{
                  opacity: leafRightT,
                  transform: `translateX(${(-(1 - leafRightT) * 48).toFixed(
                    2
                  )}px) translateY(${((1 - leafRightT) * 30).toFixed(
                    2
                  )}px) scale(${(0.6 + 0.4 * leafRightT).toFixed(4)})`,
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 flex w-[265px] flex-col justify-between rounded-t-[28px] border border-b-0 border-ink/40 bg-teal px-5 pt-6 pb-5">
                <div className="animate-man relative mx-auto mb-3 w-44">
                  <OrbitPlanets className="absolute left-[10%] top-[2%] z-20 h-9 w-9" />
                  <HeroManAnimation />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
                    EduAgent
                  </div>
                  <p className="mt-1 text-[13px] leading-snug text-white">
                    The ideal workspace to learn and prepare for{" "}
                    <strong>all interviews</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
