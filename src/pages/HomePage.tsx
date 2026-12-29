import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "../components/Navbar";
import type { PageId } from "../types";

interface HomePageProps {
  onNavigate: (page: PageId, initialTopic?: string) => void;
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
}> = [
  {
    num: "01",
    page: "research",
    title: "Research any topic",
    description:
      "Turn any computer science or interview subject into a structured, readable study guide in seconds.",
  },
  {
    num: "02",
    page: "technical",
    title: "Solve timed coding rounds",
    description:
      "Practice fresh coding questions generated for your role with instant code review and complexity feedback.",
  },
  {
    num: "03",
    page: "hr",
    title: "Practice HR conversations",
    description:
      "Run realistic multi-turn behavioral interviews tailored to your experience level and get a clear report.",
  },
  {
    num: "04",
    page: "resume",
    title: "Export ATS-ready resumes",
    description:
      "Build on a classic single-page navy serif template with optional AI tailoring and crisp PDF export.",
  },
];

const FEATURE_CARDS: Array<{
  id: PageId;
  tag: string;
  title: string;
  art: string;
  artAlt: string;
}> = [
  {
    id: "research",
    tag: "RESEARCH",
    title: "Structured study guides on any topic in seconds",
    art: "/assets/card-clock.png",
    artAlt: "Clock illustration",
  },
  {
    id: "technical",
    tag: "TECHNICAL",
    title: "Timed coding rounds with instant evaluation",
    art: "/assets/card-window.png",
    artAlt: "Code interface illustration",
  },
  {
    id: "hr",
    tag: "HR & RESUME",
    title: "Mock behavioral chats & ATS-ready PDF resumes",
    art: "/assets/card-pie.png",
    artAlt: "Analytics chart illustration",
  },
];

const MOSAIC_CIRCLES = [
  { left: "4%", top: "14%", size: 42, opacity: 0.16 },
  { left: "14%", top: "68%", size: 68, opacity: 0.12 },
  { left: "28%", top: "10%", size: 28, opacity: 0.2 },
  { left: "44%", top: "78%", size: 52, opacity: 0.14 },
  { left: "62%", top: "16%", size: 36, opacity: 0.16 },
  { left: "78%", top: "64%", size: 84, opacity: 0.11 },
  { left: "90%", top: "18%", size: 46, opacity: 0.18 },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [quickTopic, setQuickTopic] = useState("");
  const stats = useReveal<HTMLElement>();
  const syllabus = useReveal<HTMLElement>();
  const cards = useReveal<HTMLElement>();
  const cta = useReveal<HTMLElement>();

  function handleQuickStart(e: React.FormEvent) {
    e.preventDefault();
    onNavigate("research", quickTopic.trim());
  }

  return (
    <div className="bg-cream text-ink">
      {/* 1. Hero Section (transparent Navbar floats directly inside) */}
      <section className="hero-gradient relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24">
        {/* Subtle cream mosaic circles */}
        {MOSAIC_CIRCLES.slice(0, 4).map((c, i) => (
          <span
            key={i}
            className="mosaic-circle bg-cream"
            style={{
              left: c.left,
              top: c.top,
              width: c.size,
              height: c.size,
              opacity: c.opacity,
            }}
          />
        ))}

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h1 className="animate-drop delay-100 text-[44px] font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-[58px] lg:text-[66px]">
              Your next big idea starts here
            </h1>
            <p className="animate-drop delay-200 mt-5 max-w-md text-[17px] leading-relaxed text-white/95 sm:text-[19px]">
              The ideal workspace to research topics, crack interviews, and
              build clean ATS resumes.
            </p>
            <div className="animate-drop delay-300 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#features"
                className="btn-peach inline-flex items-center px-11 py-4 text-[16px] uppercase"
              >
                <span>Start for free</span>
              </a>
              <button
                onClick={() => onNavigate("resume")}
                className="rounded-full border border-white/50 px-8 py-4 font-condensed text-[15px] font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-white/15"
              >
                Resume builder
              </button>
            </div>
          </div>

          <div className="relative flex items-end justify-center lg:justify-end">
            {/* Actual flying paper plane copied from video */}
            <img
              src="/assets/paper-plane.png"
              alt=""
              className="animate-plane pointer-events-none absolute -top-2 right-0 z-10 w-24 select-none sm:w-28"
            />
            {/* Actual hero illustration copied from video */}
            <img
              src="/assets/hero-man.png"
              alt="Student working on a laptop"
              className="animate-drop delay-200 relative z-0 w-full max-w-[460px] select-none object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. Gradient-backed Numbers Card with cream mosaic random circles */}
      <section
        ref={stats.ref}
        className="band-gradient relative overflow-hidden px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-20"
      >
        {/* Cream mosaic random circles in gradient background */}
        {MOSAIC_CIRCLES.map((c, i) => (
          <span
            key={i}
            className="mosaic-circle bg-cream"
            style={{
              left: c.left,
              top: c.top,
              width: c.size,
              height: c.size,
              opacity: c.opacity * 1.35,
            }}
          />
        ))}

        <div
          className={`reveal-up relative mx-auto max-w-6xl rounded-[44px] bg-cream px-6 py-12 shadow-[0_18px_48px_rgba(22,60,72,0.12)] sm:px-12 sm:py-16 ${
            stats.visible ? "is-visible" : ""
          }`}
        >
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
                <div className="relative inline-block text-[48px] font-bold tracking-tight text-ink sm:text-[56px]">
                  <CountNumber
                    target={item.target}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    pad={item.pad}
                    active={stats.visible}
                  />
                  <span
                    className="absolute -right-5 top-1 h-4 w-4 rounded-full border-2 border-ink/80"
                    aria-hidden="true"
                  />
                </div>
                <p className="mx-auto mt-3 max-w-[240px] text-[13px] leading-relaxed text-secondary">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Syllabus / Woman Clicking Tablet Section */}
      <section
        ref={syllabus.ref}
        className="relative overflow-hidden bg-cream pt-16 pb-20 sm:pt-20 sm:pb-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Animated woman clicking tablet (real frames copied from video!) */}
          <div
            className={`reveal-up relative flex justify-center lg:justify-start ${
              syllabus.visible ? "is-visible" : ""
            }`}
          >
            <div className="woman-bob relative w-full max-w-[460px]">
              <img
                src="/assets/syllabus-woman-1.png"
                alt="Learner tapping tablet"
                className="woman-frame-a block w-full select-none object-contain"
              />
              <img
                src="/assets/syllabus-woman-2.png"
                alt=""
                aria-hidden="true"
                className="woman-frame-b absolute inset-0 block w-full select-none object-contain"
              />
            </div>
          </div>

          <div className={`reveal-down ${syllabus.visible ? "is-visible" : ""}`}>
            <h2 className="mb-8 text-[36px] font-medium tracking-[-0.02em] text-ink sm:text-[46px]">
              How EduAgent works
            </h2>

            <div className="space-y-6">
              {STEPS.map((step, i) => (
                <button
                  key={step.num}
                  onClick={() => onNavigate(step.page)}
                  style={{ transitionDelay: `${i * 80}ms` }}
                  className="group flex w-full items-start gap-4 rounded-2xl p-3 text-left transition-colors hover:bg-white/75"
                >
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal font-condensed text-base font-bold text-white">
                    {step.num}
                    <span className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 rounded-full border border-ink/70" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[19px] font-semibold text-ink transition-colors group-hover:text-teal">
                        {step.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-teal" />
                    </div>
                    <p className="mt-1 text-[14px] leading-relaxed text-secondary">
                      {step.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Feature Cards Section (Teal → Peach rounded wave band matching video!) */}
      <section
        id="features"
        ref={cards.ref}
        className="band-gradient-reverse relative overflow-hidden rounded-b-[48px] px-5 py-20 sm:px-8 sm:py-24"
      >
        {/* Subtle cream mosaic circles */}
        {MOSAIC_CIRCLES.map((c, i) => (
          <span
            key={i}
            className="mosaic-circle bg-cream"
            style={{
              left: c.left,
              top: c.top,
              width: c.size,
              height: c.size,
              opacity: c.opacity * 1.15,
            }}
          />
        ))}

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-7 md:grid-cols-3">
            {FEATURE_CARDS.map((card, i) => (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                style={{ transitionDelay: `${i * 110}ms` }}
                className={`reveal-up group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#f8f0e8] p-7 text-left shadow-[0_14px_38px_rgba(22,60,72,0.12)] transition-transform hover:-translate-y-1.5 ${
                  cards.visible ? "is-visible" : ""
                }`}
              >
                <div className="relative z-10">
                  <span className="font-condensed text-[15px] font-semibold uppercase tracking-[0.08em] text-secondary">
                    {card.tag}
                  </span>
                  <h3 className="mt-2.5 text-[22px] font-semibold leading-snug text-ink">
                    {card.title}
                  </h3>
                </div>

                <div className="relative z-10 mt-10 flex items-end justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-condensed text-[16px] font-bold uppercase tracking-[0.08em] text-teal">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <img
                    src={card.art}
                    alt={card.artAlt}
                    className="pointer-events-none -mr-4 -mb-4 w-32 select-none object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Direct quick-open strip for Resume Builder */}
          <div className="mt-7 flex justify-center">
            <button
              onClick={() => onNavigate("resume")}
              className="btn-peach inline-flex items-center gap-2 px-9 py-3.5 text-[15px] uppercase"
            >
              <span>Open Resume Builder</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Band */}
      <section
        ref={cta.ref}
        className="hero-gradient relative mx-0 mt-12 overflow-hidden rounded-[44px] px-5 pt-16 pb-16 sm:mx-6 sm:px-12 sm:pt-20 sm:pb-20"
      >
        <div
          className={`reveal-up mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] ${
            cta.visible ? "is-visible" : ""
          }`}
        >
          <div>
            <h2 className="text-[36px] font-medium tracking-[-0.02em] text-white sm:text-[46px]">
              Still have a topic to study?
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/90">
              Type any subject below and jump straight into the Research Agent
              for a structured study guide.
            </p>
            <form
              onSubmit={handleQuickStart}
              className="mt-8 flex flex-col gap-3 sm:max-w-lg sm:flex-row"
            >
              <input
                type="text"
                value={quickTopic}
                onChange={(e) => setQuickTopic(e.target.value)}
                placeholder="Your topic"
                className="flex-1 rounded-full border border-white/60 bg-white/10 px-6 py-4 text-sm text-white placeholder:text-white/80 focus:border-white focus:bg-white/20 focus:outline-none"
              />
              <button
                type="submit"
                className="btn-peach px-10 py-4 text-[15px] uppercase whitespace-nowrap"
              >
                <span>Open guide</span>
              </button>
            </form>
          </div>

          <div className="relative hidden justify-end lg:flex">
            <img
              src="/assets/paper-plane.png"
              alt=""
              className="animate-plane pointer-events-none absolute -left-4 top-6 w-20 select-none"
            />
            <div className="w-[290px] rounded-[28px] bg-teal p-5 shadow-[0_24px_56px_rgba(16,52,64,0.22)]">
              <img
                src="/assets/hero-man.png"
                alt=""
                className="mx-auto mb-3 w-44 select-none object-contain"
              />
              <div className="text-sm font-medium leading-snug text-white">
                The ideal workspace to prepare for technical & HR interviews.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Warm Cream Footer */}
      <footer className="bg-cream py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <BrandMark size="md" />
            <span className="text-[11px] uppercase tracking-[0.06em] text-muted">
              © {new Date().getFullYear()} EduAgent. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-7">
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
                className="font-condensed text-[15px] font-semibold uppercase tracking-[0.08em] text-secondary transition-colors hover:text-teal"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
