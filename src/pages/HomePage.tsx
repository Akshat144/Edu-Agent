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
      {/* Card 1 (z-index: 4): Hero + Numbers — scrolls up and away to reveal Card 2 */}
      <div className="reveal-slot">
        <section className="reveal-card hero-gradient flex flex-col justify-between overflow-hidden rounded-b-[36px] pt-[84px] pb-3 sm:rounded-b-[64px] sm:pt-28 sm:pb-6 lg:rounded-b-[88px] lg:pt-24 lg:pb-8">
          <HeroBackgroundArcs />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-2 px-4 sm:gap-6 sm:px-8 lg:grid-cols-[1.06fr_0.94fr]">
            <div className="order-2 py-1 text-center lg:order-1 lg:py-2 lg:text-left">
              <h1 className="animate-drop delay-100 font-display text-[26px] font-normal leading-[1.1] tracking-[-0.01em] text-white sm:text-[46px] lg:text-[58px]">
                Your next big
                <br className="hidden sm:inline" /> idea starts here
              </h1>
              <p className="animate-drop delay-200 mx-auto mt-1.5 max-w-xs text-[12.5px] font-light leading-snug text-white/95 sm:mt-4 sm:max-w-md sm:text-[17px] sm:leading-relaxed lg:mx-0">
                The ideal workspace to research topics, crack interviews, and
                build clean ATS resumes.
              </p>
              <div className="animate-drop delay-300 mt-3 sm:mt-6">
                <a
                  href="#features"
                  className="btn-peach inline-flex items-center px-7 py-2 text-[12.5px] uppercase sm:px-10 sm:py-3.5 sm:text-[15px]"
                >
                  <span>Start for free</span>
                </a>
              </div>
            </div>

            <HeroIllustrationScene className="order-1 flex justify-center lg:order-2 lg:justify-end [&>div]:max-w-[180px] sm:[&>div]:max-w-[300px] lg:[&>div]:max-w-[400px]" />
          </div>

          {/* Numbers card sits cleanly inside Card 1 and appears right away */}
          <div
            className={`relative z-10 mx-auto mt-2 w-full max-w-6xl px-3 transition-opacity duration-300 sm:mt-4 sm:px-8 ${
              statsVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="rounded-[24px] bg-[#f8f0e8] px-2 py-3 shadow-[0_14px_40px_rgba(22,60,72,0.08)] sm:rounded-[64px] sm:px-10 sm:py-9">
              <div className="grid grid-cols-3 gap-1 sm:gap-0">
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
                    className={`px-1.5 text-center sm:px-5 ${
                      idx < 2
                        ? "border-r border-dashed border-line-strong"
                        : ""
                    }`}
                  >
                    <div className="relative inline-flex items-center justify-center px-1.5 py-0.5 sm:px-3 sm:py-1">
                      <span className="stat-blob" aria-hidden="true" />
                      <span className="relative z-10 text-[22px] font-bold tracking-tight text-ink sm:text-[48px]">
                        <CountNumber
                          target={item.target}
                          prefix={item.prefix}
                          suffix={item.suffix}
                          pad={item.pad}
                          active={statsVisible}
                        />
                      </span>
                      <span
                        className="absolute -right-1 top-0.5 z-10 h-2 w-2 rounded-full border border-ink sm:-right-2 sm:top-1 sm:h-3.5 sm:w-3.5 sm:border-2"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="relative z-10 mx-auto mt-1 max-w-[230px] text-[9px] leading-tight text-secondary sm:mt-2 sm:text-[13px] sm:leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Card 2 (z-index: 3): Syllabus — completely static, revealed fixed under Card 1 */}
      <div className="reveal-slot">
        <section className="reveal-card reveal-card-static flex items-center rounded-b-[36px] bg-cream px-4 py-6 sm:rounded-b-[64px] sm:px-8 lg:rounded-b-[88px] lg:pt-16 lg:pb-8">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[200px] sm:max-w-[360px] lg:max-w-[580px]">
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
              <h2 className="mb-3 font-display text-[24px] font-normal tracking-[-0.01em] text-ink sm:mb-6 sm:text-[38px] lg:text-[44px]">
                How EduAgent works
              </h2>

              <div className="relative space-y-2 sm:space-y-4">
                {STEPS.map((step, i) => (
                  <div
                    key={step.num}
                    className={`relative ${
                      step.offset ? "sm:pl-14" : "sm:pr-10"
                    }`}
                  >
                    <button
                      onClick={() => onNavigate(step.page)}
                      className="flex w-full items-start gap-3 rounded-2xl p-1 text-left sm:gap-4 sm:p-1.5"
                    >
                      <span className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[48%_52%_58%_42%/52%_44%_56%_48%] bg-[#368da1] font-condensed text-[12px] font-bold text-white sm:h-10 sm:w-10 sm:text-[14px]">
                        {step.num}
                        <span
                          className="absolute -left-1.5 -top-0.5 h-2 w-2 rounded-full border border-ink/80 sm:-left-2 sm:-top-1 sm:h-2.5 sm:w-2.5"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute -bottom-0.5 right-0 h-1.5 w-1.5 rounded-full bg-ink/85 sm:-bottom-1"
                          aria-hidden="true"
                        />
                      </span>

                      <div className="flex-1">
                        <h3 className="text-[14px] font-semibold leading-tight text-ink sm:text-[18px]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 max-w-md text-[11px] leading-snug text-secondary sm:mt-1 sm:text-[13px] sm:leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </button>

                    {i < STEPS.length - 1 && !step.offset && (
                      <svg
                        viewBox="0 0 80 96"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2 top-6 hidden h-20 w-14 text-[#368da1]/70 sm:block"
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
                        className="pointer-events-none absolute -left-2 top-6 hidden h-20 w-14 text-[#368da1]/70 sm:block"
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
          className="reveal-card-footer hero-gradient flex items-end overflow-hidden px-5 pt-8 pb-0 sm:px-10 sm:pt-10"
        >
          <div className="relative mx-auto grid w-full max-w-6xl items-end gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div
              className={`reveal-up flex flex-col items-start gap-4 py-8 sm:py-10 ${
                cta.visible ? "is-visible" : ""
              }`}
            >
              <div className="space-y-2.5 pb-3">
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

              <div className="h-px w-full max-w-md bg-white/20" />

              <BrandMark light size="md" />
              <div className="flex flex-wrap items-center gap-6">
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
