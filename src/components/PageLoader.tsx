import { useEffect, useState } from "react";

interface PageLoaderProps {
  onRevealStart?: () => void;
}

export function PageLoader({ onRevealStart }: PageLoaderProps) {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let fadeTimer = 0;
    let hideTimer = 0;
    let failsafeTimer = 0;

    const startFade = () => {
      if (fadeTimer) return;
      fadeTimer = window.setTimeout(() => {
        onRevealStart?.();
        setFading(true);
        hideTimer = window.setTimeout(() => setHidden(true), 420);
      }, 380);
    };

    if (document.readyState === "complete") {
      startFade();
    } else {
      window.addEventListener("load", startFade, { once: true });
      // Failsafe so slow external resources never trap the loader
      failsafeTimer = window.setTimeout(startFade, 1600);
    }

    return () => {
      window.removeEventListener("load", startFade);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      if (failsafeTimer) window.clearTimeout(failsafeTimer);
    };
  }, [onRevealStart]);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-label="Loading EduAgent"
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream transition-opacity duration-400 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full border-2 border-teal/20 border-t-teal animate-spin"
          aria-hidden="true"
        />
        <svg
          width="40"
          height="40"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="9.5" r="4.2" fill="#248296" />
          <circle cx="21.5" cy="7.8" r="3.6" fill="#248296" />
          <circle cx="8" cy="20.5" r="3.7" fill="#248296" />
          <circle cx="18" cy="18" r="4.4" fill="#248296" />
          <circle cx="28" cy="16.5" r="3.1" fill="#248296" opacity="0.92" />
          <circle cx="15.5" cy="28" r="3.4" fill="#248296" opacity="0.95" />
          <circle cx="25.5" cy="26.2" r="2.8" fill="#248296" opacity="0.86" />
        </svg>
      </div>
      <span className="mt-4 font-display text-[22px] tracking-[-0.01em] text-ink">
        EduAgent
      </span>
    </div>
  );
}
