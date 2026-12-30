import { useEffect, useRef, useState } from "react";
import { LogOut, X } from "lucide-react";
import type { PageId } from "../types";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

interface AuthUser {
  sub: string;
  name: string;
  email: string;
  picture?: string;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential?: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: Record<string, unknown>
          ) => void;
          disableAutoSelect?: () => void;
        };
      };
    };
  }
}

const SESSION_USER_KEY = "eduagent_auth_user";

function readSessionUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    return parsed?.email ? parsed : null;
  } catch {
    return null;
  }
}

export function BrandMark({
  light = false,
  size = "md",
}: {
  light?: boolean;
  size?: "md" | "lg";
}) {
  const fill = light ? "#ffffff" : "#248296";
  const iconClass =
    size === "lg" ? "h-7 w-7 sm:h-[42px] sm:w-[42px]" : "h-6 w-6 sm:h-[30px] sm:w-[30px]";
  const textSize =
    size === "lg" ? "text-[21px] sm:text-[30px]" : "text-[19px] sm:text-[22px]";

  return (
    <span className="flex items-center gap-2 sm:gap-3">
      <svg
        className={iconClass}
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
  const [user, setUser] = useState<AuthUser | null>(() => readSessionUser());
  const [googleClientId, setGoogleClientId] = useState<string>("");
  const [configLoading, setConfigLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!signInOpen || user) return;
    let active = true;
    setAuthError("");
    setConfigLoading(true);

    fetch("/api/auth-config")
      .then((res) => res.json() as Promise<{ googleClientId?: string }>)
      .then((data) => {
        if (!active) return;
        setGoogleClientId(data.googleClientId?.trim() || "");
      })
      .catch(() => {
        if (!active) return;
        setGoogleClientId("");
      })
      .finally(() => {
        if (active) setConfigLoading(false);
      });

    return () => {
      active = false;
    };
  }, [signInOpen, user]);

  useEffect(() => {
    if (!signInOpen || user || !googleClientId) return;

    let cancelled = false;
    let attempts = 0;

    const tryInit = () => {
      if (cancelled) return;
      const container = googleBtnRef.current;
      const gsi = window.google?.accounts?.id;

      if (!container || !gsi) {
        if (attempts < 20) {
          attempts += 1;
          window.setTimeout(tryInit, 150);
        }
        return;
      }

      container.innerHTML = "";
      gsi.initialize({
        client_id: googleClientId,
        callback: async ({ credential }) => {
          if (!credential) {
            setAuthError("Google did not return a sign-in token.");
            return;
          }
          setSigningIn(true);
          setAuthError("");
          try {
            const res = await fetch("/api/auth-google", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ credential }),
            });
            const data = (await res.json()) as {
              user?: AuthUser;
              error?: string;
            };
            if (!res.ok || !data.user) {
              throw new Error(data.error || "Google sign-in failed.");
            }
            setUser(data.user);
            sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(data.user));
            setSignInOpen(false);
          } catch (err) {
            setAuthError(
              err instanceof Error ? err.message : "Google sign-in failed."
            );
          } finally {
            setSigningIn(false);
          }
        },
      });

      const btnWidth = Math.min(280, Math.max(200, window.innerWidth - 96));
      gsi.renderButton(container, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        width: btnWidth,
      });
    };

    tryInit();
    return () => {
      cancelled = true;
    };
  }, [signInOpen, user, googleClientId]);

  function handleSignOut() {
    window.google?.accounts?.id?.disableAutoSelect?.();
    sessionStorage.removeItem(SESSION_USER_KEY);
    setUser(null);
    setSignInOpen(false);
  }

  const firstName = user?.name?.split(" ")[0] || "Account";

  return (
    <>
      <header className="no-print absolute top-0 left-0 right-0 z-40 w-full bg-transparent">
        <div className="animate-drop mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-8">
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

          {user ? (
            <button
              onClick={() => setSignInOpen(true)}
              className="btn-signin inline-flex items-center gap-2 bg-white px-4 py-[6px] text-[13px] text-ink shadow-sm sm:gap-2.5 sm:px-5 sm:py-[7px] sm:text-[15px]"
            >
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="h-5 w-5 rounded-full object-cover sm:h-6 sm:w-6"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal text-xs font-bold text-white sm:h-6 sm:w-6">
                  {firstName.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="max-w-[90px] truncate sm:max-w-none">{firstName}</span>
            </button>
          ) : (
            <button
              onClick={() => setSignInOpen(true)}
              className="btn-signin bg-white px-5 py-[6px] text-[13px] uppercase text-ink shadow-sm sm:px-10 sm:py-[10px] sm:text-[16px]"
            >
              Sign in
            </button>
          )}
        </div>

        {/* Mobile nav: same underline tabs as desktop (no capsules) */}
        <div className="flex items-center justify-center gap-5 overflow-x-auto px-4 pb-2 md:hidden">
          {NAV_LINKS.map(({ id, label }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`shrink-0 border-b-2 pb-0.5 font-condensed text-[13px] font-semibold tracking-[0.07em] transition-colors ${
                  active
                    ? "border-white text-white"
                    : "border-transparent text-white/90 hover:border-peach/70 hover:text-peach"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Google Sign In / Account modal */}
      {signInOpen && (
        <div
          className="fixed inset-0 z-50 flex w-full max-w-[100vw] items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
          onClick={() => setSignInOpen(false)}
        >
          <div
            className="panel w-full max-w-sm overflow-hidden p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">
                {user ? "Your account" : "Sign in to EduAgent"}
              </h2>
              <button
                onClick={() => setSignInOpen(false)}
                className="rounded-full p-1 text-muted hover:bg-cream hover:text-ink"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-cream p-3">
                  {user.picture ? (
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="h-10 w-10 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-sm font-bold text-white">
                      {firstName.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-secondary">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="btn-outline inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm uppercase"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-secondary">
                  Sign in with your Google account, or continue directly as a
                  guest.
                </p>

                {configLoading ? (
                  <div className="rounded-xl bg-cream py-3 text-center text-xs text-secondary">
                    Loading Google Sign-In...
                  </div>
                ) : googleClientId ? (
                  <div className="flex w-full max-w-full flex-col items-center gap-2 overflow-hidden">
                    <div ref={googleBtnRef} className="min-h-[44px] max-w-full overflow-hidden" />
                    {signingIn && (
                      <p className="text-xs text-teal">Verifying account...</p>
                    )}
                  </div>
                ) : (
                  <div className="alert-info p-3 text-xs leading-relaxed">
                    Google Sign-In is ready. Add <strong>GOOGLE_CLIENT_ID</strong>{" "}
                    under Cloudflare <strong>Settings → Variables and Secrets</strong>{" "}
                    to enable the button.
                  </div>
                )}

                {authError && (
                  <div className="alert-error p-3 text-xs">{authError}</div>
                )}

                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.08em] text-muted">
                  <span className="h-px flex-1 bg-line" />
                  or
                  <span className="h-px flex-1 bg-line" />
                </div>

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
            )}
          </div>
        </div>
      )}
    </>
  );
}
