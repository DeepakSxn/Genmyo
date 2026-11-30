import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { GuideStep } from "@/data/guidePages";

/* -------------------------------------------------------------------------- */
/* Reading progress — a hairline of gold that follows the reader's scroll.    */
/* -------------------------------------------------------------------------- */

export const ReadingProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold"
      style={{ scaleX }}
    />
  );
};

/* -------------------------------------------------------------------------- */
/* Sticky table of contents with a marker that follows the active section.    */
/* -------------------------------------------------------------------------- */

interface TocItem {
  id: string;
  label: string;
}

export const GuideToc = ({ items, title }: { items: TocItem[]; title: string }) => {
  const [active, setActive] = useState(items[0]?.id);
  const idsKey = items.map((i) => i.id).join("|");

  useEffect(() => {
    const els = idsKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    // Active = the last section whose top has passed 30% of the viewport.
    // Position-based (not intersection-based) so jumps via links or the
    // scrollbar always land on the right item.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [idsKey]);

  return (
    <nav aria-label={title} className="text-sm">
      <p className="mb-4 font-serif text-lg italic text-foreground/70">{title}</p>
      <ol className="relative space-y-0.5 border-l border-border">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="relative">
              {isActive && (
                <motion.span
                  layoutId="guide-toc-marker"
                  className="absolute -left-px top-0 h-full w-[2px] bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`block py-1.5 pl-4 leading-snug transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm ${
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

/* -------------------------------------------------------------------------- */
/* Step timeline — the connecting line fills with gold as the reader moves     */
/* through the steps (scroll-linked, so it answers the reader's own action).  */
/* -------------------------------------------------------------------------- */

export const StepTimeline = ({ steps }: { steps: GuideStep[] }) => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 28,
  });

  return (
    <ol ref={ref} className="relative mb-6 space-y-7">
      <span aria-hidden className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />
      <motion.span
        aria-hidden
        className="absolute left-[15px] top-2 bottom-2 w-px origin-top bg-gold"
        style={{ scaleY: fill }}
      />
      {steps.map((s, i) => (
        <li key={s.name} className="relative grid grid-cols-[32px_1fr] gap-5">
          <span
            aria-hidden
            className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-background font-serif text-base text-foreground"
          >
            {i + 1}
          </span>
          <div className="pt-0.5">
            <h3 className="mb-1.5 font-serif text-xl font-medium leading-snug text-foreground md:text-[1.4rem]">
              {s.name}
            </h3>
            <p className="leading-relaxed text-muted-foreground">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};
