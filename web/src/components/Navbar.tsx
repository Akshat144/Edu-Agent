import { BookOpen, Briefcase, Code2, FileText, GraduationCap } from "lucide-react";
import type { PageId } from "../types";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string; icon: typeof BookOpen }> = [
  { id: "home", label: "Research Agent", icon: BookOpen },
  { id: "technical", label: "Technical Interview", icon: Code2 },
  { id: "hr", label: "HR Interview", icon: Briefcase },
  { id: "resume", label: "Resume Builder", icon: FileText },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-accent/15 bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <div className="text-base font-bold tracking-tight text-[#e8f4f6]">
              EduAgent <span className="text-accent">AI</span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Cloudflare Pages Edition
            </div>
          </div>
        </button>

        <nav className="flex items-center gap-1.5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? "border border-accent/40 bg-accent/15 text-accent"
                    : "border border-transparent text-[#8eb8c0] hover:bg-surface hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
