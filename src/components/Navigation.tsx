import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { guidePaths } from "@/data/guidePages";
import { hubPaths } from "@/data/hubPages";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/inner-wellness", label: "Inner Wellness" },
  { to: "/offerings", label: "Offerings" },
  { to: "/organisations", label: "Organisations" },
  { to: "/partners", label: "Partners" },
  { to: "/for-good", label: "GenMyo for Good" },
] as const;

function hideMobileCta(pathname: string) {
  return pathname === "/join" || pathname === "/crisis" || pathname === "/for-good";
}

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  // Kept until each of these pages is restyled. The bar itself stays paper.
  const darkHero =
    location.pathname === "/linktree" ||
    guidePaths.includes(location.pathname) ||
    hubPaths.includes(location.pathname);

  const showSticky = !hideMobileCta(location.pathname);

  return (
    <>
      <nav
        data-site-nav
        {...(darkHero ? { "data-dark-hero": "true" } : {})}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="nav-bar">
          <Link to="/" className="nav-logo shrink-0" aria-label="GenMyo home">
            <Logo size={26} />
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? "page" : undefined}
                data-active={isActive(item.to) ? "true" : undefined}
                className={item.to === "/for-good" ? "nav-link nav-link-emphasis" : "nav-link"}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            <Link
              to="/join"
              data-cta-location="nav"
              className="nav-join v2-btn shrink-0 px-4 py-2 text-[13px] sm:px-5 sm:text-sm"
            >
              Begin my journey
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="nav-menu-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="site-menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isOpen &&
          createPortal(
            <div
              id="site-menu"
              className="fixed inset-x-0 bottom-0 z-[60] overflow-y-auto overscroll-contain bg-background px-[clamp(16px,3vw,32px)] py-2 text-foreground top-[var(--site-nav-h)] min-[1180px]:hidden"
            >
              <div className="mx-auto flex w-full max-w-[1120px] flex-col pb-8">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(item.to) ? "page" : undefined}
                    className={`flex h-12 items-center border-b border-line text-[15px] ${
                      item.to === "/for-good" ? "font-semibold text-clay-ink" : ""
                    } ${isActive(item.to) ? "font-medium text-ink" : "text-body"}`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/join"
                  data-cta-location="nav"
                  onClick={() => setIsOpen(false)}
                  className="v2-btn mt-5 w-full"
                >
                  Begin my journey
                </Link>
              </div>
            </div>,
            document.body
          )}
      </nav>

      {showSticky && (
        <div className="v2-mobile-cta">
          <Link to="/join" data-cta-location="mobile_sticky" className="v2-btn w-full">
            Begin my journey
          </Link>
        </div>
      )}
    </>
  );
};

export default Navigation;
