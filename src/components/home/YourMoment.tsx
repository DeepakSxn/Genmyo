import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  BREATHE_SEQUENCE,
  GUIDES,
  OFFERINGS,
  REFLECTIONS,
  SITUATIONS,
  THREADS,
  type OfferingId,
  type ThreadKey,
} from "@/pages/homeContent";

export type MomentHandle = {
  open: (id: OfferingId) => void;
};

type Screen =
  | { name: "home" }
  | { name: "situation"; index: number }
  | { name: "perspective"; index: number }
  | { name: "mirror" }
  | { name: "ask"; key: ThreadKey }
  | { name: "follow"; key: ThreadKey }
  | { name: "end" }
  | { name: "cards"; theme: number }
  | { name: "breathe-intro" }
  | { name: "breathe"; i: number }
  | { name: "breathe-done" }
  | { name: "human" };

type Model = {
  screen: Screen;
  you: string | null;
  bubble: string;
  busy: boolean;
  pressed: OfferingId | null;
  matched: OfferingId | null;
};

const GREETING = "Hi, I'm The Mirror, your 24x7 AI agent. What's on your mind today?";

const SUN =
  "M80.0 67.0L80.0 46.0M84.5 68.2L91.0 56.9M87.8 71.5L106.0 61.0M89.0 76.0L102.0 76.0M87.8 80.5L106.0 91.0M84.5 83.8L91.0 95.1M80.0 85.0L80.0 106.0M75.5 83.8L69.0 95.1M72.2 80.5L54.0 91.0M71.0 76.0L58.0 76.0M72.2 71.5L54.0 61.0M75.5 68.2L69.0 56.9";

function MirrorMark() {
  return (
    <svg viewBox="0 0 160 190" aria-hidden="true">
      <defs>
        <linearGradient id="home-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf9" />
          <stop offset="1" stopColor="#efe3cc" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="182" rx="46" ry="6" fill="#30261d" opacity="0.08" />
      <path d="M72 138h16l4 28H68z" fill="#a87548" />
      <rect x="52" y="162" width="56" height="12" rx="6" fill="#a87548" />
      <circle cx="80" cy="76" r="68" fill="#c2a053" />
      <circle cx="80" cy="76" r="55" fill="url(#home-glass)" />
      <circle cx="80" cy="76" r="55" fill="none" stroke="#a87548" strokeWidth="1.5" opacity="0.28" />
      <path d={SUN} fill="none" stroke="#c2a053" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="80" cy="76" r="3.2" fill="#c2a053" />
      <path d="M40 58c6-14 18-23 31-26" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function DiscArt({ id }: { id: OfferingId }) {
  if (id === "mirror") {
    return (
      <svg className="hm-art" viewBox="0 0 160 104" aria-hidden="true">
        <ellipse cx="80" cy="52" rx="46" ry="36" fill="#e8d9b0" />
        <circle cx="58" cy="48" r="16" fill="none" stroke="#30261d" strokeWidth="1.7" />
        <path d="M48 62c8 10 22 12 34 4" fill="none" stroke="#30261d" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "cards") {
    return (
      <svg className="hm-art" viewBox="0 0 160 104" aria-hidden="true">
        <ellipse cx="80" cy="52" rx="46" ry="36" fill="#efe4d0" />
        <rect x="62" y="28" width="36" height="48" rx="4" fill="#fffdf9" stroke="#30261d" strokeWidth="1.7" />
        <path d="M70 42h20M70 50h16M70 58h12" fill="none" stroke="#30261d" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "practice") {
    return (
      <svg className="hm-art" viewBox="0 0 160 104" aria-hidden="true">
        <ellipse cx="80" cy="52" rx="46" ry="36" fill="#e5cfba" />
        <circle cx="80" cy="40" r="10" fill="none" stroke="#30261d" strokeWidth="1.7" />
        <path d="M62 78c6-16 30-16 36 0" fill="none" stroke="#30261d" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="hm-art" viewBox="0 0 160 104" aria-hidden="true">
      <ellipse cx="80" cy="52" rx="46" ry="36" fill="#ddd3c2" />
      <circle cx="62" cy="42" r="8" fill="none" stroke="#30261d" strokeWidth="1.7" />
      <circle cx="98" cy="42" r="8" fill="none" stroke="#30261d" strokeWidth="1.7" />
      <path d="M50 72c8-8 16-8 24 0M86 72c8-8 16-8 24 0" fill="none" stroke="#30261d" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function calmMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const YourMoment = forwardRef<MomentHandle>(function YourMoment(_, ref) {
  const [model, setModel] = useState<Model>({
    screen: { name: "home" },
    you: null,
    bubble: GREETING,
    busy: false,
    pressed: null,
    matched: null,
  });
  const timer = useRef<number>();
  const dockRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function commit(next: Omit<Model, "busy">, delay = false) {
    touched.current = true;
    window.clearTimeout(timer.current);
    if (!delay) {
      setModel({ ...next, busy: false });
      return;
    }
    setModel((current) => ({
      ...current,
      you: next.you,
      busy: true,
      pressed: next.pressed,
      matched: next.matched,
    }));
    timer.current = window.setTimeout(() => {
      setModel({ ...next, busy: false });
    }, calmMotion() ? 0 : 600);
  }

  function home() {
    commit({
      screen: { name: "home" },
      you: null,
      bubble: GREETING,
      pressed: null,
      matched: null,
    });
  }

  function openTopic(id: OfferingId) {
    if (id === "mirror") {
      commit({ screen: { name: "mirror" }, you: null, bubble: "I ask before I explain, so you can hear yourself. Where shall we start?", pressed: "mirror", matched: "mirror" });
      return;
    }
    if (id === "cards") {
      commit({ screen: { name: "cards", theme: 0 }, you: null, bubble: "One thought. One question. One small action.", pressed: "cards", matched: "cards" });
      return;
    }
    if (id === "practice") {
      commit({
        screen: { name: "breathe-intro" },
        you: null,
        bubble: "A Moment to Breathe. Four gentle cycles, 64 seconds.",
        pressed: "practice",
        matched: "practice",
      });
      return;
    }
    commit({
      screen: { name: "human" },
      you: null,
      bubble: "Share with, and hear from, the voice of experience.",
      pressed: "human",
      matched: "human",
    });
  }

  useImperativeHandle(ref, () => ({ open: openTopic }));

  useEffect(() => {
    if (model.screen.name !== "breathe") return;
    const step = BREATHE_SEQUENCE[model.screen.i];
    if (!step) return;
    timer.current = window.setTimeout(() => {
      const next = model.screen.name === "breathe" ? model.screen.i + 1 : 0;
      if (next >= BREATHE_SEQUENCE.length) {
        setModel({
          screen: { name: "breathe-done" },
          you: null,
          bubble: "Welcome back. 64 seconds, just for you.",
          busy: false,
          pressed: "practice",
          matched: "practice",
        });
        return;
      }
      setModel((current) =>
        current.screen.name === "breathe"
          ? { ...current, screen: { name: "breathe", i: next } }
          : current
      );
    }, step.secs * 1000);
    return () => window.clearTimeout(timer.current);
  }, [model.screen]);

  useEffect(() => {
    if (!touched.current || model.busy) return;
    const control = dockRef.current?.querySelector("button, a");
    if (control instanceof HTMLElement) control.focus({ preventScroll: true });
  }, [model.screen, model.busy]);

  const breath =
    model.screen.name === "breathe" ? BREATHE_SEQUENCE[model.screen.i] : null;
  const bubble = breath ? `${breath.phase}. ${breath.cue}` : model.bubble;
  const inhaling = breath ? breath.phase === "Breathe in" || breath.phase === "Hold gently" : false;

  let note = "Not sure? Just tap whichever is closest. Nothing you tap here is saved.";
  if (model.screen.name === "situation") note = "Take a moment. There is no right answer.";
  if (model.screen.name === "perspective") {
    const offer = OFFERINGS.find((item) => item.id === SITUATIONS[model.screen.index].to);
    note = `Suggested for you: ${offer?.name}. Or tap any circle to try another.`;
  }
  if (model.screen.name === "mirror" || model.screen.name === "ask" || model.screen.name === "follow") {
    note = "A scripted sample, not live AI. Nothing you tap here is saved.";
  }
  if (model.screen.name === "end") note = "The Mirror is AI. It is not therapy or crisis care.";
  if (model.screen.name === "cards") note = "Only the published thought is shared, never your private reflection.";
  if (model.screen.name === "breathe-intro" || model.screen.name === "breathe") {
    note = breath
      ? `A Moment to Breathe · cycle ${breath.round} of 4`
      : "Breathe comfortably. Skip the holds, or stop, if you feel uncomfortable or dizzy.";
  }
  if (model.screen.name === "breathe-done") note = "Notice how you feel. There is nothing you need to do with it.";
  if (model.screen.name === "human") {
    note = "A mindfulness guide leads the practice. A mentor is a life coach or a career mentor. Sessions are paid separately.";
  }

  const join = (
    <Link to="/join" data-cta-location="moment" className="hm-chip hm-chip-go">
      Begin my journey
    </Link>
  );

  function chips() {
    if (model.busy) return null;
    const screen = model.screen;
    if (screen.name === "home") {
      return SITUATIONS.map((item, index) => (
        <button
          key={item.label}
          type="button"
          className="hm-chip"
          onClick={() =>
            commit(
              {
                screen: { name: "situation", index },
                you: item.label,
                bubble: item.q,
                pressed: null,
                matched: null,
              },
              true
            )
          }
        >
          {item.label}
        </button>
      ));
    }
    if (screen.name === "situation") {
      return (
        <>
          <button
            type="button"
            className="hm-chip hm-chip-go"
            onClick={() => {
              const item = SITUATIONS[screen.index];
              const offer = OFFERINGS.find((entry) => entry.id === item.to);
              commit({
                screen: { name: "perspective", index: screen.index },
                you: item.label,
                bubble: item.view,
                pressed: offer?.id ?? null,
                matched: item.to,
              });
            }}
          >
            A different perspective
          </button>
          <button type="button" className="hm-chip" onClick={home}>
            Start over
          </button>
        </>
      );
    }
    if (screen.name === "perspective") {
      const item = SITUATIONS[screen.index];
      const offer = OFFERINGS.find((entry) => entry.id === item.to)!;
      return (
        <>
          <button type="button" className="hm-chip hm-chip-go" onClick={() => openTopic(offer.id)}>
            {offer.cta}
          </button>
          {join}
          <button type="button" className="hm-chip" onClick={home}>
            Start over
          </button>
        </>
      );
    }
    if (screen.name === "mirror") {
      return (
        <>
          {(Object.keys(THREADS) as ThreadKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className="hm-chip"
              onClick={() =>
                commit(
                  {
                    screen: { name: "ask", key },
                    you: THREADS[key].chip,
                    bubble: THREADS[key].ask,
                    pressed: "mirror",
                    matched: "mirror",
                  },
                  true
                )
              }
            >
              {THREADS[key].chip}
            </button>
          ))}
          <button type="button" className="hm-chip" onClick={home}>
            Back
          </button>
        </>
      );
    }
    if (screen.name === "ask") {
      const thread = THREADS[screen.key];
      return thread.replies.map((reply) => (
        <button
          key={reply}
          type="button"
          className="hm-chip"
          onClick={() =>
            commit(
              {
                screen: { name: "follow", key: screen.key },
                you: reply,
                bubble: thread.follow,
                pressed: "mirror",
                matched: "mirror",
              },
              true
            )
          }
        >
          {reply}
        </button>
      ));
    }
    if (screen.name === "follow") {
      return ["I'm not sure yet", "I want to understand it better"].map((reply) => (
        <button
          key={reply}
          type="button"
          className="hm-chip"
          onClick={() =>
            commit(
              {
                screen: { name: "end" },
                you: reply,
                bubble: "That's where this sample ends. The conversation continues on WhatsApp, at your pace.",
                pressed: "mirror",
                matched: "mirror",
              },
              true
            )
          }
        >
          {reply}
        </button>
      ));
    }
    if (screen.name === "end") {
      return (
        <>
          {join}
          <button type="button" className="hm-chip" onClick={() => openTopic("mirror")}>
            Try another
          </button>
          <button type="button" className="hm-chip" onClick={home}>
            Back
          </button>
        </>
      );
    }
    if (screen.name === "cards") {
      return (
        <>
          {REFLECTIONS.map((item, index) => (
            <button
              key={item.theme}
              type="button"
              className="hm-chip"
              aria-pressed={index === screen.theme}
              onClick={() =>
                commit({
                  screen: { name: "cards", theme: index },
                  you: null,
                  bubble: REFLECTIONS[index].thought,
                  pressed: "cards",
                  matched: "cards",
                })
              }
            >
              {item.theme}
            </button>
          ))}
          {join}
          <button type="button" className="hm-chip" onClick={home}>
            Back
          </button>
        </>
      );
    }
    if (screen.name === "breathe-intro") {
      return (
        <>
          <button
            type="button"
            className="hm-chip hm-chip-go"
            onClick={() =>
              commit({
                screen: { name: "breathe", i: 0 },
                you: null,
                bubble: "",
                pressed: "practice",
                matched: "practice",
              })
            }
          >
            Begin My Moment
          </button>
          <button type="button" className="hm-chip" onClick={home}>
            Back
          </button>
        </>
      );
    }
    if (screen.name === "breathe") {
      return (
        <button type="button" className="hm-chip" onClick={() => openTopic("practice")}>
          Stop
        </button>
      );
    }
    if (screen.name === "breathe-done") {
      return (
        <>
          {join}
          <button type="button" className="hm-chip" onClick={() => openTopic("practice")}>
            Again
          </button>
          <button type="button" className="hm-chip" onClick={home}>
            Back
          </button>
        </>
      );
    }
    return (
      <>
        {join}
        <button type="button" className="hm-chip" onClick={home}>
          Back
        </button>
      </>
    );
  }

  const cardNote =
    model.screen.name === "cards"
      ? `${REFLECTIONS[model.screen.theme].q} Small action: ${REFLECTIONS[model.screen.theme].act}`
      : note;

  return (
    <div className={`hm-stage${model.screen.name === "cards" || model.screen.name === "human" ? " hm-stage-compact" : ""}`}>
      {OFFERINGS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`hm-orb hm-t-${item.tone}${model.matched === item.id && model.pressed !== item.id ? " hm-matched" : ""}`}
          aria-pressed={model.pressed === item.id}
          onClick={() => openTopic(item.id)}
        >
          <span className="hm-disc">
            <b>{item.name}</b>
            <span>{item.line}</span>
          </span>
          <DiscArt id={item.id} />
        </button>
      ))}
      <div className="hm-center" role="group" aria-label="Try a moment with The Mirror">
        <p className="hm-bubble" role="status" aria-live="polite">
          {model.busy ? model.bubble : bubble}
        </p>
        <div
          className={`hm-halo${model.screen.name === "breathe" ? " hm-breathing" : ""}${inhaling ? " hm-in" : ""}`}
          style={breath ? ({ ["--secs" as string]: `${breath.secs}s` }) : undefined}
        >
          <div className="hm-buddy" role="img" aria-label="The Mirror">
            <MirrorMark />
          </div>
        </div>
        {model.you ? <p className="hm-you">{model.you}</p> : null}
        <div className="hm-dock" ref={dockRef}>
          {model.screen.name === "human" && !model.busy ? (
            <ul className="hm-guides">
              {GUIDES.map((guide) => (
                <li key={guide.name}>
                  <b>{guide.name}</b>
                  <span>{guide.tagline}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="hm-chips">{chips()}</div>
        </div>
        <p className="hm-note">
          {model.busy ? (
            "A scripted sample. Nothing you tap here is saved."
          ) : model.screen.name === "human" ? (
            <>
              {note}{" "}
              <em>These describe the kinds of guide you can ask for. They are not profiles of named people, and nothing here books a session.</em>
            </>
          ) : (
            cardNote
          )}
        </p>
      </div>
    </div>
  );
});

export default YourMoment;
