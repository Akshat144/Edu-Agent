import { BookOpen, Briefcase, Code2, FileText } from "lucide-react";
import type { PageId } from "../types";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string; icon: typeof BookOpen }> = [
  { id: "home", label: "Research", icon: BookOpen },
  { id: "technical", label: "Technical", icon: Code2 },
  { id: "hr", label: "HR interview", icon: Briefcase },
  { id: "resume", label: "Resume", icon: FileText },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-xs font-semibold text-bg">
            E
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-ink">
            EduAgent
          </span>
        </button>

        <nav className="flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-elevated text-ink ring-1 ring-inset ring-line-strong"
                    : "text-secondary hover:bg-surface hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
