import { useEffect, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import orb from "@/assets/genmyo-orb-gold.png";
import { CheckInGauge, EmberInside, EmotionWords, EnergyLine, LostCompass, SelfLayers } from "./HeroArtMore";

/**
 * One orchestrated hero moment per guide, each acting out that page's idea.
 * All are decorative (aria-hidden), play once, and render their final state
 * when the reader prefers reduced motion.
 *
 *  thoughts — /overthinking: anxious half-thoughts circle, then one calm question settles
 *  page     — /how-to-start-journaling: a question on a blank page, then an answer writes itself
 *  chat     — /whatsapp-journaling: The Mirror asks, "typing…", a reply, the next question
 */

export type HeroArtKind = "thoughts" | "page" | "chat" | "words" | "ember" | "gauge" | "compass" | "layers" | "energy";

const ease: [number, number, number, number] = [0.65, 0, 0.35, 1];
const CREAM = "hsl(var(--primary-foreground))";
const GOLD = "hsl(var(--gold))";

/* -------------------------------------------------------------------------- */
/* Overthinking: circling thoughts → one question                             */
/* -------------------------------------------------------------------------- */

interface Orbit {
  text: string;
  rx: number; // px
  ry: number;
  tilt: number; // radians
  phase: number;
  speed: number; // radians per second (negative = other direction)
}

const ORBITS: Orbit[] = [
  {
    text: "What if it goes wrong?",
    rx: 118,
    ry: 62,
    tilt: -0.18,
    phase: 0.2,
    speed: 1.55,
  },
  {
    text: "Should I have said it?",
    rx: 104,
    ry: 94,
    tilt: 0.35,
    phase: 2.1,
    speed: -1.25,
  },
  {
    text: "Why did they reply like that?",
    rx: 92,
    ry: 46,
    tilt: 0.05,
    phase: 4.0,
    speed: 1.9,
  },
  {
    text: "Did I mess up?",
    rx: 126,
    ry: 84,
    tilt: -0.5,
    phase: 5.3,
    speed: -1.6,
  },
  {
    text: "What am I missing?",
    rx: 80,
    ry: 111,
    tilt: 0.7,
    phase: 3.2,
    speed: 1.35,
  },
];

const SPIN_END = 3.0; // s — thoughts stop circling and pull in
const SETTLED = 3.9; // s — fully gone
const TOTAL = 6; // s — timeline length

function orbitPoint(o: Orbit, t: number) {
  // Decelerate towards the end of the spin so the loop "runs out of energy".
  const spinT =
    t < SPIN_END ? t : SPIN_END + (1 - Math.exp(-(t - SPIN_END) * 2)) * 0.5;
  const a = o.phase + o.speed * spinT;
  const pull =
    t < SPIN_END
      ? 1
      : Math.max(0.12, 1 - ((t - SPIN_END) / (SETTLED - SPIN_END)) * 0.88);
  const ex = o.rx * pull * Math.cos(a);
  const ey = o.ry * pull * Math.sin(a);
  const x = ex * Math.cos(o.tilt) - ey * Math.sin(o.tilt);
  const y = ex * Math.sin(o.tilt) + ey * Math.cos(o.tilt);
  const depth = (Math.sin(a) + 1) / 2; // 0 = far, 1 = near
  const fadeIn = Math.min(1, t / 0.7);
  const fadeOut =
    t < SPIN_END ? 1 : Math.max(0, 1 - (t - SPIN_END) / (SETTLED - SPIN_END));
  return {
    x,
    y,
    opacity: (0.22 + 0.7 * depth) * fadeIn * fadeOut,
    scale: 0.86 + 0.2 * depth,
  };
}

const Thought = ({
  orbit,
  time,
}: {
  orbit: Orbit;
  time: MotionValue<number>;
}) => {
  const x = useTransform(time, (t) => orbitPoint(orbit, t).x);
  const y = useTransform(time, (t) => orbitPoint(orbit, t).y);
  const opacity = useTransform(time, (t) => orbitPoint(orbit, t).opacity);
  const scale = useTransform(time, (t) => orbitPoint(orbit, t).scale);
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 h-0 w-0"
      style={{ x, y, opacity, scale }}
    >
      <span className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[1.05rem] italic text-primary-foreground sm:text-[1.15rem]">
        {orbit.text}
      </span>
    </motion.div>
  );
};

export const CirclingThoughts = ({
  className = "",
}: {
  className?: string;
}) => {
  const reduce = useReducedMotion();
  const time = useMotionValue(reduce ? TOTAL : 0);
  const rings = useTransform(
    time,
    [0, 0.6, SPIN_END, SETTLED],
    [0, 0.14, 0.14, 0],
  );

  useEffect(() => {
    if (reduce) {
      time.set(TOTAL);
      return;
    }
    const controls = animate(time, TOTAL, { duration: TOTAL, ease: "linear" });
    return () => controls.stop();
  }, [reduce, time]);

  // Everything after the loop runs off the same clock, so a slow first paint
  // can never show the settled question while thoughts are still circling.
  const qOpacity = useTransform(time, [SETTLED - 0.35, SETTLED + 0.55], [0, 1]);
  const qY = useTransform(time, [SETTLED - 0.35, SETTLED + 0.55], [10, 0]);
  const qBlur = useTransform(
    time,
    [SETTLED - 0.35, SETTLED + 0.55],
    ["blur(6px)", "blur(0px)"],
  );
  const lineDraw = useTransform(time, [SETTLED + 0.45, SETTLED + 1.35], [0, 1]);
  const dotScale = useTransform(
    time,
    [SETTLED + 1.3, SETTLED + 1.55, SETTLED + 1.75],
    [0, 1.3, 1],
  );

  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto h-[15rem] w-full max-w-[30rem] sm:h-[17rem] ${className}`}
    >
      {/* Orbit system — scaled down on small screens so the widest thought stays on-screen */}
      <div className="absolute inset-0 origin-center scale-[0.74] sm:scale-100">
        {/* Faint orbit rings while the thoughts are circling */}
        <motion.svg
          className="absolute left-1/2 top-1/2 h-px w-px overflow-visible"
          fill="none"
          style={{ opacity: rings }}
        >
          {ORBITS.map((o) => (
            <ellipse
              key={o.text}
              rx={o.rx}
              ry={o.ry}
              transform={`rotate(${(o.tilt * 180) / Math.PI})`}
              stroke={CREAM}
              strokeWidth={0.8}
            />
          ))}
        </motion.svg>

        {ORBITS.map((o) => (
          <Thought key={o.text} orbit={o} time={time} />
        ))}
      </div>

      {/* The one question that remains */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.p
          className="font-serif text-[1.65rem] italic leading-tight text-gold sm:text-[2rem]"
          style={{ opacity: qOpacity, y: qY, filter: qBlur }}
        >
          What's actually in my control?
        </motion.p>
        <svg viewBox="0 0 200 16" className="mt-4 h-4 w-40" fill="none">
          <motion.line
            x1="10"
            x2="178"
            y1="8"
            y2="8"
            stroke={GOLD}
            strokeOpacity={0.6}
            strokeWidth={1.4}
            strokeLinecap="round"
            style={{ pathLength: lineDraw }}
          />
          <motion.circle
            cx="188"
            cy="8"
            r="4.5"
            fill={GOLD}
            style={{ originX: "50%", originY: "50%", scale: dotScale }}
          />
        </svg>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Journal page                                                               */
/* -------------------------------------------------------------------------- */

/**
 * A line of "handwriting": words made of small joined loops (a prolate
 * cycloid), with varying letter heights, the odd tall ascender, a gently
 * wandering baseline and pen lifts between words. Deterministic per seed.
 * Returns the path and the x where the line ends.
 */
function handwriting(
  x0: number,
  baseline: number,
  words: number[],
  seed: number,
) {
  const r = 3.0; // forward travel per radian → letter width
  const loop = 3.9; // > r, so each stroke makes a small loop like a joined "e"/"l"
  const parts: string[] = [];
  let x = x0;

  words.forEach((width, wi) => {
    const tMax = width / r;
    const pts: string[] = [];
    for (let t = Math.PI; t <= tMax + Math.PI; t += 0.1) {
      const letter = Math.floor(t / (Math.PI * 2));
      const ascender =
        (letter * 5 + wi * 3 + Math.round(seed * 10)) % 6 === 0 ? 2.2 : 1;
      const height =
        8.5 * ascender * (0.82 + 0.18 * Math.sin(letter * 1.7 + seed + wi));
      const px = x + r * t - loop * Math.sin(t);
      const py =
        baseline -
        (height * (1 + Math.cos(t))) / 2 +
        1.2 * Math.sin((x + r * t) * 0.045 + seed); // wandering baseline
      pts.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    parts.push(`M ${pts[0]} L ${pts.slice(1).join(" L ")}`);
    x += width + 11; // pen lift between words
  });

  return { d: parts.join(" "), end: x - 11 };
}

const LINE_1 = handwriting(94, 134, [34, 58, 22, 64, 40, 46], 0.4);
const LINE_2 = handwriting(94, 180, [48, 26, 70], 1.7);
const LINE_2_END = LINE_2.end + 12;

export const JournalPage = ({ className = "" }: { className?: string }) => {
  const reduce = useReducedMotion();
  const still = { initial: false as const };

  return (
    <svg
      viewBox="0 0 520 260"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="journal-type">
          <motion.rect
            x="90"
            y="44"
            height="44"
            {...(reduce
              ? { ...still, animate: { width: 360 } }
              : {
                  initial: { width: 0 },
                  animate: { width: 360 },
                  transition: {
                    delay: 1.5,
                    duration: 1.4,
                    ease: "linear" as const,
                  },
                })}
          />
        </clipPath>
      </defs>

      {/* The sheet */}
      <motion.rect
        x="60"
        y="14"
        width="400"
        height="232"
        rx="16"
        stroke={CREAM}
        strokeOpacity={0.45}
        strokeWidth={1.4}
        {...(reduce
          ? { ...still, animate: { pathLength: 1 } }
          : {
              initial: { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: { duration: 1.1, ease },
            })}
      />

      {/* Ruled lines */}
      {[132, 178, 222].map((y, i) => (
        <motion.line
          key={y}
          x1="90"
          x2="430"
          y1={y + 4}
          y2={y + 4}
          stroke={CREAM}
          strokeOpacity={0.12}
          {...(reduce
            ? { ...still, animate: { opacity: 1 } }
            : {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.7 + i * 0.12, duration: 0.6 },
              })}
        />
      ))}

      {/* Blinking cursor on the empty page, before the question arrives */}
      {!reduce && (
        <motion.rect
          x="92"
          y="54"
          width="2"
          height="26"
          fill={GOLD}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }}
          transition={{
            delay: 0.5,
            duration: 1.0,
            times: [0, 0.15, 0.3, 0.45, 0.6, 0.85, 1],
          }}
        />
      )}

      {/* The question, typed in */}
      <text
        x="92"
        y="76"
        clipPath="url(#journal-type)"
        fill={GOLD}
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: 27,
        }}
      >
        What's on my mind today?
      </text>

      {/* The answer, written by hand */}
      <motion.path
        d={LINE_1.d}
        stroke={CREAM}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...(reduce
          ? { ...still, animate: { pathLength: 1 } }
          : {
              initial: { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: {
                delay: 3.1,
                duration: 1.6,
                ease: "easeInOut" as const,
              },
            })}
      />
      <motion.path
        d={LINE_2.d}
        stroke={CREAM}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...(reduce
          ? { ...still, animate: { pathLength: 1 } }
          : {
              initial: { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: {
                delay: 4.7,
                duration: 1.1,
                ease: "easeInOut" as const,
              },
            })}
      />

      {/* One clear point at the end of the answer */}
      <motion.circle
        cx={LINE_2_END}
        cy={178}
        r={5}
        fill={GOLD}
        style={{ originX: "50%", originY: "50%" }}
        {...(reduce
          ? { ...still, animate: { scale: 1, opacity: 1 } }
          : {
              initial: { scale: 0, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: {
                delay: 5.85,
                type: "spring" as const,
                stiffness: 260,
                damping: 14,
              },
            })}
      />
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* Chat thread                                                                */
/* -------------------------------------------------------------------------- */

type ChatStep = "q1" | "typing" | "reply" | "q2";
const ORDER: ChatStep[] = ["q1", "typing", "reply", "q2"];
const AT: Record<ChatStep, number> = {
  q1: 500,
  typing: 1500,
  reply: 3300,
  q2: 4500,
};

const bubbleIn = {
  initial: { opacity: 0, y: 10, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: "spring" as const, stiffness: 260, damping: 24 },
};

export const ChatThread = ({ className = "" }: { className?: string }) => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<number>(-1);

  useEffect(() => {
    if (reduce) {
      setStep(ORDER.length - 1);
      return;
    }
    const timers = ORDER.map((s, i) =>
      window.setTimeout(() => setStep(i), AT[s]),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reduce]);

  const reached = (s: ChatStep) => step >= ORDER.indexOf(s);
  const typing = step === ORDER.indexOf("typing");

  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-full max-w-[25rem] ${className}`}
    >
      <div className="rounded-[1.75rem] border border-primary-foreground/15 bg-primary-foreground/[0.04] p-5 backdrop-blur-sm">
        <div className="mb-5 flex items-center gap-3 border-b border-primary-foreground/10 pb-4">
          <img
            src={orb}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full bg-black/40 p-1"
          />
          <div className="leading-tight">
            <p className="text-sm font-medium text-primary-foreground">
              The Mirror
            </p>
            <p className="text-xs text-primary-foreground/50">on WhatsApp</p>
          </div>
        </div>

        <div className="flex min-h-[13.5rem] flex-col justify-end gap-2.5 text-[0.95rem] leading-snug">
          <AnimatePresence initial={false}>
            {reached("q1") && (
              <motion.p
                key="q1"
                {...(reduce ? {} : bubbleIn)}
                className="max-w-[85%] self-start rounded-2xl rounded-tl-md bg-primary-foreground/10 px-4 py-2.5 font-serif text-[1.08rem] text-primary-foreground"
              >
                What's taking up most of your mind today?
              </motion.p>
            )}

            {typing && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                className="flex gap-1 self-end rounded-2xl rounded-tr-md bg-gold/90 px-4 py-3.5"
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-gold-foreground"
                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </motion.div>
            )}

            {reached("reply") && (
              <motion.p
                key="reply"
                {...(reduce ? {} : bubbleIn)}
                className="max-w-[85%] self-end rounded-2xl rounded-tr-md bg-gold px-4 py-2.5 text-gold-foreground"
              >
                Work, mostly. I keep replaying one meeting.
              </motion.p>
            )}

            {reached("q2") && (
              <motion.p
                key="q2"
                {...(reduce ? {} : bubbleIn)}
                className="max-w-[85%] self-start rounded-2xl rounded-tl-md bg-primary-foreground/10 px-4 py-2.5 font-serif text-[1.08rem] text-primary-foreground"
              >
                What part of it is in your control?
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */

export const HeroArt = ({ kind = "thoughts" }: { kind?: HeroArtKind }) => {
  if (kind === "page")
    return (
      <JournalPage className="mx-auto w-full max-w-[460px] lg:max-w-none" />
    );
  if (kind === "chat") return <ChatThread />;
  if (kind === "words") return <EmotionWords />;
  if (kind === "ember") return <EmberInside />;
  if (kind === "gauge") return <CheckInGauge />;
  if (kind === "compass") return <LostCompass />;
  if (kind === "layers") return <SelfLayers />;
  if (kind === "energy") return <EnergyLine />;
  return <CirclingThoughts />;
};
