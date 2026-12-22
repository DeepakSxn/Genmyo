import { cn } from "@/lib/utils";

type InkPanelProps = {
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

/** One ink closing panel: dark ground, cream text, gold-light heading. */
export function InkPanel({ title, children, actions, className }: InkPanelProps) {
  return (
    <section className={cn("v2-ink-panel", className)}>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      {actions ? <div className="flex flex-none flex-wrap gap-2.5">{actions}</div> : null}
    </section>
  );
}
