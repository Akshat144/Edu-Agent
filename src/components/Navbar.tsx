import type { PageId } from "../types";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function BrandMark({ light = false }: { light?: boolean }) {
  const fill = light ? "#ffffff" : "#277e8d";
  return (
    <span className="flex items-center gap-2.5">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="3.4" fill={fill} />
        <circle cx="17" cy="6.5" r="2.8" fill={fill} opacity="0.88" />
        <circle cx="6.5" cy="17.5" r="2.8" fill={fill} opacity="0.88" />
        <circle cx="14.5" cy="14.5" r="3.4" fill={fill} />
        <circle cx="22.5" cy="13.5" r="2.2" fill={fill} opacity="0.72" />
        <circle cx="13.5" cy="22.5" r="2.3" fill={fill} opacity="0.78" />
      </svg>
      <span
        className={`text-[19px] font-extrabold tracking-tight ${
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
  const isHome = activePage === "home";

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-colors ${
        isHome
          ? "border-b border-white/15 bg-[#267b89]/90 backdrop-blur-md"
          : "border-b border-line bg-cream/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          onClick={() => onNavigate("home")}
          className="text-left focus:outline-none"
        >
          <BrandMark light={isHome} />
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map(({ id, label }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`text-[11px] font-bold tracking-[0.12em] transition-opacity ${
                  isHome
                    ? active
                      ? "text-white underline underline-offset-4"
                      : "text-white/85 hover:text-white"
                    : active
                      ? "text-teal underline underline-offset-4"
                      : "text-secondary hover:text-teal"
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate("technical")}
            className={`rounded-full px-5 py-2 text-[11px] font-bold tracking-[0.1em] transition-colors ${
              isHome
                ? "bg-white text-ink hover:bg-peach"
                : "bg-teal text-white hover:bg-teal-dark"
            }`}
          >
            START
          </button>
        </div>
      </div>

      {/* Compact mobile nav */}
      <div className="flex items-center gap-1 overflow-x-auto border-t border-white/10 px-4 py-2 md:hidden">
        {NAV_LINKS.map(({ id, label }) => {
          const active = activePage === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.1em] ${
                isHome
                  ? active
                    ? "bg-white text-ink"
                    : "text-white/85"
                  : active
                    ? "bg-teal text-white"
                    : "text-secondary"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
