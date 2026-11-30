import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter } from "lucide-react";

type FooterLink = { href: string; label: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/quiz", label: "Inner weather quiz" },
      { href: "/join", label: "Join" },
      { href: "/faq", label: "FAQ" },
      { href: "/philosophy", label: "Our philosophy" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/guides", label: "All guides" },
      { href: "/self-reflection-questions", label: "Self-reflection questions" },
      { href: "/alternatives", label: "Comparisons" },
      { href: "/overthinking", label: "Stop overthinking" },
      { href: "/how-to-start-journaling", label: "Start journaling" },
      { href: "/whatsapp-journaling", label: "WhatsApp journaling" },
      { href: "/emotional-check-in", label: "Emotional check-in" },
      { href: "/feeling-stuck", label: "Feeling stuck" },
      { href: "/guided-reflection", label: "Guided reflection" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/founders-story", label: "Founder's story" },
      { href: "/100-conversations", label: "100 Conversations" },
      { href: "/blog", label: "Blog" },
      { href: "/team", label: "Team" },
      { href: "/for-business", label: "For business" },
      { href: "/partners", label: "Partners" },
      { href: "/for-good", label: "GenMyo for Good" },
    ],
  },
];

const social = [
  { href: "https://www.instagram.com/genmyoai/", label: "Instagram", icon: Instagram },
  { href: "https://x.com/GenmyoAI", label: "X", icon: Twitter },
  { href: "https://www.linkedin.com/company/genmyo", label: "LinkedIn", icon: Linkedin },
];

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              to={link.href}
              className="text-sm leading-snug text-primary-foreground/70 transition-colors hover:text-primary-foreground"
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
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide px-6 py-16 md:px-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <h3 className="mb-4 font-serif text-3xl font-medium">GenMyo</h3>
            <p className="max-w-sm leading-relaxed text-primary-foreground/70">
              GenMyo is an inner wellness platform delivered through WhatsApp. The Mirror by GenMyo - a guided reflection to help you reconnect with yourself.
            </p>
            <a
              href="mailto:hello@genmyo.ai"
              className="mt-6 inline-block text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
            >
              hello@genmyo.ai
            </a>
            <div className="mt-5 flex gap-4">
              {social.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((column) => (
              <FooterColumn key={column.title} title={column.title} links={column.links} />
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/20 pt-8 md:flex-row">
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} GenMyo. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <Link to="/privacy" className="transition-colors hover:text-primary-foreground">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-primary-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
