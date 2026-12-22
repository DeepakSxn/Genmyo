import { cn } from "@/lib/utils";

type KickerProps = {
  children: React.ReactNode;
  className?: string;
};

/** Italic Cormorant label. Sentence case, the way the preview’s kickers read. */
export function Kicker({ children, className }: KickerProps) {
  return <p className={cn("v2-kicker", className)}>{children}</p>;
}
