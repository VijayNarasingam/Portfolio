import { cn } from "@/lib/utils";

/**
 * A lightweight, original vector fallback for the interactive 3D scene.
 * It is used while the 3D bundle loads, on devices without WebGL, and when
 * reduced motion is requested.
 */
export function StaticAvatar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 640"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label="Illustration of Vijay Narasingam working at a laptop with floating technology icons"
    >
      <defs>
        <radialGradient id="sa-halo" cx="0" cy="0" r="1" gradientTransform="translate(355 285) rotate(90) scale(300)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7c3aed" stopOpacity="0.38" />
          <stop offset="0.55" stopColor="#4f46e5" stopOpacity="0.14" />
          <stop offset="1" stopColor="#05060f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sa-ring" x1="130" y1="120" x2="520" y2="520" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="sa-hoodie" x1="260" y1="330" x2="390" y2="490" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1c2444" />
          <stop offset="1" stopColor="#0b1023" />
        </linearGradient>
        <linearGradient id="sa-skin" x1="280" y1="220" x2="370" y2="330" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e0a47b" />
          <stop offset="1" stopColor="#b87552" />
        </linearGradient>
        <linearGradient id="sa-hair" x1="270" y1="180" x2="380" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#33231e" />
          <stop offset="1" stopColor="#120d0c" />
        </linearGradient>
        <linearGradient id="sa-desk" x1="160" y1="470" x2="520" y2="520" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1a2340" />
          <stop offset="1" stopColor="#070a16" />
        </linearGradient>
        <linearGradient id="sa-screen" x1="285" y1="370" x2="390" y2="460" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="sa-tile" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#1b2344" stopOpacity="0.98" />
          <stop offset="1" stopColor="#0a0e22" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="sa-vn" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a78bfa" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <filter id="sa-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="sa-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <ellipse cx="345" cy="295" rx="295" ry="305" fill="url(#sa-halo)" />
      <ellipse cx="345" cy="295" rx="232" ry="248" fill="none" stroke="url(#sa-ring)" strokeWidth="1.6" opacity="0.65" />
      <ellipse cx="345" cy="295" rx="266" ry="281" fill="none" stroke="url(#sa-ring)" strokeWidth="1" opacity="0.2" />
      <path d="M92 236c22-16 44-17 64-4M486 126c18-8 38-6 54 5M455 430c15-6 30-4 42 4M160 438c-10-4-22-2-31 5" stroke="#8b5cf6" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
      {[
        [115, 160, 2.2],
        [520, 225, 1.6],
        [475, 475, 2],
        [180, 355, 1.5],
        [575, 360, 1.3],
        [75, 420, 1.2],
      ].map(([cx, cy, r], index) => (
        <circle key={index} cx={cx} cy={cy} r={r} fill="#a5b4fc" opacity={0.55} />
      ))}

      <g opacity="0.72">
        <rect x="44" y="172" width="100" height="100" rx="22" fill="url(#sa-tile)" stroke="#8b5cf6" strokeOpacity="0.4" />
        <g stroke="#61dafb" strokeWidth="2" fill="none" transform="translate(94 222)">
          <ellipse rx="27" ry="10" />
          <ellipse rx="27" ry="10" transform="rotate(60)" />
          <ellipse rx="27" ry="10" transform="rotate(120)" />
          <circle r="4" fill="#61dafb" stroke="none" />
        </g>
        <text x="94" y="258" textAnchor="middle" fill="#dbeafe" fontSize="9" fontFamily="monospace" opacity="0.65">REACT</text>
      </g>

      <g opacity="0.68">
        <rect x="476" y="152" width="96" height="96" rx="22" fill="url(#sa-tile)" stroke="#38bdf8" strokeOpacity="0.38" />
        <circle cx="524" cy="196" r="24" fill="none" stroke="#e2e8f0" strokeWidth="1.6" />
        <path d="M514 206V186l20 20v-20" fill="none" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="524" y="232" textAnchor="middle" fill="#dbeafe" fontSize="9" fontFamily="monospace" opacity="0.65">NEXT.JS</text>
      </g>

      <g opacity="0.68">
        <rect x="72" y="356" width="92" height="92" rx="21" fill="url(#sa-tile)" stroke="#22c55e" strokeOpacity="0.38" />
        <path d="M118 376l22 13v26l-22 13-22-13v-26l22-13z" fill="none" stroke="#86efac" strokeWidth="1.8" />
        <text x="118" y="418" textAnchor="middle" fill="#bbf7d0" fontSize="12" fontFamily="monospace" fontWeight="700">JS</text>
        <text x="118" y="438" textAnchor="middle" fill="#dbeafe" fontSize="8" fontFamily="monospace" opacity="0.65">NODE</text>
      </g>

      <g opacity="0.66">
        <rect x="492" y="344" width="92" height="92" rx="21" fill="url(#sa-tile)" stroke="#60a5fa" strokeOpacity="0.4" />
        <ellipse cx="538" cy="379" rx="22" ry="8" fill="none" stroke="#93c5fd" strokeWidth="1.6" />
        <path d="M516 379v20c0 4.4 9.8 8 22 8s22-3.6 22-8v-20M516 389c0 4.4 9.8 8 22 8s22-3.6 22-8" fill="none" stroke="#93c5fd" strokeWidth="1.6" />
        <text x="538" y="424" textAnchor="middle" fill="#dbeafe" fontSize="8" fontFamily="monospace" opacity="0.65">POSTGRES</text>
      </g>

      <rect x="229" y="246" width="212" height="254" rx="48" fill="#080c1a" stroke="#1d2746" strokeWidth="1.5" />
      <rect x="246" y="286" width="178" height="196" rx="38" fill="#0b1124" />
      <ellipse cx="335" cy="502" rx="160" ry="18" fill="#000000" opacity="0.32" filter="url(#sa-soft)" />

      <path d="M245 489c-4-80 9-141 74-157 67 15 82 78 76 157H245z" fill="url(#sa-hoodie)" stroke="#2a3562" strokeWidth="1.4" />
      <path d="M286 344c12 20 26 30 49 30s38-10 50-30" fill="none" stroke="#2b3766" strokeWidth="5" strokeLinecap="round" />
      <path d="M284 345c-8-15-4-28 11-34 17-8 64-8 82 0 15 6 19 19 11 34-26 17-77 17-104 0z" fill="#131a32" />

      <path d="M266 478c-9-41-9-76 10-105 18-27 40-39 59-39s42 12 60 39c19 29 19 64 10 105" fill="none" stroke="#2c3868" strokeWidth="1.2" opacity="0.55" />
      <rect x="303" y="389" width="64" height="45" rx="12" fill="url(#sa-vn)" opacity="0.95" />
      <text x="335" y="418" textAnchor="middle" fill="#ffffff" fontSize="18" fontFamily="monospace" fontWeight="700">VN</text>

      <ellipse cx="335" cy="267" rx="63" ry="73" fill="url(#sa-skin)" />
      <ellipse cx="274" cy="273" rx="9" ry="15" fill="#c98761" />
      <ellipse cx="396" cy="273" rx="9" ry="15" fill="#c98761" />
      <path d="M276 249c-7-33 11-67 58-67 48 0 69 35 60 71-9-12-24-20-59-20-31 0-49 7-59 16z" fill="url(#sa-hair)" />
      <g fill="url(#sa-hair)">
        <circle cx="281" cy="232" r="19" />
        <circle cx="300" cy="207" r="22" />
        <circle cx="329" cy="194" r="23" />
        <circle cx="359" cy="199" r="21" />
        <circle cx="383" cy="219" r="19" />
        <circle cx="395" cy="245" r="16" />
        <circle cx="272" cy="253" r="14" />
        <circle cx="288" cy="218" r="12" />
        <circle cx="315" cy="202" r="13" />
        <circle cx="345" cy="194" r="14" />
        <circle cx="374" cy="209" r="13" />
        <circle cx="390" cy="232" r="12" />
      </g>
      <path d="M302 222c9-7 21-9 33-5M344 217c10-4 22-2 30 5" stroke="#241612" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M286 265c8-5 18-5 26 0M358 265c8-5 18-5 26 0" stroke="#3b241b" strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="305" cy="276" rx="8.5" ry="8" fill="#f8fafc" />
      <ellipse cx="365" cy="276" rx="8.5" ry="8" fill="#f8fafc" />
      <circle cx="306" cy="277" r="3.6" fill="#2b1a12" />
      <circle cx="364" cy="277" r="3.6" fill="#2b1a12" />
      <circle cx="304.5" cy="275.5" r="1.2" fill="#ffffff" />
      <circle cx="362.5" cy="275.5" r="1.2" fill="#ffffff" />
      <path d="M335 281c0 8-3 14-8 17 5 3 11 3 16 0" fill="none" stroke="#a86545" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M312 313c13 9 33 9 46 0-6 15-17 22-23 22s-17-7-23-22z" fill="#2a1914" />
      <path d="M318 318c9 5 25 5 34 0" fill="none" stroke="#7f1d1d" strokeWidth="2.4" strokeLinecap="round" />

      <g fill="none" stroke="#0b0e1a" strokeWidth="3.2">
        <rect x="283" y="264" width="43" height="25" rx="7" fill="#93c5fd" fillOpacity="0.09" />
        <rect x="344" y="264" width="43" height="25" rx="7" fill="#93c5fd" fillOpacity="0.09" />
        <path d="M326 276h18" />
        <path d="M283 273h-10c-5 0-8 4-8 8" />
        <path d="M387 273h10c5 0 8 4 8 8" />
      </g>
      <path d="M288 264c10-6 24-6 33 0M349 264c10-6 24-6 33 0" stroke="#1b1410" strokeWidth="2" opacity="0.5" />

      <path d="M255 354c-17 10-29 28-35 53-6 24-5 45 1 62" fill="none" stroke="#151d38" strokeWidth="30" strokeLinecap="round" />
      <path d="M415 354c17 10 29 28 35 53 6 24 5 45-1 62" fill="none" stroke="#151d38" strokeWidth="30" strokeLinecap="round" />
      <path d="M221 468c-5-13 2-25 14-28 12-3 24 4 27 16" fill="none" stroke="#c98761" strokeWidth="17" strokeLinecap="round" />
      <path d="M449 468c5-13-2-25-14-28-12-3-24 4-27 16" fill="none" stroke="#c98761" strokeWidth="17" strokeLinecap="round" />

      <path d="M274 472h128l-7 24H281l-7-24z" fill="#0c1120" stroke="#2a3562" strokeWidth="1.3" />
      <path d="M286 431h104l10 42H276l10-42z" fill="#10162a" stroke="#33406e" strokeWidth="1.4" />
      <path d="M292 438h92l7 29H285l7-29z" fill="#07101f" />
      <g opacity="0.8">
        <path d="M301 448h20M301 454h32M301 460h26M342 448h26M342 454h18" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M351 460h18" stroke="#a78bfa" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <path d="M292 482h93" stroke="#38bdf8" strokeWidth="1" opacity="0.5" />
      <circle cx="341" cy="492" r="3" fill="#8b5cf6" filter="url(#sa-glow)" />

      <rect x="122" y="494" width="418" height="24" rx="12" fill="url(#sa-desk)" stroke="#28345d" strokeWidth="1.4" />
      <path d="M139 518v63M523 518v63" stroke="#1b2546" strokeWidth="12" strokeLinecap="round" />
      <path d="M155 497h350" stroke="#38bdf8" strokeWidth="1.2" opacity="0.3" />

      <g>
        <path d="M470 477c-5-25 3-45 21-60 3 22 0 42-9 60" fill="#1f6f46" />
        <path d="M480 478c12-20 28-30 47-30-6 19-20 32-38 38" fill="#2f9e63" />
        <path d="M480 478c-17-11-30-12-45-4 9 14 24 19 40 17" fill="#268a57" />
        <path d="M466 478h37l-5 45h-27l-5-45z" fill="#111a32" stroke="#33406e" strokeWidth="1.2" />
        <path d="M470 478h29" stroke="#38bdf8" strokeWidth="1" opacity="0.4" />
      </g>

      <g>
        <rect x="190" y="455" width="34" height="38" rx="8" fill="#10172c" stroke="#33406e" strokeWidth="1.2" />
        <path d="M224 464c9 0 9 16 0 16" fill="none" stroke="#33406e" strokeWidth="3" />
        <path d="M201 448c-3-7 3-10 0-17M211 448c-3-7 3-10 0-17" stroke="#93c5fd" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </g>

      <g transform="translate(300 542)">
        <rect x="0" y="0" width="70" height="26" rx="13" fill="#0a0e1e" stroke="#2a3562" />
        <circle cx="17" cy="13" r="4" fill="#34d399" />
        <text x="29" y="17" fill="#cbd5e1" fontSize="8" fontFamily="monospace" letterSpacing="1">AVAILABLE</text>
      </g>
    </svg>
  );
}
