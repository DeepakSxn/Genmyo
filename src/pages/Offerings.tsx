import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { DiscArt } from "@/components/home/YourMoment";
import { OFFERINGS, type OfferingId } from "@/pages/homeContent";
import { getWhatsAppUrl } from "@/config/whatsapp";
import "./sitePages.css";

const WAYS: Record<OfferingId, [string, string]> = {
  mirror: [
    "Start with The Mirror",
    "Share what's on your mind with your Mirror, 24x7. Conversations get more personalised as you and The Mirror become more comfortable with each other.",
  ],
  cards: ["Daily Reflection Card", "A small card after you sign up, if you choose it."],
  practice: [
    "Guided Practices",
    "Ask for, or receive recommendations for, guided mindfulness practices (audio, video or human) aligned to who you are and your mood today.",
  ],
  human: ["Human Connections", "Get wisdom from the voice of experience. Reflect, and find answers from within."],
};

const JUMPS = [
  ["ways", "The four ways"],
  ["steps", "How it works"],
  ["membership", "Membership"],
  ["resources", "Resources"],
] as const;

function Soon() {
  return <span className="sp-soon">Coming soon</span>;
}

function Depth({ filled, label }: { filled: number; label: string }) {
  return (
    <p className="sp-incl" aria-label={label}>
      {[1, 2, 3].map((n) => (
        <i key={n} className={n <= filled ? "on" : undefined} />
      ))}
      <span>{label}</span>
    </p>
  );
}

const FAQS: { q: string; a: string }[] = [
  { q: "Is this therapy?", a: "No. GenMyo is not therapy, diagnosis or a crisis service." },
  { q: "Can I begin free?", a: "Yes. The Awareness membership needs no payment details." },
  {
    q: "Are human sessions free?",
    a: "No. Professional sessions are priced separately in every membership. An employer or sponsor may cover the cost.",
  },
  {
    q: "Will I be charged automatically later?",
    a: "No automatic billing is proposed. Terms and prices will be shared before any purchase.",
  },
  { q: "Can I control personalisation?", a: "Yes. You can review, correct and delete what is remembered." },
  {
    q: "Will my employer see my reflections?",
    a: "No. Individual reflections are kept apart from employer reporting. The controls for this are still to be validated.",
  },
  {
    q: "Will I receive daily messages?",
    a: "Only if you switch Daily Reflection cards on. You can stop them at any time.",
  },
  {
    q: "What has GenMyo learned so far?",
    a: "The 100 Conversations report describes 108 anonymised reflections collected from January to June 2026. Its main observation: thoughtful questions may help more than extra advice. It is GenMyo's own exploratory report, not independent clinical evidence.",
  },
];

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

const Offerings = () => {
  const whatsapp = getWhatsAppUrl();

  return (
    <Layout showFAQ={false}>
      <SEO
        title="Four ways to begin"
        description="The Mirror, Daily Reflections, Guided Practices and Human Connections. Free to begin. Nothing here is a subscription on sale."
      />
      <div className="sp">
        <header className="sp-head sp-wrap">
          <p className="v2-kicker">Four ways to begin</p>
          <h1>Life, in all its moments.</h1>
          <p className="sp-lead">Start with The Mirror, your 24x7 AI agent. Then Daily Reflection Cards, guided practices, and people when you want them.</p>
          <nav className="sp-onpage" aria-label="On this page">
            <span>On this page</span>
            {JUMPS.map(([id, label]) => (
              <button key={id} type="button" onClick={() => scrollToId(id)}>
                {label}
              </button>
            ))}
          </nav>
        </header>

        <section className="sp-block" id="ways" aria-label="The four offerings">
          <div className="sp-wrap">
            <div className="sp-doors">
              {OFFERINGS.map((item) => (
                <article className={`sp-door t-${item.tone}`} key={item.id}>
                  <Link
                    to={`/?try=${item.id}#moment`}
                    className="sp-door-main"
                    aria-label={`Begin My Moment: ${item.name}`}
                  >
                    <span className="sp-disc">
                      <b>{item.name}</b>
                    </span>
                    <DiscArt id={item.id} />
                    <h3>{WAYS[item.id][0]}</h3>
                    <p>{WAYS[item.id][1]}</p>
                    <span className="v2-btn">Begin My Moment</span>
                  </Link>
                  <a className="sp-wa" href={whatsapp}>
                    or do this on WhatsApp
                  </a>
                </article>
              ))}
            </div>
            <div className="sp-jdt">
              <p>
                <b>Not sure? Just do this.</b>
                Start with The Mirror. You can engage at will, 24x7. After you sign up, Daily Reflection Cards can come if you switch them on.
              </p>
              <Link to="/#moment" className="v2-btn">
                Find my moment
              </Link>
            </div>
          </div>
        </section>

        <section className="sp-block" id="steps" aria-labelledby="expHow">
          <div className="sp-wrap">
            <div className="sp-center">
              <p className="v2-kicker">How it works</p>
              <h2 id="expHow">Two small steps.</h2>
            </div>
            <ol className="sp-steps">
              <li>
                <StepPhone />
                <b>1. My First Moment</b>
                <span>Three short steps, then say hello on WhatsApp.</span>
              </li>
              <li>
                <StepHome />
                <b>2. Continue</b>
                <span>At your own pace. No new app required.</span>
              </li>
            </ol>
            <p className="sp-more">
              <Link to="/how-it-works">Read the two steps on their own page</Link>
            </p>
          </div>
        </section>

        <section className="sp-block" id="membership" aria-labelledby="memTitle">
          <div className="sp-wrap">
            <div className="sp-center">
              <p className="v2-kicker">Membership</p>
              <h2 id="memTitle">Free to begin. Freedom to grow.</h2>
              <p className="sp-lead">We believe in Inner Wellness for all, and in positive impact. We care.</p>
              <p className="sp-lead">Three depths of support. Each one includes everything in the one before it.</p>
            </div>
            <div className="sp-plans">
              <article className="sp-plan">
                <p className="v2-kicker">Begin here</p>
                <h3>Awareness</h3>
                <p className="sp-tag">Understand yourself.</p>
                <Depth filled={1} label="The foundation of every membership" />
                <h4>Free to begin</h4>
                <ul>
                  <li>Situational AI Mirror conversations</li>
                  <li>Daily reflection cards and essential mindfulness samples</li>
                  <li>Explore mentors and guides; sessions separately paid</li>
                </ul>
                <Link to="/join" data-cta-location="offerings" className="v2-btn">
                  Begin my journey
                </Link>
              </article>

              <article className="sp-plan pick">
                <span className="sp-badge">Recommended</span>
                <p className="v2-kicker">Freemium</p>
                <h3>Intentional Living</h3>
                <p className="sp-tag">Live more consciously.</p>
                <Depth filled={2} label="Includes everything in Awareness" />
                <h4>Free to start</h4>
                <p className="sp-price">Complimentary</p>
                <p className="sp-plus">Everything in Awareness, plus:</p>
                <ul>
                  <li>Connect experiences with permission</li>
                  <li>Personalised reflections and practices</li>
                  <li>
                    My Inner Compass: themes and values
                    <Soon />
                  </li>
                  <li>
                    Structured Inner Wellness journeys
                    <Soon />
                  </li>
                </ul>
                <Link to="/join" data-cta-location="offerings" className="v2-btn">
                  Begin my journey
                </Link>
              </article>

              <article className="sp-plan">
                <p className="v2-kicker">Future membership · coming soon</p>
                <h3>Growth & Contribution</h3>
                <p className="sp-tag">Grow within. Give beyond.</p>
                <Depth filled={3} label="Includes everything in Awareness and Intentional Living" />
                <h4>A deeper journey</h4>
                <p className="sp-plus">Everything in Intentional Living, plus:</p>
                <ul>
                  <li>Adaptive longitudinal reflection</li>
                  <li>My Evolving Self: personal aspirations and reviews</li>
                  <li>Coordinated practices and optional paid human guidance</li>
                  <li>Future preferential professional session rates</li>
                </ul>
                <p className="sp-plus">Your membership helps fund a place for someone who can't pay.</p>
                <a className="v2-btn v2-btn-quiet" href="mailto:hello@genmyo.ai?subject=Growth%20and%20Contribution%20interest">
                  Express interest by email
                </a>
              </article>
            </div>
            <p className="sp-notice">
              Begin free. Future memberships are previews, not subscriptions on sale, and nothing renews automatically. Professional human sessions are always paid separately.
            </p>
          </div>
        </section>

        <section className="sp-block" id="resources" aria-labelledby="resTitle">
          <div className="sp-wrap">
            <div className="sp-center">
              <p className="v2-kicker">Resources</p>
              <h2 id="resTitle">A little more understanding.</h2>
            </div>
            <div className="sp-tiles">
              <article className="sp-tile">
                <h3>100 Conversations</h3>
                <p>What GenMyo's own report found.</p>
                <Link className="text-clay-ink underline underline-offset-[3px]" to="/100-conversations">Read</Link>
              </article>
              <article className="sp-tile">
                <h3>The GenMyo Journal</h3>
                <p>Articles on reflection and growth.</p>
                <Link className="text-clay-ink underline underline-offset-[3px]" to="/blog">Read</Link>
              </article>
              <article className="sp-tile">
                <h3>Educational guides</h3>
                <p>Overthinking, journaling, feeling stuck.</p>
                <Link className="text-clay-ink underline underline-offset-[3px]" to="/guides">Read</Link>
              </article>
            </div>
            <div className="sp-faq-grid">
              <div>
                <p className="v2-kicker">Good to know</p>
                <h3 className="font-serif text-2xl text-ink">Questions people ask</h3>
                <p className="sp-links" style={{ marginTop: 12, fontSize: 14, color: "hsl(var(--body))" }}>
                  In immediate danger? Contact local emergency services. <Link to="/crisis">Crisis help</Link>
                  {" · "}
                  <Link to="/privacy">Privacy</Link>
                  {" · "}
                  <Link to="/terms">Terms</Link>
                  {" · "}
                  <a href="mailto:hello@genmyo.ai">hello@genmyo.ai</a>
                </p>
              </div>
              <div className="sp-faq">
                {FAQS.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sp-block sp-final" aria-labelledby="humanClose">
          <div className="sp-wrap">
            <div className="v2-ink-panel">
              <div>
                <h2 id="humanClose">Human support, on your terms</h2>
                <p>Professional human sessions are paid separately in every membership. Employers may fund them under a contract.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link to="/?try=human#moment" className="v2-btn">
                  Explore human support
                </Link>
                <Link to="/partners" className="v2-btn v2-btn-quiet">
                  Meet the guides and partners
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

function StepPhone() {
  return (
    <svg className="art" viewBox="0 0 160 104" aria-hidden="true">
      <defs>
        <filter id="offerings-sketch" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#offerings-sketch)">
        <path className="wash" d="M82 8c30-2 50 18 48 44S106 97 80 96 32 77 33 51 54 10 82 8z" />
        <rect className="paper" x="60" y="10" width="44" height="82" rx="9" />
        <path d="M76 18h12M76 85h12" />
        <path d="M69 28h20a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H77l-6 5 1-5h-3a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" />
        <path className="dots" d="M73 36h.5M79 36h.5M85 36h.5" />
        <path className="tint" d="M76 54h20a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-3l1 5-6-5H76a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" />
        <path d="M78 60h16M78 65h10" />
        <path d="M104 50c7 1 10 5 9 10M104 62c6 1 8 4 7 9M104 74c5 1 6 4 5 8M60 58c-8 3-11 11-9 21 2 8 8 13 15 15" />
        <path d="M126 18v9M121.500 22.500h9M38 26v7M34.500 29.500h7" />
      </g>
    </svg>
  );
}

function StepHome() {
  return (
    <svg className="art" viewBox="0 0 160 104" aria-hidden="true">
      <g filter="url(#offerings-sketch)">
        <path className="wash" d="M80 6c34-2 62 16 60 44S112 97 78 96 16 80 17 52 46 8 80 6z" />
        <path className="paper" d="M30 20h100q6 0 6 6v58q0 6-6 6H30q-6 0-6-6V26q0-6 6-6z" />
        <path d="M24 34h112" />
        <path className="dots" d="M32 27h.5M38 27h.5M44 27h.5" />
        <circle className="tint" cx="46" cy="52" r="8" />
        <path d="M62 48h30M62 56h20" />
        <path d="M36 80c10-12 18-2 28-11s16-1 26-10 16-5 24-9" />
        <rect x="104" y="42" width="22" height="14" rx="7" />
      </g>
    </svg>
  );
}

export default Offerings;
