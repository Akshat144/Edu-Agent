import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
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

function useUncoverProgress<T extends HTMLElement>(
  startRatio = 0.98,
  endRatio = 0.28
) {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * startRatio;
      const end = vh * endRatio;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      const clamped = atBottom ? 1 : Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [startRatio, endRatio]);

  return { ref, progress };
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
  const stats = useReveal<HTMLDivElement>();
  const syllabus = useReveal<HTMLElement>(0.05);
  const cards = useReveal<HTMLElement>(0.1);
  const cta = useReveal<HTMLElement>(0.2);

  const syllabusUncover = useUncoverProgress<HTMLElement>(0.86, 0.08);
  const cardsUncover = useUncoverProgress<HTMLElement>(0.92, 0.28);
  const ctaUncover = useUncoverProgress<HTMLElement>(0.95, 0.46);

  const setSyllabusRef = (node: HTMLElement | null) => {
    syllabus.ref.current = node;
    syllabusUncover.ref.current = node;
  };

  const setCardsRef = (node: HTMLElement | null) => {
    cards.ref.current = node;
    cardsUncover.ref.current = node;
  };

  const setCtaRef = (node: HTMLElement | null) => {
    cta.ref.current = node;
    ctaUncover.ref.current = node;
  };

  const womanOffset = Math.round((1 - syllabusUncover.progress) * -720);
  const syllabusTextOffset = Math.round((1 - syllabusUncover.progress) * -760);
  const cardsOffset = Math.round((1 - cardsUncover.progress) * -640);
  const ctaOffset = Math.round((1 - ctaUncover.progress) * -520);

  return (
    <div className="bg-cream text-ink">
      {/* 1 + 2. Unified Hero + Numbers Section on ONE seamless gradient */}
      <section className="hero-gradient relative z-30 overflow-hidden rounded-b-[88px] pt-24 pb-12 sm:rounded-b-[116px] sm:pt-28 sm:pb-16">
        <HeroBackgroundArcs />
        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-8 px-5 sm:px-8 lg:grid-cols-[1.06fr_0.94fr]">
          <div className="self-start pt-4 pb-8 lg:pt-10 lg:pb-12">
            <h1 className="animate-drop delay-100 font-display text-[44px] font-normal leading-[1.12] tracking-[-0.01em] text-white sm:text-[54px] lg:text-[62px]">
              Your next big
              <br className="hidden sm:inline" /> idea starts here
            </h1>
            <p className="animate-drop delay-200 mt-5 max-w-md text-[16px] font-light leading-relaxed text-white/95 sm:text-[18px]">
              The ideal workspace to research topics, crack interviews, and
              build clean ATS resumes.
            </p>
            <div className="animate-drop delay-300 mt-8">
              <a
                href="#features"
                className="btn-peach inline-flex items-center px-11 py-4 text-[15px] uppercase"
              >
                <span>Start for free</span>
              </a>
            </div>
          </div>

          <HeroIllustrationScene className="flex justify-center lg:justify-end" />
        </div>

        {/* Numbers card sits below the hero illustration */}
        <div
          ref={stats.ref}
          className={`reveal-up relative z-10 mx-auto mt-14 max-w-6xl px-5 sm:mt-20 sm:px-8 ${
            stats.visible ? "is-visible" : ""
          }`}
        >
          <div className="rounded-[64px] bg-[#f8f0e8] px-6 py-12 shadow-[0_14px_40px_rgba(22,60,72,0.08)] sm:rounded-[84px] sm:px-12 sm:py-16">
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-0">
              {[
                {
                  target: 4,
                  prefix: ".",
                  suffix: "",
                  pad: 2,
                  text: "Specialized tools covering research, coding rounds, HR prep, and ATS resume building.",
                },
                {
                  target: 5,
                  prefix: ".",
                  suffix: "+",
                  pad: 2,
                  text: "Programming languages supported for instant technical code evaluation.",
                },
                {
                  target: 1,
                  prefix: ".",
                  suffix: "",
                  pad: 2,
                  text: "Classic single-page navy serif resume format ready for clean PDF export.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`px-6 text-center ${
                    idx < 2 ? "sm:border-r sm:border-dashed sm:border-line-strong" : ""
                  }`}
                >
                  <div className="relative inline-flex items-center justify-center px-3 py-2">
                    <span className="stat-blob" aria-hidden="true" />
                    <span className="relative z-10 text-[48px] font-bold tracking-tight text-ink sm:text-[56px]">
                      <CountNumber
                        target={item.target}
                        prefix={item.prefix}
                        suffix={item.suffix}
                        pad={item.pad}
                        active={stats.visible}
                      />
                    </span>
                    <span
                      className="absolute -right-2 top-1 z-10 h-4 w-4 rounded-full border-2 border-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="relative z-10 mx-auto mt-3 max-w-[240px] text-[13px] leading-relaxed text-secondary">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Syllabus / Sticky Woman Clicking Tablet + Scrolling Zig-Zag Steps */}
      <section
        ref={setSyllabusRef}
        className="relative z-20 -mt-[88px] rounded-b-[88px] bg-cream pt-[128px] pb-24 [overflow-x:clip] sm:-mt-[116px] sm:rounded-b-[116px] sm:pt-[168px] sm:pb-28"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          {/* Sticky animated woman: starts deeper behind the upper sheet and uncovers downward on scroll */}
          <div className="relative flex justify-center lg:sticky lg:top-24 lg:justify-start lg:self-start">
            <div
              style={{ transform: `translateY(${womanOffset}px)` }}
              className="relative w-full max-w-[600px] lg:max-w-[640px] will-change-transform"
            >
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

          <div
            style={{ transform: `translateY(${syllabusTextOffset}px)` }}
            className="will-change-transform"
          >
            <h2 className="mb-10 flex flex-wrap gap-x-3 font-display text-[38px] font-normal tracking-[-0.01em] text-ink sm:text-[48px]">
              {["How", "EduAgent", "works"].map((word, wi) => (
                <span
                  key={word}
                  style={{ transitionDelay: `${wi * 120}ms` }}
                  className={`word-side ${syllabus.visible ? "is-visible" : ""}`}
                >
                  {word}
                </span>
              ))}
            </h2>

            <div className="relative space-y-8">
              {STEPS.map((step, i) => (
                <div
                  key={step.num}
                  style={{ transitionDelay: `${160 + i * 110}ms` }}
                  className={`reveal-side relative ${syllabus.visible ? "is-visible" : ""} ${
                    step.offset ? "sm:pl-16" : "sm:pr-12"
                  }`}
                >
                  <button
                    onClick={() => onNavigate(step.page)}
                    className="group flex w-full items-start gap-5 rounded-2xl p-2 text-left transition-colors hover:bg-white/60"
                  >
                    {/* Organic teal blob number badge with tiny circle + dot */}
                    <span className="relative mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[48%_52%_58%_42%/52%_44%_56%_48%] bg-[#368da1] font-condensed text-[15px] font-bold text-white">
                      {step.num}
                      <span
                        className="absolute -left-2 -top-1 h-2.5 w-2.5 rounded-full border border-ink/80"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute -bottom-1 right-0 h-1.5 w-1.5 rounded-full bg-ink/85"
                        aria-hidden="true"
                      />
                    </span>

                    <div className="flex-1">
                      <h3 className="text-[19px] font-semibold text-ink transition-colors group-hover:text-teal">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-secondary">
                        {step.description}
                      </p>
                    </div>
                  </button>

                  {/* Curved dashed teal connector arrows matching screenshot */}
                  {i < STEPS.length - 1 && !step.offset && (
                    <svg
                      viewBox="0 0 80 96"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 top-8 hidden h-24 w-16 text-[#368da1]/70 sm:block"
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
                      className="pointer-events-none absolute -left-2 top-8 hidden h-24 w-16 text-[#368da1]/70 sm:block"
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

      {/* 4. Tall Feature Cards uncovering from behind the rounded Syllabus sheet */}
      <section
        id="features"
        ref={setCardsRef}
        className="band-gradient-reverse relative z-10 -mt-[88px] overflow-hidden rounded-b-[72px] px-5 pt-[128px] pb-0 sm:-mt-[116px] sm:rounded-b-[96px] sm:px-8 sm:pt-[156px]"
      >
        <div
          style={{ transform: `translateY(${cardsOffset}px)` }}
          className="relative mx-auto max-w-6xl will-change-transform"
        >
          <div className="grid gap-7 md:grid-cols-3">
            {FEATURE_CARDS.map((card, i) => (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`feature-card-fill reveal-up group relative flex min-h-[480px] flex-col justify-between rounded-t-[24px] rounded-b-none p-8 text-left shadow-[0_14px_38px_rgba(22,60,72,0.12)] ${
                  cards.visible ? "is-visible" : ""
                }`}
              >
                <div className="relative z-10">
                  <span className="font-condensed text-[15px] font-semibold uppercase tracking-[0.08em] text-secondary">
                    {card.tag}
                  </span>
                  <h3 className="mt-3 text-[24px] font-semibold leading-snug text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-[14px] leading-relaxed text-secondary">
                    {card.description}
                  </p>
                </div>

                <div className="relative z-10 mt-12 flex items-end justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-condensed text-[16px] font-bold uppercase tracking-[0.08em] text-teal">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div
                    style={{ transitionDelay: `${200 + i * 110}ms` }}
                    className={`card-art-up -mr-4 -mb-4 ${cards.visible ? "is-visible" : ""}`}
                  >
                    <img
                      src={card.art}
                      alt={card.artAlt}
                      className="pointer-events-none w-36 select-none object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing Brand Band uncovering from behind the rounded Feature Cards sheet */}
      <section
        ref={setCtaRef}
        className="hero-gradient relative z-0 -mt-[72px] overflow-hidden px-5 pt-[132px] pb-0 sm:-mt-[96px] sm:px-10 sm:pt-[172px]"
      >
        <div
          style={{ transform: `translateY(${ctaOffset}px)` }}
          className="relative mx-auto grid max-w-6xl items-end gap-10 will-change-transform lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div
            className={`reveal-up flex flex-col items-start gap-6 py-16 sm:py-20 ${
              cta.visible ? "is-visible" : ""
            }`}
          >
            <BrandMark light size="lg" />
            <div className="flex flex-wrap items-center gap-7">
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
                  className="font-condensed text-[16px] font-semibold uppercase tracking-[0.08em] text-white/90 transition-colors hover:text-peach"
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-[12px] uppercase tracking-[0.08em] text-white/80">
              © 2026 EduAgent. All rights reserved.
            </p>
          </div>

          <div className="relative hidden min-h-[360px] items-end justify-center lg:flex">
            <img
              src="/assets/paper-plane.png"
              alt=""
              className={`cta-plane pointer-events-none absolute left-2 top-8 z-20 w-20 select-none ${
                cta.visible ? "is-visible" : ""
              }`}
            />

            <span
              className={`cta-pop absolute left-6 top-44 z-10 h-5 w-5 rounded-full bg-peach ${
                cta.visible ? "is-visible" : ""
              }`}
              aria-hidden="true"
            />
            <span
              className={`cta-pop absolute left-16 top-60 z-10 h-2.5 w-2.5 rounded-full bg-ink ${
                cta.visible ? "is-visible" : ""
              }`}
              aria-hidden="true"
            />
            <span
              className={`cta-pop absolute right-8 top-10 z-10 h-5 w-5 rounded-full border-2 border-ink ${
                cta.visible ? "is-visible" : ""
              }`}
              aria-hidden="true"
            />

            <div
              className={`cta-leaf-left absolute bottom-0 left-8 z-0 h-[190px] w-[140px] rounded-tl-[120px] rounded-tr-[40px] border border-ink/50 bg-peach ${
                cta.visible ? "is-visible" : ""
              }`}
              aria-hidden="true"
            />
            <div
              className={`cta-leaf-right absolute bottom-0 right-6 z-0 h-[240px] w-[150px] rounded-tl-[60px] rounded-tr-[110px] border border-ink/50 bg-peach ${
                cta.visible ? "is-visible" : ""
              }`}
              aria-hidden="true"
            />

            <div className="relative z-10 flex h-full w-[290px] flex-col justify-between rounded-t-[32px] border border-b-0 border-ink/40 bg-teal px-6 pt-8 pb-6">
              <div className="animate-man relative mx-auto mb-5 w-52">
                <OrbitPlanets className="absolute left-[10%] top-[2%] z-20 h-10 w-10" />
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
                <p className="mt-1.5 text-[14px] leading-snug text-white">
                  The ideal workspace to learn and prepare for{" "}
                  <strong>all interviews</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
