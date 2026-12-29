import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  CardMiniArt,
  HeroIllustration,
  SyllabusIllustration,
} from "../components/Illustrations";
import { BrandMark } from "../components/Navbar";
import type { PageId } from "../types";

interface HomePageProps {
  onNavigate: (page: PageId, initialTopic?: string) => void;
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
  description: string;
  variant: "research" | "technical" | "hr" | "resume";
}> = [
  {
    id: "research",
    tag: "RESEARCH",
    title: "Structured study guides on any topic",
    description: "Deep explanations broken into clear headers and takeaways.",
    variant: "research",
  },
  {
    id: "technical",
    tag: "TECHNICAL",
    title: "Coding interviews with live evaluation",
    description: "Role-specific problems, countdown timer, and complexity review.",
    variant: "technical",
  },
  {
    id: "hr",
    tag: "HR INTERVIEW",
    title: "Realistic behavioral mock sessions",
    description: "Multi-turn interviewer chat ending with actionable feedback.",
    variant: "hr",
  },
  {
    id: "resume",
    tag: "RESUME BUILDER",
    title: "Classic single-page ATS PDF resumes",
    description: "Live A4 preview with optional AI polish for your target role.",
    variant: "resume",
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [quickTopic, setQuickTopic] = useState("");

  function handleQuickStart(e: React.FormEvent) {
    e.preventDefault();
    onNavigate("research", quickTopic.trim());
  }

  return (
    <div className="bg-cream text-ink">
      {/* 1. Hero Section (Teal → Peach gradient with curved bottom) */}
      <section className="hero-gradient relative overflow-hidden pt-10 pb-24 sm:pt-14 sm:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Your next career move starts here
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/90 sm:text-base">
              One focused platform to research concepts, practice technical and
              HR interviews, and build clean ATS resumes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#features"
                className="btn-peach inline-flex items-center px-8 py-3.5 text-xs uppercase"
              >
                Explore tools
              </a>
              <button
                onClick={() => onNavigate("technical")}
                className="rounded-full border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white/10"
              >
                Start interview
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroIllustration />
          </div>
        </div>

        {/* Soft cream wave cut */}
        <svg
          viewBox="0 0 1440 90"
          className="pointer-events-none absolute -bottom-1 left-0 w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,42 C320,104 980,0 1440,56 L1440,90 L0,90 Z"
            fill="#fdf5ef"
          />
        </svg>
      </section>

      {/* 2. Stats / Highlights Strip */}
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-0">
          {[
            {
              value: ".04",
              text: "Specialized tools covering research, coding rounds, HR prep, and resume building.",
            },
            {
              value: ".05+",
              text: "Programming languages supported for instant technical code evaluation.",
            },
            {
              value: ".01",
              text: "Clean single-page ATS navy serif resume format ready for PDF export.",
            },
          ].map((item, idx) => (
            <div
              key={item.value}
              className={`px-6 text-center ${
                idx < 2 ? "sm:border-r sm:border-dashed sm:border-line-strong" : ""
              }`}
            >
              <div className="relative inline-block text-4xl font-extrabold tracking-tight text-ink sm:text-[42px]">
                {item.value}
                <span
                  className="absolute -right-4 top-0 h-3 w-3 rounded-full border-2 border-ink/70"
                  aria-hidden="true"
                />
              </div>
              <p className="mx-auto mt-3 max-w-[230px] text-xs leading-relaxed text-secondary">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How It Works / Numbered Learning Path */}
      <section id="workflow" className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h2 className="mb-8 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              How EduAgent works
            </h2>
            <SyllabusIllustration />
          </div>

          <div className="space-y-6">
            {STEPS.map((step) => (
              <button
                key={step.num}
                onClick={() => onNavigate(step.page)}
                className="group flex w-full items-start gap-4 rounded-2xl p-3 text-left transition-colors hover:bg-white/80"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft font-mono text-xs font-bold text-teal">
                  {step.num}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[17px] font-bold text-ink group-hover:text-teal">
                      {step.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-teal" />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-secondary">
                    {step.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Feature Cards Band (Teal → Peach Gradient) */}
      <section
        id="features"
        className="band-gradient relative overflow-hidden py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                All tools in one place
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Pick a section to open
              </h2>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CARDS.map((card) => (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                className="group flex flex-col justify-between rounded-[22px] bg-[#fdfaf7] p-6 text-left shadow-[0_14px_34px_rgba(24,35,40,0.08)] transition-transform hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal">
                    {card.tag}
                  </span>
                  <h3 className="mt-2.5 text-[18px] font-bold leading-snug text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-secondary">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-teal">
                    Open
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <CardMiniArt variant={card.variant} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quick Research CTA Band */}
      <section className="hero-gradient relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Want to study a topic right now?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
              Enter any subject below and jump straight into the Research Agent
              with a structured study guide.
            </p>

            <form
              onSubmit={handleQuickStart}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:max-w-lg"
            >
              <input
                type="text"
                value={quickTopic}
                onChange={(e) => setQuickTopic(e.target.value)}
                placeholder="e.g. Dynamic programming, SQL joins"
                className="flex-1 rounded-full border border-white/50 bg-white/15 px-5 py-3.5 text-sm text-white placeholder:text-white/75 focus:border-white focus:bg-white/20 focus:outline-none"
              />
              <button
                type="submit"
                className="btn-peach px-8 py-3.5 text-xs uppercase whitespace-nowrap"
              >
                Open guide
              </button>
            </form>
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="w-[300px] rounded-[24px] bg-white/95 p-5 shadow-[0_20px_50px_rgba(24,35,40,0.16)]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal">
                  EduAgent
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-peach-strong" />
              </div>
              <div className="space-y-2.5">
                {FEATURE_CARDS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => onNavigate(c.id)}
                    className="flex w-full items-center justify-between rounded-xl border border-line bg-cream-soft px-3.5 py-2.5 text-left text-xs font-semibold text-ink transition-colors hover:border-teal hover:bg-teal-soft"
                  >
                    <span>{c.tag}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-teal" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clean Warm Cream Footer */}
      <footer className="bg-cream py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <BrandMark />
            <span className="text-[11px] text-muted">
              © {new Date().getFullYear()} EduAgent. Interview & study workspace.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {FEATURE_CARDS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary transition-colors hover:text-teal"
              >
                {item.tag}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
