import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BrandMark } from "../components/Navbar";
import {
  HeroBackgroundArcs,
  HeroIllustrationScene,
  OrbitPlanets,
} from "../components/SplitPageLayout";
import type { PageId } from "../types";

interface HomePageProps {
  onNavigate: (page: PageId, initialTopic?: string) => void;
}

function useReveal<T extends HTMLElement>(threshold = 0.08) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function CountNumber({
  target,
  prefix = ".",
  suffix = "",
  pad = 2,
  active,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  pad?: number;
  active: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const duration = 900;
    let raf = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span>
      {prefix}
      {String(val).padStart(pad, "0")}
      {suffix}
    </span>
  );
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

export function HomePage({ onNavigate }: HomePageProps) {
  const [statsVisible, setStatsVisible] = useState(false);
  const cta = useReveal<HTMLElement>(0.2);
  const cardsSlotRef = useRef<HTMLDivElement | null>(null);
  const [cardArtVisible, setCardArtVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setStatsVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = cardsSlotRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight || 1;
      if (top <= -vh * 0.25) {
        setCardArtVisible(true);
      } else if (top >= -vh * 0.05) {
        setCardArtVisible(false);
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

  return (
    <div className="reveal-wrapper bg-cream text-ink">
      {/* Card 1 (z-index: 4): Hero — pure full-screen on mobile; desktop includes clean redesigned stats bar */}
      <div className="reveal-slot">
        <section className="reveal-card hero-gradient flex flex-col justify-between overflow-hidden rounded-b-[36px] pt-[92px] pb-8 sm:rounded-b-[64px] sm:pt-28 sm:pb-10 lg:rounded-b-[88px] lg:pt-24 lg:pb-8">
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
              <div className="animate-drop delay-300 mt-6 sm:mt-7">
                <a
                  href="#features"
                  className="btn-peach inline-flex items-center px-10 py-3.5 text-[15px] uppercase"
                >
                  <span>Start for free</span>
                </a>
              </div>
            </div>

            <HeroIllustrationScene className="order-1 flex justify-center lg:order-2 lg:justify-end [&>div]:max-w-[270px] sm:[&>div]:max-w-[330px] lg:[&>div]:max-w-[400px]" />
          </div>

          {/* Redesigned clean stats card on desktop (moved to Card 2 on mobile) */}
          <div
            className={`relative z-10 mx-auto mt-4 hidden w-full max-w-6xl px-8 transition-opacity duration-300 lg:block ${
              statsVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="rounded-[36px] border border-white/60 bg-[#f8f0e8] px-10 py-7 shadow-[0_14px_40px_rgba(22,60,72,0.08)]">
              <div className="grid grid-cols-3 divide-x divide-dashed divide-line-strong">
                {[
                  {
                    target: 4,
                    prefix: "",
                    suffix: "",
                    pad: 2,
                    label: "AI Tools",
                    text: "Research, coding rounds, HR prep, and ATS resume builder.",
                  },
                  {
                    target: 5,
                    prefix: "",
                    suffix: "+",
                    pad: 2,
                    label: "Languages",
                    text: "Instant technical code review across top languages.",
                  },
                  {
                    target: 1,
                    prefix: "",
                    suffix: "",
                    pad: 2,
                    label: "ATS Format",
                    text: "Classic single-page navy serif resume PDF export.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center px-6 text-center"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-[44px] leading-none tracking-tight text-teal">
                        <CountNumber
                          target={item.target}
                          prefix={item.prefix}
                          suffix={item.suffix}
                          pad={item.pad}
                          active={statsVisible}
                        />
                      </span>
                      <span className="font-condensed text-[14px] font-bold uppercase tracking-[0.1em] text-ink">
                        {item.label}
                      </span>
                    </div>
                    <span
                      className="mt-2.5 h-0.5 w-8 rounded-full bg-peach"
                      aria-hidden="true"
                    />
                    <p className="mt-2 max-w-[220px] text-[13px] leading-snug text-secondary">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Card 2 (z-index: 3): Syllabus — mobile includes compact stats strip + framed woman + styled step cards */}
      <div className="reveal-slot">
        <section className="reveal-card reveal-card-static flex items-center rounded-b-[36px] bg-cream px-4 py-5 sm:rounded-b-[64px] sm:px-8 lg:rounded-b-[88px] lg:pt-16 lg:pb-8">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-3 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Compact redesigned stats strip on mobile (hidden on desktop) */}
            <div className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line/80 bg-white px-2 py-2.5 shadow-[0_6px_18px_rgba(22,60,72,0.05)] lg:hidden">
              {[
                { val: "04", label: "AI Tools" },
                { val: "05+", label: "Languages" },
                { val: "01", label: "ATS Format" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center px-1">
                  <span className="font-display text-[22px] leading-none text-teal">
                    {stat.val}
                  </span>
                  <span className="mt-1 font-condensed text-[11px] font-semibold uppercase tracking-[0.08em] text-secondary">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-center rounded-3xl bg-peach/20 px-4 pt-2 pb-0 lg:justify-start lg:rounded-none lg:bg-transparent lg:p-0">
              <div className="relative w-full max-w-[180px] sm:max-w-[260px] lg:max-w-[580px]">
                <img
                  src="/assets/syllabus-woman-up.png"
                  alt="Learner raising hand toward tablet"
                  className="woman-frame-a block w-full select-none object-contain"
                />
                <img
                  src="/assets/syllabus-woman-click.png"
                  alt=""
                  aria-hidden="true"
                  className="woman-frame-b absolute inset-0 block w-full select-none object-contain"
                />
              </div>
            </div>

            <div>
              <h2 className="mb-2.5 font-display text-[24px] font-normal tracking-[-0.01em] text-ink sm:mb-5 sm:text-[38px] lg:mb-6 lg:text-[44px]">
                How EduAgent works
              </h2>

              <div className="relative space-y-2 lg:space-y-4">
                {STEPS.map((step, i) => (
                  <div
                    key={step.num}
                    className={`relative ${
                      step.offset ? "lg:pl-14" : "lg:pr-10"
                    }`}
                  >
                    <button
                      onClick={() => onNavigate(step.page)}
                      className="flex w-full items-center gap-3 rounded-2xl border border-line/80 bg-white px-3 py-2 text-left shadow-[0_4px_14px_rgba(22,60,72,0.05)] lg:items-start lg:gap-4 lg:border-0 lg:bg-transparent lg:p-1.5 lg:shadow-none"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#368da1] font-condensed text-[13px] font-bold text-white lg:mt-0.5 lg:h-10 lg:w-10 lg:rounded-[48%_52%_58%_42%/52%_44%_56%_48%] lg:text-[14px]">
                        {step.num}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[14px] font-semibold leading-tight text-ink lg:text-[18px]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 max-w-md text-[11px] leading-snug text-secondary lg:mt-1 lg:line-clamp-none lg:text-[13px] lg:leading-relaxed">
                          {step.description}
                        </p>
                      </div>

                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-teal/70 lg:hidden"
                        aria-hidden="true"
                      />
                    </button>

                    {i < STEPS.length - 1 && !step.offset && (
                      <svg
                        viewBox="0 0 80 96"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2 top-6 hidden h-20 w-14 text-[#368da1]/70 lg:block"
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
                        className="pointer-events-none absolute -left-2 top-6 hidden h-20 w-14 text-[#368da1]/70 lg:block"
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

      {/* Card 3 (z-index: 2): Feature Cards — text static, bottom images animate upward later */}
      <div id="features" ref={cardsSlotRef} className="reveal-slot">
        <section className="reveal-card reveal-card-static band-gradient-reverse flex flex-col justify-center overflow-hidden rounded-b-[36px] px-4 py-4 sm:rounded-b-[64px] sm:px-8 lg:justify-end lg:rounded-b-[88px] lg:pt-20 lg:pb-0">
          <div className="relative mx-auto w-full max-w-6xl">
            <div className="grid gap-3 md:grid-cols-3 md:gap-7">
              {FEATURE_CARDS.map((card) => (
                <button
                  key={card.id}
                  onClick={() => onNavigate(card.id)}
                  className="relative flex flex-col justify-between rounded-[20px] bg-[#f8f0e8] p-4 text-left shadow-[0_14px_38px_rgba(22,60,72,0.12)] sm:rounded-[24px] sm:p-6 lg:min-h-[70vh] lg:rounded-b-none lg:p-8"
                >
                  <div className="relative z-10 pr-16 md:pr-0">
                    <span className="font-condensed text-[12px] font-semibold uppercase tracking-[0.08em] text-secondary sm:text-[15px]">
                      {card.tag}
                    </span>
                    <h3 className="mt-1 text-[16px] font-semibold leading-snug text-ink sm:mt-2 sm:text-[20px] lg:mt-3 lg:text-[24px]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-snug text-secondary sm:mt-3 sm:text-[14px] sm:leading-relaxed lg:mt-4">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-3 flex items-end justify-between gap-2 lg:mt-10">
                    <span className="inline-flex items-center gap-1.5 font-condensed text-[13px] font-bold uppercase tracking-[0.08em] text-teal sm:text-[16px]">
                      Read more
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <div
                      style={{ transitionDelay: "130ms" }}
                      className={`card-art-up -mr-2 -mb-2 lg:-mr-4 lg:-mb-4 ${
                        cardArtVisible ? "is-visible" : ""
                      }`}
                    >
                      <img
                        src={card.art}
                        alt={card.artAlt}
                        className="pointer-events-none w-16 select-none object-contain sm:w-24 lg:w-36"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Card 4 (z-index: 1): Footer / Closing Brand Band — compact 380px height */}
      <div className="reveal-slot">
        <section
          ref={cta.ref}
          className="reveal-card-footer hero-gradient relative flex items-end overflow-hidden px-5 pt-6 pb-0 sm:px-10 sm:pt-10"
        >
          {/* Subtle decorative rings on mobile so footer never feels flat */}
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
              className={`reveal-up flex flex-col items-start gap-3.5 py-6 sm:gap-4 sm:py-10 ${
                cta.visible ? "is-visible" : ""
              }`}
            >
              <div className="flex w-full items-end justify-between gap-4 pb-2">
                <div className="space-y-2">
                  <h2 className="font-display text-[24px] font-normal leading-tight text-white sm:text-[34px]">
                    Ready to ace your next interview?
                  </h2>
                  <p className="max-w-md text-[12.5px] leading-relaxed text-white/85 sm:text-[14px]">
                    Research any topic, solve timed coding rounds, rehearse HR
                    chats, and export a clean ATS resume.
                  </p>
                  <div className="pt-1">
                    <button
                      onClick={() => onNavigate("technical")}
                      className="btn-peach inline-flex items-center px-6 py-2 text-[13px] uppercase sm:px-8 sm:py-2.5 sm:text-[14px]"
                    >
                      <span>Start practicing</span>
                    </button>
                  </div>
                </div>

                {/* Compact illustrated card accent visible on mobile/tablet */}
                <div className="hidden shrink-0 flex-col items-center rounded-t-2xl border border-b-0 border-white/25 bg-teal/70 px-2.5 pt-2.5 pb-1 shadow-lg sm:flex lg:hidden">
                  <img
                    src="/assets/hero-man.png"
                    alt=""
                    aria-hidden="true"
                    className="w-24 select-none object-contain"
                  />
                </div>
              </div>

              <div className="h-px w-full max-w-md bg-white/20" />

              {/* Mobile: polished 2x2 glass tile links; Desktop: crisp inline row */}
              <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-6">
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
                    className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-center font-condensed text-[13px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-colors hover:border-peach hover:text-peach sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-[15px] sm:text-white/90 sm:backdrop-blur-none"
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex w-full flex-wrap items-center justify-between gap-2 pt-1">
                <BrandMark light size="md" />
                <p className="text-[10.5px] uppercase tracking-[0.08em] text-white/75 sm:text-[11px]">
                  © 2026 EduAgent. All rights reserved.
                </p>
              </div>
            </div>

            <div className="relative hidden min-h-[320px] items-end justify-center lg:flex">
              <img
                src="/assets/paper-plane.png"
                alt=""
                className={`cta-plane pointer-events-none absolute left-4 top-6 z-20 w-16 select-none ${
                  cta.visible ? "is-visible" : ""
                }`}
              />

              <span
                className={`cta-pop absolute left-8 top-36 z-10 h-4 w-4 rounded-full bg-peach ${
                  cta.visible ? "is-visible" : ""
                }`}
                aria-hidden="true"
              />
              <span
                className={`cta-pop absolute left-16 top-48 z-10 h-2.5 w-2.5 rounded-full bg-ink ${
                  cta.visible ? "is-visible" : ""
                }`}
                aria-hidden="true"
              />
              <span
                className={`cta-pop absolute right-10 top-8 z-10 h-4 w-4 rounded-full border-2 border-ink ${
                  cta.visible ? "is-visible" : ""
                }`}
                aria-hidden="true"
              />

              <div
                className={`cta-leaf-left absolute bottom-0 left-10 z-0 h-[150px] w-[120px] rounded-tl-[100px] rounded-tr-[36px] border border-ink/50 bg-peach ${
                  cta.visible ? "is-visible" : ""
                }`}
                aria-hidden="true"
              />
              <div
                className={`cta-leaf-right absolute bottom-0 right-8 z-0 h-[195px] w-[130px] rounded-tl-[52px] rounded-tr-[96px] border border-ink/50 bg-peach ${
                  cta.visible ? "is-visible" : ""
                }`}
                aria-hidden="true"
              />

              <div className="relative z-10 flex w-[265px] flex-col justify-between rounded-t-[28px] border border-b-0 border-ink/40 bg-teal px-5 pt-6 pb-5">
                <div className="animate-man relative mx-auto mb-3 w-44">
                  <OrbitPlanets className="absolute left-[10%] top-[2%] z-20 h-9 w-9" />
                  <img
                    src="/assets/hero-man.png"
                    alt="Student working on a laptop"
                    className="block w-full select-none object-contain"
                  />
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
