import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Hero animations for the inner-wellness guides. Each acts out its page's
 * idea once, on a single clock (so a slow first paint can't show steps out of
 * order), is decorative (aria-hidden), and shows its final frame when the
 * reader prefers reduced motion.
 *
 *  words   — /understand-your-emotions: "bad" branches into precise words; one is named
 *  ember   — /feeling-empty: everything ticked, still hollow; then a small warm ember
 *  gauge   — /emotional-check-in-questions: the needle wobbles, then settles on one word
 *  compass — /feeling-lost-in-life: a wandering path, a compass settles, one straight step
 *  layers  — /self-discovery: role rings fall away until "you" remains
 *  energy  — /burnout: energy sinks through the week, flatlines, then recovers after rest
 */

const CREAM = "hsl(var(--primary-foreground))";
const GOLD = "hsl(var(--gold))";
const SERIF = "'Cormorant Garamond', Georgia, serif";

/** One clock per animation: seconds since mount, 0 → total (or total when reduced). */
function useTimeline(total: number): MotionValue<number> {
  const reduce = useReducedMotion();
  const time = useMotionValue(reduce ? total : 0);
  useEffect(() => {
    if (reduce) {
      time.set(total);
      return;
    }
    const controls = animate(time, total, { duration: total, ease: "linear" });
    return () => controls.stop();
  }, [reduce, time, total]);
  return time;
}

/** Map the clock to 0→1 between two moments (eased). */
const useRamp = (time: MotionValue<number>, from: number, to: number) =>
  useTransform(time, [from, to], [0, 1], {
    ease: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  });

const svgProps = {
  fill: "none",
  "aria-hidden": true,
  focusable: "false",
} as const;

const artClass = "mx-auto w-full max-w-[460px] lg:max-w-none";

/* -------------------------------------------------------------------------- */
/* words — understand your emotions                                           */
/* -------------------------------------------------------------------------- */

const BRANCHES = [
  { word: "frustrated", x: 392, y: 62, d: "M 176 130 C 250 130, 290 64, 372 62" },
  { word: "disappointed", x: 402, y: 132, d: "M 176 130 C 250 130, 300 132, 372 132" },
  { word: "tired", x: 392, y: 204, d: "M 176 130 C 250 130, 290 202, 372 204" },
];

const Branch = ({ b, i, time }: { b: (typeof BRANCHES)[number]; i: number; time: MotionValue<number> }) => {
  const draw = useRamp(time, 1.0 + i * 0.18, 1.8 + i * 0.18);
  const show = useRamp(time, 1.6 + i * 0.18, 2.1 + i * 0.18);
  const isNamed = b.word === "disappointed";
  const dim = useTransform(time, [2.6, 3.2], [1, isNamed ? 1 : 0.35]);
  const lineDim = useTransform(time, [2.6, 3.2], [0.45, isNamed ? 0.9 : 0.15]);
  const wordOpacity = useTransform([show, dim] as MotionValue<number>[], ([s, d]: number[]) => s * d);
  const gold = useRamp(time, 2.7, 3.3);
  return (
    <>
      <motion.path d={b.d} stroke={isNamed ? GOLD : CREAM} strokeWidth={1.2} style={{ pathLength: draw, opacity: lineDim }} />
      <motion.text x={b.x} y={b.y + 7} textAnchor="start" fill={CREAM} style={{ fontFamily: SERIF, fontSize: 24, fontStyle: "italic", opacity: wordOpacity }}>
        {b.word}
      </motion.text>
      {isNamed && (
        <motion.text x={b.x} y={b.y + 7} textAnchor="start" fill={GOLD} style={{ fontFamily: SERIF, fontSize: 24, fontStyle: "italic", opacity: gold }}>
          {b.word}
        </motion.text>
      )}
    </>
  );
};

export const EmotionWords = () => {
  const time = useTimeline(4.6);
  const vague = useTransform(time, [0, 0.6, 2.6, 3.2], [0, 1, 1, 0.3]);
  const caption = useRamp(time, 3.5, 4.3);
  return (
    <svg viewBox="0 0 560 260" className={artClass} {...svgProps}>
      <motion.text x={160} y={140} textAnchor="end" fill={CREAM} style={{ fontFamily: SERIF, fontSize: 40, fontStyle: "italic", opacity: vague }}>
        bad
      </motion.text>
      {BRANCHES.map((b, i) => (
        <Branch key={b.word} b={b} i={i} time={time} />
      ))}
      <motion.text x={280} y={252} textAnchor="middle" fill={CREAM} style={{ fontFamily: SERIF, fontSize: 17, fontStyle: "italic", opacity: caption }} fillOpacity={0.65}>
        Name it precisely, and it gets smaller.
      </motion.text>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* ember — feeling empty                                                      */
/* -------------------------------------------------------------------------- */

const CHECKS = ["Job", "Friends", "Routine", "Plans"];

const CheckRow = ({ label, i, time }: { label: string; i: number; time: MotionValue<number> }) => {
  const y = 70 + i * 42;
  const appear = useRamp(time, 0.3 + i * 0.35, 0.7 + i * 0.35);
  const tick = useRamp(time, 0.55 + i * 0.35, 0.9 + i * 0.35);
  const dim = useTransform(time, [2.2, 2.8], [1, 0.35]);
  const opacity = useTransform([appear, dim] as MotionValue<number>[], ([a, d]: number[]) => a * d);
  return (
    <motion.g style={{ opacity }}>
      <rect x={52} y={y - 13} width={20} height={20} rx={5} stroke={CREAM} strokeOpacity={0.5} />
      <motion.path d={`M ${56} ${y - 3} l 5 5 l 8 -10`} stroke={CREAM} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: tick }} />
      <text x={86} y={y + 3} fill={CREAM} style={{ fontFamily: SERIF, fontSize: 21 }}>
        {label}
      </text>
    </motion.g>
  );
};

export const EmberInside = () => {
  const time = useTimeline(5.2);
  const ring = useRamp(time, 0.4, 1.8);
  const ember = useTransform(time, [2.6, 3.0, 3.25], [0, 1.35, 1]);
  const glowR = useTransform(time, [2.8, 4.4], [6, 56]);
  const glowO = useTransform(time, [2.8, 3.3, 4.4], [0, 0.55, 0.32]);
  const caption = useRamp(time, 4.0, 4.8);
  return (
    <svg viewBox="0 0 560 260" className={artClass} {...svgProps}>
      <defs>
        <radialGradient id="ember-glow">
          <stop offset="0" stopColor={GOLD} stopOpacity="0.9" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>
      {CHECKS.map((c, i) => (
        <CheckRow key={c} label={c} i={i} time={time} />
      ))}
      <motion.circle cx={390} cy={124} r={78} stroke={CREAM} strokeOpacity={0.45} strokeWidth={1.3} style={{ pathLength: ring }} />
      <motion.circle cx={390} cy={124} fill="url(#ember-glow)" r={glowR} style={{ opacity: glowO }} />
      <motion.circle cx={390} cy={124} r={6} fill={GOLD} style={{ scale: ember, originX: "50%", originY: "50%" }} />
      <motion.text x={390} y={236} textAnchor="middle" fill={GOLD} style={{ fontFamily: SERIF, fontSize: 18, fontStyle: "italic", opacity: caption }}>
        something that matters to you
      </motion.text>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* gauge — emotional check-in questions                                       */
/* -------------------------------------------------------------------------- */

const GCX = 280;
const GCY = 212;
const GR = 150;
const SCALE = [
  { word: "heavy", deg: 162 },
  { word: "flat", deg: 126 },
  { word: "okay", deg: 90 },
  { word: "light", deg: 54 },
  { word: "bright", deg: 18 },
];
const polar = (deg: number, r: number) => ({
  x: GCX + r * Math.cos((deg * Math.PI) / 180),
  y: GCY - r * Math.sin((deg * Math.PI) / 180),
});

const ScaleWord = ({ s, i, time }: { s: (typeof SCALE)[number]; i: number; time: MotionValue<number> }) => {
  const p = polar(s.deg, GR + 26);
  const show = useRamp(time, 0.6 + i * 0.12, 1.0 + i * 0.12);
  const settled = s.word === "flat";
  const dim = useTransform(time, [3.4, 3.9], [1, settled ? 1 : 0.4]);
  const opacity = useTransform([show, dim] as MotionValue<number>[], ([a, d]: number[]) => a * d);
  const gold = useRamp(time, 3.5, 4.0);
  return (
    <>
      <motion.text x={p.x} y={p.y + 6} textAnchor="middle" fill={CREAM} style={{ fontFamily: SERIF, fontSize: 20, fontStyle: "italic", opacity }}>
        {s.word}
      </motion.text>
      {settled && (
        <motion.text x={p.x} y={p.y + 6} textAnchor="middle" fill={GOLD} style={{ fontFamily: SERIF, fontSize: 20, fontStyle: "italic", opacity: gold }}>
          {s.word}
        </motion.text>
      )}
    </>
  );
};

export const CheckInGauge = () => {
  const time = useTimeline(4.8);
  const arc = useRamp(time, 0, 1.0);
  const angle = useTransform(time, [0, 1.2, 1.7, 2.2, 2.7, 3.1, 3.4], [90, 90, 30, 150, 70, 132, 126]);
  const nx = useTransform(angle, (a) => polar(a, GR - 22).x);
  const ny = useTransform(angle, (a) => polar(a, GR - 22).y);
  const needleIn = useRamp(time, 0.9, 1.2);
  const caption = useRamp(time, 3.9, 4.6);
  return (
    <svg viewBox="0 0 560 260" className={artClass} {...svgProps}>
      <motion.path
        d={`M ${GCX - GR} ${GCY} A ${GR} ${GR} 0 0 1 ${GCX + GR} ${GCY}`}
        stroke={CREAM}
        strokeOpacity={0.4}
        strokeWidth={1.4}
        style={{ pathLength: arc }}
      />
      {SCALE.map((s) => {
        const a = polar(s.deg, GR - 8);
        const b = polar(s.deg, GR + 6);
        return <motion.line key={s.word} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={CREAM} strokeOpacity={0.35} style={{ opacity: arc }} />;
      })}
      {SCALE.map((s, i) => (
        <ScaleWord key={s.word} s={s} i={i} time={time} />
      ))}
      <motion.line x1={GCX} y1={GCY} x2={nx} y2={ny} stroke={GOLD} strokeWidth={2.2} strokeLinecap="round" style={{ opacity: needleIn }} />
      <motion.circle cx={GCX} cy={GCY} r={6} fill={GOLD} style={{ opacity: needleIn }} />
      <motion.text x={GCX} y={GCY + 38} textAnchor="middle" fill={CREAM} fillOpacity={0.7} style={{ fontFamily: SERIF, fontSize: 18, fontStyle: "italic", opacity: caption }}>
        One honest word is a check-in.
      </motion.text>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* compass — feeling lost in life                                             */
/* -------------------------------------------------------------------------- */

const WANDER =
  "M 30 214 C 70 150, 120 236, 150 176 S 96 104, 150 92 S 232 160, 206 196 S 152 210, 190 150 S 256 92, 268 128";

export const LostCompass = () => {
  const time = useTimeline(5.0);
  const wander = useRamp(time, 0.1, 2.2);
  const face = useRamp(time, 0.5, 1.2);
  // Spins hard, then loses energy and settles pointing east (90°), toward the next step.
  const spin = useTransform(time, [0.6, 1.6, 2.4, 2.9, 3.2], [0, 540, 760, 820, 810]);
  const step = useRamp(time, 3.3, 4.1);
  const dot = useTransform(time, [4.0, 4.25, 4.45], [0, 1.35, 1]);
  const caption = useRamp(time, 4.2, 4.9);
  return (
    <svg viewBox="0 0 560 260" className={artClass} {...svgProps}>
      <motion.path d={WANDER} stroke={CREAM} strokeOpacity={0.4} strokeWidth={1.3} strokeLinecap="round" style={{ pathLength: wander }} />
      <motion.g style={{ opacity: face }}>
        <circle cx={310} cy={128} r={40} stroke={CREAM} strokeOpacity={0.55} strokeWidth={1.3} />
        <circle cx={310} cy={128} r={33} stroke={CREAM} strokeOpacity={0.15} />
        {[0, 90, 180, 270].map((d) => (
          <line
            key={d}
            x1={310 + 33 * Math.sin((d * Math.PI) / 180)}
            y1={128 - 33 * Math.cos((d * Math.PI) / 180)}
            x2={310 + 39 * Math.sin((d * Math.PI) / 180)}
            y2={128 - 39 * Math.cos((d * Math.PI) / 180)}
            stroke={CREAM}
            strokeOpacity={0.5}
          />
        ))}
        <motion.g style={{ rotate: spin, originX: "50%", originY: "50%" }}>
          <path d="M 310 100 L 316 128 L 310 134 L 304 128 Z" fill={GOLD} />
          <path d="M 310 156 L 316 128 L 310 122 L 304 128 Z" fill={CREAM} fillOpacity={0.35} />
        </motion.g>
      </motion.g>
      <motion.path d="M 352 128 L 494 128" stroke={GOLD} strokeWidth={2} strokeLinecap="round" style={{ pathLength: step }} />
      <motion.circle cx={504} cy={128} r={6} fill={GOLD} style={{ scale: dot, originX: "50%", originY: "50%" }} />
      <motion.text x={428} y={160} textAnchor="middle" fill={GOLD} style={{ fontFamily: SERIF, fontSize: 18, fontStyle: "italic", opacity: caption }}>
        one next step
      </motion.text>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* layers — self-discovery                                                    */
/* -------------------------------------------------------------------------- */

const RINGS = [
  { r: 118, label: "what others expect" },
  { r: 90, label: "your job title" },
  { r: 62, label: "your habits" },
];

const Ring = ({ ring, i, time }: { ring: (typeof RINGS)[number]; i: number; time: MotionValue<number> }) => {
  const draw = useRamp(time, 0.1 + i * 0.25, 1.1 + i * 0.25);
  const label = useRamp(time, 0.8 + i * 0.25, 1.3 + i * 0.25);
  const fadeAt = 2.0 + i * 0.55;
  const fall = useTransform(time, [fadeAt, fadeAt + 0.6], [1, 0]);
  const grow = useTransform(time, [fadeAt, fadeAt + 0.6], [1, 1.12]);
  const ringOpacity = useTransform([draw, fall] as MotionValue<number>[], ([d, f]: number[]) => (d > 0 ? 0.5 * f + 0.06 : 0));
  const labelOpacity = useTransform([label, fall] as MotionValue<number>[], ([l, f]: number[]) => 0.75 * l * f);
  return (
    <motion.g style={{ scale: grow, originX: "50%", originY: "50%" }}>
      <motion.circle cx={280} cy={130} r={ring.r} stroke={CREAM} strokeWidth={1.2} style={{ pathLength: draw, opacity: ringOpacity }} />
      <motion.text x={280} y={130 - ring.r + 20} textAnchor="middle" fill={CREAM} style={{ fontFamily: SERIF, fontSize: 16, fontStyle: "italic", opacity: labelOpacity }}>
        {ring.label}
      </motion.text>
    </motion.g>
  );
};

export const SelfLayers = () => {
  const time = useTimeline(5.4);
  const core = useTransform(time, [3.6, 4.0, 4.25], [0, 1.35, 1]);
  const glowO = useTransform(time, [3.7, 4.2, 5.2], [0, 0.55, 0.3]);
  const glowR = useTransform(time, [3.7, 5.2], [6, 40]);
  const you = useRamp(time, 4.2, 4.9);
  return (
    <svg viewBox="0 0 560 260" className={artClass} {...svgProps}>
      <defs>
        <radialGradient id="layers-glow">
          <stop offset="0" stopColor={GOLD} stopOpacity="0.9" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>
      {RINGS.map((ring, i) => (
        <Ring key={ring.label} ring={ring} i={i} time={time} />
      ))}
      <motion.circle cx={280} cy={130} fill="url(#layers-glow)" r={glowR} style={{ opacity: glowO }} />
      <motion.circle cx={280} cy={130} r={6} fill={GOLD} style={{ scale: core, originX: "50%", originY: "50%" }} />
      <motion.text x={280} y={168} textAnchor="middle" fill={GOLD} style={{ fontFamily: SERIF, fontSize: 26, fontStyle: "italic", opacity: you }}>
        you
      </motion.text>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* energy — burnout                                                           */
/* -------------------------------------------------------------------------- */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", ""];
const DX = (i: number) => 52 + i * 64;
const DRAIN = `M ${DX(0)} 56 C ${DX(0) + 30} 56, ${DX(1) - 24} 96, ${DX(1)} 92 S ${DX(2) - 20} 118, ${DX(2)} 134 S ${DX(3) - 16} 150, ${DX(3)} 166 S ${DX(4) - 24} 196, ${DX(4)} 198 L ${DX(5)} 200`;
const RECOVER = `M ${DX(5)} 200 C ${DX(5) + 40} 200, ${DX(6) - 10} 178, ${DX(6)} 160 S ${DX(7) - 30} 104, ${DX(7) - 4} 98`;

export const EnergyLine = () => {
  const time = useTimeline(5.4);
  const axis = useRamp(time, 0, 0.6);
  const drain = useRamp(time, 0.3, 2.8);
  const lowLabel = useRamp(time, 2.6, 3.2);
  const recover = useRamp(time, 3.3, 4.5);
  const dot = useTransform(time, [4.4, 4.65, 4.85], [0, 1.35, 1]);
  const caption = useRamp(time, 4.6, 5.3);
  return (
    <svg viewBox="0 0 560 260" className={artClass} {...svgProps}>
      <motion.line x1={36} x2={524} y1={222} y2={222} stroke={CREAM} strokeOpacity={0.2} style={{ opacity: axis }} />
      {DAYS.filter(Boolean).map((d, i) => (
        <motion.text key={d} x={DX(i)} y={246} textAnchor="middle" fill={CREAM} fillOpacity={0.45} style={{ fontSize: 13, opacity: axis }}>
          {d}
        </motion.text>
      ))}
      <motion.path d={DRAIN} stroke={CREAM} strokeWidth={1.8} strokeLinecap="round" strokeOpacity={0.8} style={{ pathLength: drain }} />
      <motion.text x={DX(4) + 32} y={172} textAnchor="middle" fill={CREAM} fillOpacity={0.6} style={{ fontFamily: SERIF, fontSize: 17, fontStyle: "italic", opacity: lowLabel }}>
        running on empty
      </motion.text>
      <motion.path d={RECOVER} stroke={GOLD} strokeWidth={2} strokeLinecap="round" style={{ pathLength: recover }} />
      <motion.circle cx={DX(7) - 4} cy={98} r={6} fill={GOLD} style={{ scale: dot, originX: "50%", originY: "50%" }} />
      <motion.text x={DX(6) + 6} y={72} textAnchor="middle" fill={GOLD} style={{ fontFamily: SERIF, fontSize: 17, fontStyle: "italic", opacity: caption }}>
        rest, then one change
      </motion.text>
    </svg>
  );
};
