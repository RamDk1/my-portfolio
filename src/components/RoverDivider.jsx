import { motion, useReducedMotion } from "framer-motion";

const light = { fill: "var(--lightest-slate)" };
const dark = { fill: "var(--light-navy)" };
const accent = { fill: "var(--accent)" };

function Wheel({ cx, cy = 62 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="9" style={dark} stroke="var(--lightest-slate)" strokeWidth="3" />
      <g
        className="animate-spin"
        style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "1.2s" }}
      >
        <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="var(--lightest-slate)" strokeWidth="2" />
        <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="var(--lightest-slate)" strokeWidth="2" />
      </g>
    </g>
  );
}

function Rover() {
  return (
    <svg viewBox="0 0 160 74" className="w-full h-auto">
      {/* Mast + camera head */}
      <rect x="96" y="8" width="4" height="22" style={light} />
      <rect x="88" y="2" width="20" height="10" rx="2" style={light} />
      <circle cx="94" cy="7" r="2.2" style={dark} />
      <circle cx="102" cy="7" r="2.2" style={dark} />

      {/* Antenna */}
      <line x1="48" y1="26" x2="44" y2="12" stroke="var(--lightest-slate)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="11" r="3" style={accent} />

      {/* Body */}
      <rect x="30" y="26" width="92" height="20" rx="4" style={light} />
      <rect x="40" y="30" width="56" height="5" rx="2" style={accent} />
      <rect x="104" y="30" width="12" height="10" rx="2" style={dark} />

      {/* Robotic arm */}
      <path d="M122 38 L140 44 L146 56" stroke="var(--lightest-slate)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="146" cy="57" r="3" style={accent} />

      {/* Suspension */}
      <path
        d="M44 46 L30 60 M44 46 L62 60 M108 46 L95 60 M108 46 L125 60"
        stroke="var(--lightest-slate)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Wheels */}
      <Wheel cx={30} />
      <Wheel cx={62} />
      <Wheel cx={95} />
      <Wheel cx={125} />
    </svg>
  );
}

const rocks = [
  { left: "12%", w: 10, h: 5 },
  { left: "34%", w: 6, h: 4 },
  { left: "58%", w: 14, h: 6 },
  { left: "81%", w: 8, h: 4 },
];

export default function RoverDivider() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-32 overflow-hidden my-6" aria-hidden="true">
      {/* Ground line */}
      <div
        className="absolute bottom-6 left-0 right-0 h-px"
        style={{ background: "color-mix(in srgb, var(--accent) 50%, transparent)" }}
      />

      {/* Rocks */}
      {rocks.map((r) => (
        <div
          key={r.left}
          className="absolute rounded-full"
          style={{
            left: r.left,
            bottom: 24,
            width: r.w,
            height: r.h,
            background: "color-mix(in srgb, var(--accent) 35%, transparent)",
          }}
        />
      ))}

      {/* Rover driving across */}
      <motion.div
        className="absolute bottom-[18px] w-32 md:w-40"
        initial={{ left: reduceMotion ? "10%" : "-25%" }}
        animate={reduceMotion ? {} : { left: ["-25%", "105%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <motion.div
          animate={reduceMotion ? {} : { y: [0, -1.5, 0, -0.5, 0] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        >
          <Rover />
        </motion.div>
      </motion.div>
    </div>
  );
}