export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      className="h-auto w-full max-w-[460px]"
      aria-hidden="true"
    >
      {/* Subtle geometric orbit lines */}
      <circle cx="290" cy="115" r="95" stroke="#182328" strokeWidth="1" strokeDasharray="4 4" opacity="0.22" />
      <circle cx="150" cy="108" r="24" stroke="#182328" strokeWidth="1.2" opacity="0.55" />
      <circle cx="164" cy="92" r="5" fill="#182328" />
      <circle cx="136" cy="122" r="4" fill="#277e8d" />
      <circle cx="165" cy="122" r="3.5" fill="#f6d6c8" stroke="#182328" strokeWidth="1" />

      {/* Paper plane */}
      <g transform="translate(362 96) rotate(-14)">
        <path
          d="M0 24L68 0L46 42L28 29L0 24Z"
          fill="#f8e6de"
          stroke="#182328"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M68 0L28 29L30 46L40 37" stroke="#182328" strokeWidth="1.2" strokeLinejoin="round" />
      </g>

      {/* Plant */}
      <g transform="translate(74 214)">
        <path d="M36 90C20 60 8 42 4 14C24 30 34 54 38 90Z" fill="#f6d6c8" stroke="#182328" strokeWidth="1.2" />
        <path d="M40 90C44 52 50 28 66 2C68 32 58 60 44 90Z" fill="#f8e8e1" stroke="#182328" strokeWidth="1.2" />
        <path d="M42 90C58 72 74 56 88 46C76 68 62 82 44 90Z" fill="#e6c4b5" stroke="#182328" strokeWidth="1.2" />
        <rect x="24" y="88" width="38" height="32" rx="4" fill="#fffaf7" stroke="#182328" strokeWidth="1.4" />
        <rect x="20" y="82" width="46" height="8" rx="3" fill="#f6d6c8" stroke="#182328" strokeWidth="1.4" />
      </g>

      {/* Desk & mug */}
      <path d="M126 244H286" stroke="#182328" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M158 244L142 332M256 244L270 332" stroke="#182328" strokeWidth="2" strokeLinecap="round" />
      <rect x="148" y="220" width="18" height="24" rx="2" fill="#f8e6de" stroke="#182328" strokeWidth="1.3" />
      <path d="M166 226H171C174 226 174 238 171 238H166" stroke="#182328" strokeWidth="1.3" />

      {/* Chair */}
      <path
        d="M270 198C270 176 286 156 320 156C352 156 368 176 368 214V250C368 264 358 274 344 274H276"
        fill="#f9ebe5"
        stroke="#182328"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M318 274V330M318 330L280 342M318 330L356 342" stroke="#182328" strokeWidth="2.2" strokeLinecap="round" />

      {/* Student figure */}
      <circle cx="304" cy="116" r="19" fill="#f6d6c8" stroke="#182328" strokeWidth="1.6" />
      <path d="M294 110C298 96 318 96 322 108C316 105 304 106 294 110Z" fill="#182328" />
      <path
        d="M274 170C274 150 288 140 308 140C328 140 342 152 342 174V228H274V170Z"
        fill="#ffffff"
        stroke="#182328"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Waving arm */}
      <path
        d="M276 164L236 164L214 140"
        stroke="#182328"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M276 164L236 164L214 140"
        stroke="#ffffff"
        strokeWidth="12.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="211" cy="136" r="7" fill="#f6d6c8" stroke="#182328" strokeWidth="1.4" />

      {/* Trousers */}
      <path
        d="M274 226H332L312 272H236L208 330H188L218 258L274 226Z"
        fill="#1e2a30"
        stroke="#182328"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Laptop */}
      <g transform="translate(202 186)">
        <rect
          x="0"
          y="0"
          width="74"
          height="50"
          rx="4"
          transform="skewX(8)"
          fill="#fdf6f2"
          stroke="#182328"
          strokeWidth="1.6"
        />
        <circle cx="40" cy="25" r="5" fill="#277e8d" opacity="0.7" />
        <path d="M-2 52H88" stroke="#182328" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Floor shadow */}
      <ellipse cx="242" cy="342" rx="170" ry="7" fill="#182328" opacity="0.1" />
    </svg>
  );
}

export function SyllabusIllustration() {
  return (
    <svg
      viewBox="0 0 380 300"
      fill="none"
      className="h-auto w-full max-w-[360px]"
      aria-hidden="true"
    >
      {/* Background teal wave accent */}
      <path
        d="M32 238C56 174 114 146 184 156C254 166 294 128 330 68"
        stroke="#277e8d"
        strokeWidth="2"
        strokeDasharray="6 6"
        opacity="0.35"
      />
      {/* Small floating card */}
      <rect x="242" y="42" width="102" height="66" rx="10" fill="#ffffff" stroke="#182328" strokeWidth="1.4" />
      <rect x="256" y="58" width="46" height="6" rx="3" fill="#277e8d" />
      <rect x="256" y="72" width="72" height="5" rx="2.5" fill="#d9cfc7" />
      <rect x="256" y="84" width="58" height="5" rx="2.5" fill="#d9cfc7" />

      {/* Person studying */}
      <circle cx="152" cy="96" r="21" fill="#f6d6c8" stroke="#182328" strokeWidth="1.6" />
      <path d="M133 92C136 74 164 72 172 88C164 84 148 84 133 92Z" fill="#182328" />
      <path
        d="M112 162C114 134 132 124 154 124C178 124 192 138 194 168V238H110L112 162Z"
        fill="#2e8393"
        stroke="#182328"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Tablet / notebook */}
      <rect x="148" y="164" width="72" height="52" rx="6" fill="#fffaf6" stroke="#182328" strokeWidth="1.6" />
      <path d="M162 180H204M162 192H196M162 204H184" stroke="#277e8d" strokeWidth="2.4" strokeLinecap="round" />

      {/* Small desk plant */}
      <g transform="translate(262 186)">
        <path d="M22 46C10 28 6 18 4 4C16 14 22 28 24 46Z" fill="#277e8d" stroke="#182328" strokeWidth="1.2" />
        <path d="M26 46C30 24 38 14 50 4C48 22 40 34 28 46Z" fill="#f6d6c8" stroke="#182328" strokeWidth="1.2" />
        <rect x="12" y="46" width="28" height="24" rx="4" fill="#ffffff" stroke="#182328" strokeWidth="1.4" />
      </g>

      <path d="M40 256H332" stroke="#182328" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CardMiniArt({ variant }: { variant: "research" | "technical" | "hr" | "resume" }) {
  if (variant === "research") {
    return (
      <svg viewBox="0 0 110 86" className="h-20 w-24 shrink-0" fill="none" aria-hidden="true">
        <circle cx="52" cy="48" r="30" fill="#f6d6c8" stroke="#182328" strokeWidth="1.4" />
        <circle cx="52" cy="48" r="18" fill="#ffffff" stroke="#182328" strokeWidth="1.3" />
        <path d="M52 34V48L62 54" stroke="#277e8d" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "technical") {
    return (
      <svg viewBox="0 0 110 86" className="h-20 w-24 shrink-0" fill="none" aria-hidden="true">
        <rect x="10" y="16" width="90" height="58" rx="8" fill="#f8ebe5" stroke="#182328" strokeWidth="1.4" />
        <rect x="22" y="28" width="26" height="6" rx="3" fill="#277e8d" />
        <rect x="22" y="42" width="58" height="5" rx="2.5" fill="#182328" opacity="0.22" />
        <rect x="22" y="54" width="44" height="5" rx="2.5" fill="#182328" opacity="0.22" />
      </svg>
    );
  }
  if (variant === "hr") {
    return (
      <svg viewBox="0 0 110 86" className="h-20 w-24 shrink-0" fill="none" aria-hidden="true">
        <rect x="12" y="14" width="62" height="36" rx="10" fill="#e5f2f4" stroke="#182328" strokeWidth="1.4" />
        <rect x="38" y="42" width="60" height="32" rx="10" fill="#f6d6c8" stroke="#182328" strokeWidth="1.4" />
        <circle cx="28" cy="32" r="3" fill="#277e8d" />
        <circle cx="42" cy="32" r="3" fill="#277e8d" />
        <circle cx="56" cy="32" r="3" fill="#277e8d" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 86" className="h-20 w-24 shrink-0" fill="none" aria-hidden="true">
      <rect x="26" y="8" width="60" height="72" rx="5" fill="#ffffff" stroke="#182328" strokeWidth="1.4" />
      <rect x="36" y="18" width="40" height="6" rx="2" fill="#1a3673" />
      <path d="M36 32H76M36 40H70M36 52H76M36 60H64" stroke="#182328" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <circle cx="24" cy="62" r="14" fill="#f6d6c8" stroke="#182328" strokeWidth="1.3" />
      <path d="M19 62L23 66L30 58" stroke="#182328" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
