import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type V2ButtonProps = {
  children: React.ReactNode;
  className?: string;
  /** Hairline border, no fill. */
  quiet?: boolean;
  to?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

/** Gold pill, or the quiet hairline button. `to` is an in-app route. */
export function V2Button({ children, className, quiet, to, href, type = "button", onClick }: V2ButtonProps) {
  const classes = cn("v2-btn", quiet && "v2-btn-quiet", className);

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
