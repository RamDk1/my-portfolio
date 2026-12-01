import { motion } from "framer-motion";

const light = { fill: "var(--lightest-slate)" };
const dark = { fill: "var(--light-navy)" };
const accent = { fill: "var(--accent)" };

export default function Astronaut() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -14, 0], rotate: [-3, 3, -3] }}
      transition={{
        opacity: { delay: 0.5, duration: 0.8 },
        scale: { delay: 0.5, duration: 0.8 },
        y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
      }}
      className="w-40 md:w-56 lg:w-64 shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 240" className="w-full h-auto">
        {/* Stars */}
        <circle cx="18" cy="30" r="2" style={light} opacity="0.6" />
        <circle cx="185" cy="50" r="1.5" style={light} opacity="0.5" />
        <circle cx="175" cy="200" r="2" style={accent} opacity="0.7" />
        <circle cx="25" cy="190" r="1.5" style={light} opacity="0.5" />

        {/* Backpack */}
        <rect x="52" y="96" width="96" height="82" rx="16" style={{ fill: "#2b2823" }} />

        {/* Arms */}
        <rect x="36" y="104" width="28" height="58" rx="14" style={light} transform="rotate(18 50 133)" />
        <rect x="136" y="104" width="28" height="58" rx="14" style={light} transform="rotate(-18 150 133)" />
        <circle cx="40" cy="160" r="11" style={accent} />
        <circle cx="160" cy="160" r="11" style={accent} />

        {/* Legs */}
        <rect x="70" y="166" width="26" height="48" rx="13" style={light} />
        <rect x="104" y="166" width="26" height="48" rx="13" style={light} />
        <rect x="68" y="204" width="30" height="16" rx="8" style={accent} />
        <rect x="102" y="204" width="30" height="16" rx="8" style={accent} />

        {/* Body */}
        <rect x="60" y="98" width="80" height="84" rx="28" style={light} />
        <rect x="80" y="120" width="40" height="24" rx="5" style={dark} />
        <circle cx="90" cy="132" r="4" style={accent} />
        <circle cx="102" cy="132" r="3" style={light} opacity="0.7" />
        <rect x="108" y="129" width="8" height="6" rx="2" style={light} opacity="0.5" />

        {/* Helmet */}
        <circle cx="100" cy="66" r="46" style={light} />
        <rect x="66" y="44" width="68" height="46" rx="22" style={dark} />
        <path d="M78 56 Q86 50 96 52" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />
        <circle cx="120" cy="76" r="3" style={light} opacity="0.4" />

        {/* Antenna */}
        <line x1="128" y1="28" x2="138" y2="10" stroke="var(--lightest-slate)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="139" cy="8" r="5" style={accent} />
      </svg>
    </motion.div>
  );
}