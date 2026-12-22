import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import YourMoment, { type MomentHandle } from "@/components/home/YourMoment";
import { trackCTAView } from "@/lib/analytics";
import heroMountains from "@/assets/hero-mountains.jpg";
import heroYoga from "@/assets/hero-yoga.jpg";
import humanDrill from "@/assets/human-drill.jpg";
import humanWalk from "@/assets/human-walk.jpg";
import {
  BEGIN_AIMS,
  FAQS,
  FOR_YOU_ITEMS,
  ASK_MIRROR,
  GUIDES,
  OFFERINGS,
  PURPOSE_LINES,
  STAGES,
  START_PATH,
  TOWARDS_AIMS,
  WEEK_ONE,
  type OfferingId,
} from "@/pages/homeContent";
import "./home.css";

const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.genmyo.ai/#organization",
      name: "GenMyo",
      alternateName: ["GenMyō", "The Mirror Project by GenMyo"],
      url: "https://www.genmyo.ai/",
      logo: { "@type": "ImageObject", url: "https://www.genmyo.ai/favicon.png" },
      description:
        "GenMyo is an inner wellness platform delivered through WhatsApp. Its core experience, The Mirror Project, is an AI-guided reflection. Not therapy, not a crisis service.",
      email: "hello@genmyo.ai",
      foundingDate: "2025",
      founder: { "@type": "Person", name: "Rajit Punshi", url: "https://www.genmyo.ai/founders-story" },
      sameAs: [
        "https://www.linkedin.com/company/genmyo",
        "https://www.instagram.com/genmyoai/",
        "https://x.com/GenmyoAI",
      ],
      knowsAbout: ["inner wellness", "guided reflection", "self-awareness", "emotional check-in", "inner alignment", "clarity"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.genmyo.ai/#website",
      url: "https://www.genmyo.ai/",
      name: "GenMyo",
      publisher: { "@id": "https://www.genmyo.ai/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": "https://www.genmyo.ai/#mirror-project",
      name: "The Mirror Project",
      alternateName: "The Mirror Project by GenMyo",
      provider: { "@id": "https://www.genmyo.ai/#organization" },
      serviceType: "Inner wellness - guided reflection",
      description:
        "A free guided reflection of about two minutes, delivered entirely through WhatsApp. The Mirror Project by GenMyo asks a short sequence of honest questions to support self-awareness, clarity, and reconnection with yourself. It is not therapy, not a meditation library, and not a crisis service.",
      areaServed: "Worldwide",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: "https://www.genmyo.ai/join",
      },
    },
  ],
};

const CX = 520;
const CY = 300;
const RING = 215;
const ANGLES = [-126, -54, 18, 90, 162];

function ringPoint(deg: number, radius = RING) {
  const rad = (deg * Math.PI) / 180;
  return [CX + radius * Math.cos(rad), CY + radius * Math.sin(rad)];
}

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function isOffering(value: string | null): value is OfferingId {
  return value === "mirror" || value === "cards" || value === "practice" || value === "human";
}

const Index = () => {
  const momentRef = useRef<MomentHandle>(null);
  const location = useLocation();

  useEffect(() => {
    trackCTAView("homepage", "/");
  }, []);

  useEffect(() => {
    const id = new URLSearchParams(location.search).get("try");
    if (isOffering(id)) momentRef.current?.open(id);
  }, [location.search]);

  function openSample(id: OfferingId) {
    momentRef.current?.open(id);
    scrollToId("moment");
  }

  const arcs = ANGLES.map((angle) => {
    const [x1, y1] = ringPoint(angle + 13);
    const [x2, y2] = ringPoint(angle + 72 - 15);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${RING} ${RING} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }).join(" ");

  return (
    <Layout showFAQ={false}>
      <SEO
        title="AI Guided Reflection on WhatsApp - The Mirror Project by GenMyo"
        description="Feeling stuck or overwhelmed? The Mirror Project is a free 2-minute guided reflection that runs entirely inside WhatsApp. No app, no feed, no advice. Just one honest question at a time."
        jsonSchema={homepageSchema}
      />
      <div className="home">
        <section className="hm-hero" aria-labelledby="heroTitle">
          <div className="hm-wrap hm-hero-grid">
            <div className="hm-hero-copy">
              <p className="hm-kicker">Life, in all its moments</p>
              <h1 id="heroTitle">
                Understand yourself.
                <br />
                Transform how you live.
              </h1>
              <p className="hm-lede">For the things on your mind. And the possibilities ahead.</p>
              <div className="hm-row">
                <button type="button" className="v2-btn" onClick={() => scrollToId("foryou")}>
                  For individuals
                </button>
                <Link to="/organisations" className="v2-btn v2-btn-quiet">
                  For organisations
                </Link>
              </div>
              <p className="hm-hero-note">No sign-up to try. It all continues on WhatsApp.</p>
            </div>
            <div className="hm-hero-visual">
              <div className="hm-hero-photos">
                <img className="hm-hero-photo" src={heroMountains} alt="People sitting on a rock looking out at green mountains" width="640" height="640" />
                <img className="hm-hero-inset" src={heroYoga} alt="A person meditating on a wooden floor" width="320" height="320" />
              </div>
            </div>
          </div>
          <aside className="hm-wrap hm-name" aria-labelledby="nameTitle">
            <p className="hm-kicker" id="nameTitle">What GenMyo means</p>
            <p>
              <b>Gen</b>
              <span>across generations</span>
            </p>
            <p>
              <b>Myō</b>
              <span>to revive, rejuvenate, light up</span>
            </p>
            <Link to="/founders-story">Read the founder’s story</Link>
          </aside>
        </section>

        <section className="hm-section" id="foryou" aria-labelledby="youTitle">
          <div className="hm-wrap hm-work">
            <div>
              <p className="hm-kicker">For you</p>
              <h2 id="youTitle">A space that is yours, in the chat you already use.</h2>
              <p className="hm-lead">
                Start with your 24x7 Mirror, an AI agent you can talk to at any hour. Then a Daily Reflection Card, audio and video mindfulness practices, your Life Journey’s Journal, and My GenMyo to keep it all in view. Free to begin.
              </p>
              <p className="hm-kicker">Ask The Mirror for</p>
              <ul className="hm-ask">
                {ASK_MIRROR.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="hm-row">
                <Link to="/join" data-cta-location="for_you" className="v2-btn">
                  Begin my journey
                </Link>
                <Link to="/offerings" className="v2-btn v2-btn-quiet">
                  See the four offerings
                </Link>
              </div>
            </div>
            <div>
              <p className="hm-kicker">What you get</p>
              <ul className="hm-work-list">
                {FOR_YOU_ITEMS.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}</b>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="hm-section" id="moment" aria-labelledby="momentTitle">
          <div className="hm-head hm-wrap">
            <p className="hm-kicker">Your Moment</p>
            <h2 id="momentTitle">Start with what's on your mind.</h2>
            <p className="hm-lead">
              Start with The Mirror, your 24x7 AI agent. You can engage whenever you want. The other three ways sit around that start.
            </p>
            <p className="hm-mini">
              Available in a personalised way for you once you <Link to="/join">sign in</Link>.
            </p>
          </div>
          <YourMoment ref={momentRef} />
          <div className="hm-wrap">
            <ol className="hm-start">
              {START_PATH.map((step, index) => (
                <li key={step.title}>
                  <span>{index + 1}</span>
                  <div>
                    <b>{step.title}</b>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="hm-jdt">
              <div>
                <b>Not sure? Just do this.</b>
                <p>Begin with The Mirror. Sign up, say hello on WhatsApp, and engage whenever you want.</p>
              </div>
              <Link to="/join" data-cta-location="just_do_this" className="v2-btn">
                Begin my journey
              </Link>
            </aside>
          </div>
        </section>

        <section className="hm-section" id="human" aria-labelledby="humanTitle">
          <div className="hm-wrap hm-human">
            <div className="hm-human-photos">
              <figure className="hm-print hm-print-hands">
                <img src={humanDrill} alt="Hands stacked together, one person holding a drill" width="300" height="460" loading="lazy" />
              </figure>
              <figure className="hm-print hm-print-walk">
                <img src={humanWalk} alt="Two people walking down a sunlit street" width="300" height="460" loading="lazy" />
              </figure>
            </div>
            <div>
              <p className="hm-kicker">Human Connections</p>
              <h2 id="humanTitle">Share with, and hear from, the voice of experience.</h2>
              <p className="hm-lead">
                Human Connections are available when you want a person, or when The Mirror proposes one. A mindfulness guide and a mentor are different. One leads a practice. The other talks through life and work with you.
              </p>
              <ul className="hm-work-list">
                {GUIDES.map((guide) => (
                  <li key={guide.name}>
                    <b>{guide.name}</b>
                    <span>{guide.does}</span>
                  </li>
                ))}
              </ul>
              <div className="hm-row">
                <Link to="/partners" className="v2-btn">
                  Meet the kinds of guide
                </Link>
                <button type="button" className="v2-btn v2-btn-quiet" onClick={() => openSample("human")}>
                  See how it works
                </button>
              </div>
              <p className="hm-mini" style={{ textAlign: "left", marginTop: 14 }}>
                Ask at any hour; meet at a time you agree. Sessions are optional, non-clinical and paid separately. Photographs are illustrative.
              </p>
              <p className="hm-mini" style={{ textAlign: "left", fontStyle: "italic" }}>
                These describe the kinds of guide you can ask for. They are not profiles of named people, and nothing on this page books a session.
              </p>
            </div>
          </div>
        </section>

        <section className="hm-section" id="morning" aria-labelledby="mcTitle">
          <div className="hm-wrap hm-morning">
            <div>
              <p className="hm-kicker">Daily Reflection Card</p>
              <h2 id="mcTitle">A small card, every morning.</h2>
              <p className="hm-lead">
                Home truths and humanistic principles: one thought, one question, one small thing to try. After you sign up, you can switch Daily Reflection Cards on. They come on WhatsApp only if you choose them.
              </p>
              <div className="hm-row">
                <Link to="/join" data-cta-location="morning_card" className="v2-btn">
                  Begin my journey
                </Link>
                <button type="button" className="v2-btn v2-btn-quiet" onClick={() => openSample("cards")}>
                  Try a reflection
                </button>
              </div>
              <p className="hm-mini" style={{ textAlign: "left" }}>
                A sample card.
              </p>
            </div>
            <article className="hm-dcard" aria-label={`Morning card preview: ${WEEK_ONE.title}`}>
              <span className="hm-pill">GENMYŌ DAILY</span>
              <p className="hm-week">WEEK {WEEK_ONE.week}</p>
              <h3>{WEEK_ONE.title}</h3>
              <p className="hm-sub">{WEEK_ONE.sub}</p>
              <p className="hm-label">REFLECTION</p>
              <p className="hm-reflect">{WEEK_ONE.reflection}</p>
            </article>
          </div>
        </section>

        <section className="hm-section" id="journey" aria-labelledby="jTitle">
          <div className="hm-wrap">
            <div className="hm-head">
              <p className="hm-kicker">Your journey</p>
              <h2 id="jTitle">From seeking to contributing, one moment at a time.</h2>
              <p className="hm-lead">
                Continuous learning. It never stops. Through reflections, practices, audio and video, the four offerings travel with you, shaped to who you are and your mood.
              </p>
            </div>
            <div className="hm-cycle">
              <svg className="hm-cycle-ring" viewBox="0 0 1040 700" aria-hidden="true" focusable="false">
                <circle className="track" cx={CX} cy={CY} r={RING} />
                <path className="arcs" d={arcs} />
              </svg>
              <div className="hm-cycle-core">
                <p className="hm-kicker">With you at every stage</p>
                <ul className="hm-core-discs" aria-label="The four offerings">
                  {OFFERINGS.map((item) => (
                    <li key={item.id} className={`hm-t-${item.tone}`}>
                      <span className="hm-disc">
                        <b>{item.name}</b>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <ol className="hm-cycle-steps" aria-label="The five stages of the journey">
                {STAGES.map((stage, index) => {
                  const [x, y] = ringPoint(ANGLES[index]);
                  const offer = OFFERINGS.find((item) => item.id === stage.offering);
                  return (
                    <li
                      key={stage.name}
                      className={`hm-cs hm-cs-${index + 1}`}
                      style={{ ["--x" as string]: `${(x / 1040) * 100}%`, ["--y" as string]: `${(y / 700) * 100}%` }}
                    >
                      <span className="hm-cs-dot" aria-hidden="true">
                        {index + 1}
                      </span>
                      <div className="hm-cs-text">
                        <h3>{stage.name}</h3>
                        <p className="hm-cs-verb">{stage.verb}</p>
                        <p>{stage.text}</p>
                        {offer ? <p className="hm-cs-off">Often here: {offer.name}</p> : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="hm-cycle-loop">Then round again: each contribution opens a new question.</p>
            </div>
            <div className="hm-aims">
              <div>
                <p className="hm-kicker">Where many people begin</p>
                <ul>
                  {BEGIN_AIMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <span className="hm-aims-arrow" aria-hidden="true" />
              <div>
                <p className="hm-kicker">What the journey works towards</p>
                <ul>
                  {TOWARDS_AIMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="hm-aim-line">
              The aim: a more aware, balanced and purposeful you, with a ripple that reaches the people around you.
            </p>
            <p className="hm-mini">Aims, not promises. GenMyo is not therapy or medical care.</p>
          </div>
        </section>

        <section className="hm-section" id="approach" aria-labelledby="apTitle">
          <div className="hm-wrap">
            <div className="hm-head">
              <p className="hm-kicker">Our philosophy</p>
              <h2 id="apTitle">Human first. Technology second.</h2>
            </div>
            <div className="hm-creed">
              <div>
                <h3>Start exactly where you are</h3>
                <p>No clear goal needed. Curiosity is enough.</p>
              </div>
              <div>
                <h3>You choose</h3>
                <p>What to share, and how to engage.</p>
              </div>
              <div>
                <h3>Private by design</h3>
                <p>
                  Read the <Link to="/privacy">privacy policy</Link> before you share.
                </p>
              </div>
            </div>
            <p className="hm-mini">
              <Link className="hm-more" to="/philosophy">
                Read the philosophy
              </Link>
              {" · "}
              <Link className="hm-more" to="/founders-story">
                Read the founder’s story
              </Link>
            </p>
          </div>
        </section>

        <section className="hm-section" id="faq" aria-labelledby="faqTitle">
          <div className="hm-wrap hm-faq-grid">
            <div>
              <p className="hm-kicker">Good to know</p>
              <h2 id="faqTitle">A few things you might wonder.</h2>
            </div>
            <div className="hm-faq">
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>
                    {item.a}{" "}
                    {item.crisis ? (
                      <Link to="/crisis">If you are in crisis, get help here.</Link>
                    ) : null}
                    {item.faq ? (
                      <>
                        {" "}
                        <Link to="/faq">More answers</Link>
                      </>
                    ) : null}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section" aria-labelledby="goodHomeTitle">
          <div className="hm-wrap hm-good">
            <div>
              <p className="hm-kicker">GenMyo for Good</p>
              <h2 id="goodHomeTitle">When we change within, good can travel further.</h2>
              <p className="hm-lead">
                Our ambition is to make inner wellness accessible and create meaningful human and societal impact.
              </p>
            </div>
            <div>
              <Link to="/for-good" className="v2-btn v2-btn-quiet">
                Explore GenMyo for Good
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-final" aria-labelledby="finalTitle">
          <div className="hm-wrap">
            <div className="v2-ink-panel">
              <div>
                <h2 id="finalTitle">There is more within you than you realise.</h2>
                <p className="hm-purpose">
                  {PURPOSE_LINES.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
                <p>Begin with The Mirror. Free to begin.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link to="/join" data-cta-location="final_cta" className="v2-btn">
                  Begin my journey
                </Link>
                <Link to="/offerings#membership" className="v2-btn v2-btn-quiet">
                  Explore membership
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
