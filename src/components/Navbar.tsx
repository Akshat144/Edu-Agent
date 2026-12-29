import { useState } from "react";
import { X } from "lucide-react";
import type { PageId } from "../types";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function BrandMark({
  light = false,
  size = "md",
}: {
  light?: boolean;
  size?: "md" | "lg";
}) {
  const fill = light ? "#ffffff" : "#248296";
  const iconSize = size === "lg" ? 42 : 30;
  const textSize = size === "lg" ? "text-[30px]" : "text-[22px]";

  return (
    <span className="flex items-center gap-3">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="10.5" cy="9.5" r="4.2" fill={fill} />
        <circle cx="21.5" cy="7.8" r="3.6" fill={fill} />
        <circle cx="8" cy="20.5" r="3.7" fill={fill} />
        <circle cx="18" cy="18" r="4.4" fill={fill} />
        <circle cx="28" cy="16.5" r="3.1" fill={fill} opacity="0.92" />
        <circle cx="15.5" cy="28" r="3.4" fill={fill} opacity="0.95" />
        <circle cx="25.5" cy="26.2" r="2.8" fill={fill} opacity="0.86" />
      </svg>
      <span
        className={`${textSize} font-display font-normal tracking-[-0.01em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        EduAgent
      </span>
    </span>
  );
}

const NAV_LINKS: Array<{ id: PageId; label: string }> = [
  { id: "research", label: "RESEARCH" },
  { id: "technical", label: "TECHNICAL" },
  { id: "hr", label: "HR" },
  { id: "resume", label: "RESUME" },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [signInOpen, setSignInOpen] = useState(false);

  return (
    <>
      <header className="no-print absolute top-0 left-0 right-0 z-40 w-full bg-transparent">
        <div className="animate-drop mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => onNavigate("home")}
            className="text-left focus:outline-none"
          >
            <BrandMark light size="lg" />
          </button>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
            {NAV_LINKS.map(({ id, label }) => {
              const active = activePage === id;
              return (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className={`border-b-2 pb-1 font-condensed text-[17px] font-semibold tracking-[0.07em] transition-colors ${
                    active
                      ? "border-white text-white"
                      : "border-transparent text-white/90 hover:border-peach/70 hover:text-peach"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setSignInOpen(true)}
            className="btn-signin bg-white px-10 py-3.5 text-[16px] uppercase text-ink shadow-sm"
          >
            Sign in
          </button>
        </div>

        {/* Mobile nav */}
        <div className="flex items-center gap-2 overflow-x-auto px-5 pb-3 md:hidden">
          {NAV_LINKS.map(({ id, label }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`shrink-0 rounded-full px-3.5 py-1 font-condensed text-xs font-bold tracking-[0.08em] ${
                  active
                    ? "bg-white text-ink"
                    : "border border-white/30 text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Lightweight Sign In modal */}
      {signInOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
          onClick={() => setSignInOpen(false)}
        >
          <div
            className="panel w-full max-w-sm p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">Sign in</h2>
              <button
                onClick={() => setSignInOpen(false)}
                className="rounded-full p-1 text-muted hover:bg-cream hover:text-ink"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-secondary">
              Accounts are coming soon. All EduAgent tools are open and free to
              use right now without signing in.
            </p>
            <button
              onClick={() => {
                setSignInOpen(false);
                onNavigate("technical");
              }}
              className="btn-teal w-full py-3 text-sm uppercase"
            >
              Continue as guest
            </button>
          </div>
        </div>
      )}
    </>
  );
}
