import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import Logo from "./Logo";

type FooterLink = { href: string; label: string; cta?: string };

const explore: FooterLink[] = [
  { href: "/", label: "Home" },
  { href: "/inner-wellness", label: "Inner Wellness" },
  { href: "/offerings", label: "Offerings" },
  { href: "/organisations", label: "Organisations" },
  { href: "/partners", label: "Partners" },
  { href: "/for-good", label: "GenMyo for Good" },
  { href: "/join", label: "Begin my journey", cta: "footer" },
];

const resources: FooterLink[] = [
  { href: "/guides", label: "Guides" },
  { href: "/blog", label: "Blog" },
  { href: "/100-conversations", label: "100 Conversations" },
  { href: "/quiz", label: "Quiz" },
  { href: "/stories", label: "Stories" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
  { href: "/founders-story", label: "Founder's story" },
  { href: "/team", label: "Team" },
  { href: "/philosophy", label: "Philosophy" },
];

const social = [
  { href: "https://www.instagram.com/genmyoai/", label: "Instagram", icon: Instagram },
  { href: "https://x.com/GenmyoAI", label: "X", icon: Twitter },
  { href: "https://www.linkedin.com/company/genmyo", label: "LinkedIn", icon: Linkedin },
];

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h4 className="v2-kicker mb-3">{title}</h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              to={link.href}
              data-cta-location={link.cta}
              className="text-sm text-foreground hover:underline hover:underline-offset-[3px]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-line bg-background text-body">
      <div className="mx-auto max-w-[1120px] px-5 py-10 md:px-8 md:py-12">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <Logo size={28} />
            <p className="mt-4 max-w-[28ch] font-serif text-xl font-medium leading-snug text-ink">
              Happiness is our purpose. Inner Wellness is the pathway and your journey. GenMyo is your guide.
            </p>
            <p className="mt-3 text-sm">
              GenMyō: Gen, across generations. Myō, to revive, rejuvenate, light up.{" "}
              <Link to="/founders-story" className="text-clay-ink hover:text-ink">
                Read the founder’s story
              </Link>
            </p>
            <a
              href="mailto:hello@genmyo.ai"
              className="mt-4 inline-block text-sm text-clay-ink hover:text-ink"
            >
              hello@genmyo.ai
            </a>
            <div className="mt-4 flex gap-4">
              {social.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-clay-ink hover:text-ink"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <FooterColumn title="Explore" links={explore} />
            <FooterColumn title="Resources" links={resources} />
          </div>
        </div>

        <div className="mt-8 space-y-1 border-t border-line pt-4 text-[13px] leading-relaxed">
          <p>
            For adults (18+). GenMyo is not therapy, a diagnosis or an emergency service.{" "}
            <Link to="/crisis" className="text-clay-ink hover:text-ink">
              Crisis help
            </Link>
            {" · "}
            <Link to="/privacy" className="text-clay-ink hover:text-ink">
              Privacy
            </Link>
            {" · "}
            <Link to="/terms" className="text-clay-ink hover:text-ink">
              Terms
            </Link>
          </p>
          <p>
            Free to begin. Reply STOP or DELETE on WhatsApp any time.
          </p>
          <p className="pt-2 text-muted-foreground">© {new Date().getFullYear()} GenMyo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
