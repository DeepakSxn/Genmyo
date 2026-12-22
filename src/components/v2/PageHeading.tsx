import { cn } from "@/lib/utils";
import { Kicker } from "./Kicker";

type PageHeadingProps = {
  title: string;
  kicker?: string;
  lede?: string;
  className?: string;
};

export function PageHeading({ title, kicker, lede, className }: PageHeadingProps) {
  return (
    <header className={cn("v2-page-heading", className)}>
      {kicker ? <Kicker>{kicker}</Kicker> : null}
      <h1>{title}</h1>
      {lede ? <p className="v2-lead">{lede}</p> : null}
    </header>
  );
}
