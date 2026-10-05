// Your holographic mascot. Swap this file later if you get a custom illustration.
export default function Character() {
  return (
    <svg viewBox="0 0 360 440" width="100%" role="img" className="mt-8 block"
      aria-label="Siddhi's animated character: a friendly coder with glowing glasses and headphones, waving from a hologram platform">
      <defs>
        <filter id="g1" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#67E8F9" stopOpacity=".45" />
          <stop offset="1" stopColor="#67E8F9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#3B1A7A" />
        </linearGradient>
      </defs>

      {/* hologram platform */}
      <path d="M70 400 L120 120 L240 120 L290 400 Z" fill="url(#beam)" opacity=".5" />
      <ellipse className="pulse" cx="180" cy="404" rx="130" ry="26" fill="none" stroke="#67E8F9" strokeWidth="2" filter="url(#g1)" />
      <ellipse cx="180" cy="404" rx="96" ry="18" fill="rgba(103,232,249,.18)" stroke="#A78BFA" strokeWidth="2" />
      <g className="spin"><ellipse cx="180" cy="404" rx="150" ry="32" fill="none" stroke="#F472B6" strokeWidth="1.5" strokeDasharray="6 14" opacity=".8" /></g>

      <g className="floaty">
        {/* hoodie */}
        <path d="M92 392 C92 300 130 262 180 262 C230 262 268 300 268 392 Z" fill="url(#hood)" />
        <path d="M150 264 L180 304 L210 264" fill="none" stroke="#67E8F9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#g1)" />
        <path d="M118 330 h22 v14 h16 M244 334 h-20 v16" fill="none" stroke="#67E8F9" strokeWidth="2.5" strokeLinecap="round" opacity=".9" filter="url(#g1)" />
        <circle cx="156" cy="344" r="4" fill="#67E8F9" filter="url(#g1)" />
        <circle cx="224" cy="350" r="4" fill="#F472B6" filter="url(#g1)" />

        {/* left arm + holo tablet */}
        <path d="M108 318 C84 330 80 350 96 360" fill="none" stroke="#5B2BC0" strokeWidth="22" strokeLinecap="round" />
        <rect x="56" y="326" width="70" height="46" rx="8" fill="rgba(103,232,249,.16)" stroke="#67E8F9" strokeWidth="2" filter="url(#g1)" transform="rotate(-12 91 349)" />
        <path d="M68 340 h30 M68 350 h42 M68 360 h22" stroke="#CFFAFE" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-12 91 349)" />

        {/* right arm waving */}
        <g className="wave">
          <path d="M250 316 C278 300 290 270 284 240" fill="none" stroke="#5B2BC0" strokeWidth="22" strokeLinecap="round" />
          <circle cx="284" cy="232" r="14" fill="#F2C7A0" />
        </g>

        {/* head */}
        <rect x="166" y="238" width="28" height="30" rx="10" fill="#E2AC82" />
        <circle cx="180" cy="190" r="66" fill="#F2C7A0" />
        <path d="M114 192 C108 132 146 114 180 114 C222 114 252 138 246 192 C236 160 216 148 188 146 C166 160 136 162 114 192 Z" fill="#161A26" />
        <circle cx="180" cy="110" r="20" fill="#161A26" />

        {/* headphones */}
        <path d="M110 196 C104 130 140 100 180 100 C220 100 256 130 250 196" fill="none" stroke="#67E8F9" strokeWidth="7" strokeLinecap="round" filter="url(#g1)" />
        <rect x="98" y="180" width="22" height="40" rx="10" fill="#1E2440" stroke="#67E8F9" strokeWidth="3" filter="url(#g1)" />
        <rect x="240" y="180" width="22" height="40" rx="10" fill="#1E2440" stroke="#67E8F9" strokeWidth="3" filter="url(#g1)" />

        {/* glasses */}
        <circle cx="154" cy="194" r="23" fill="rgba(103,232,249,.28)" stroke="#E0FBFF" strokeWidth="4.5" filter="url(#g1)" />
        <circle cx="206" cy="194" r="23" fill="rgba(103,232,249,.28)" stroke="#E0FBFF" strokeWidth="4.5" filter="url(#g1)" />
        <path d="M177 192 h6" stroke="#E0FBFF" strokeWidth="4.5" strokeLinecap="round" />
        <path className="glint" d="M142 182 l10 -6 M194 182 l10 -6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

        {/* face */}
        <g className="blink">
          <circle cx="154" cy="196" r="6" fill="#0B0F1C" />
          <circle cx="206" cy="196" r="6" fill="#0B0F1C" />
        </g>
        <circle cx="136" cy="226" r="7" fill="#F28CA0" opacity=".55" />
        <circle cx="224" cy="226" r="7" fill="#F28CA0" opacity=".55" />
        <path d="M164 228 Q180 242 196 228" fill="none" stroke="#0B0F1C" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
