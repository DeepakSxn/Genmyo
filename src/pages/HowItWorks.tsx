import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import "./sitePages.css";

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": "https://www.genmyo.ai/how-it-works#howto",
  name: "How to begin with The Mirror Project by GenMyo",
  description: "Two small steps: share a few details, then continue the reflection on WhatsApp.",
  provider: { "@id": "https://www.genmyo.ai/#organization" },
  isPartOf: { "@id": "https://www.genmyo.ai/#website" },
  totalTime: "PT2M",
  step: [
    {
      "@type": "HowToStep",
      name: "My First Moment",
      text: "Share a few details on this site, then say hello on WhatsApp.",
      url: "https://www.genmyo.ai/join",
    },
    {
      "@type": "HowToStep",
      name: "Continue on WhatsApp",
      text: "The Mirror continues at your pace. There is no new app to install.",
      url: "https://www.genmyo.ai/join",
    },
  ],
};

const HowItWorks = () => {
  return (
    <Layout showFAQ={false}>
      <SEO
        title="How The Mirror Project Works"
        description="Two small steps. Share a few details, then continue on WhatsApp. No new app, and no message is written for you."
        jsonSchema={howToSchema}
      />
      <div className="sp">
        <header className="sp-head sp-wrap">
          <p className="v2-kicker">How it works</p>
          <h1>Two small steps.</h1>
          <p className="sp-lead">Details here. The conversation continues on WhatsApp.</p>
        </header>

        <section className="sp-block" aria-labelledby="howSteps">
          <div className="sp-wrap">
            <h2 id="howSteps" className="sr-only">
              The two steps
            </h2>
            <ol className="sp-steps">
              <li>
                <svg viewBox="0 0 160 120" aria-hidden="true">
                  <rect x="52" y="8" width="56" height="104" rx="10" fill="#f4ecdb" stroke="#1c1a16" strokeWidth="2" />
                  <rect x="64" y="22" width="32" height="6" rx="3" fill="#c2a053" />
                  <path d="M66 42h28M66 54h22M66 66h18" stroke="#5c564c" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <b>1. My First Moment</b>
                <span>A few details on this page, then say hello on WhatsApp. Nothing is written into the chat for you.</span>
              </li>
              <li>
                <svg viewBox="0 0 160 120" aria-hidden="true">
                  <path d="M30 58 L80 22 L130 58" fill="none" stroke="#1c1a16" strokeWidth="2" />
                  <rect x="42" y="56" width="76" height="52" rx="4" fill="#f4ecdb" stroke="#1c1a16" strokeWidth="2" />
                  <path d="M58 80h20M58 90h14" stroke="#c2a053" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <b>2. Continue</b>
                <span>Start with The Mirror, your 24x7 AI agent. After you sign up, Daily Reflection Cards can come if you choose them. Practices and people follow from there. No new app.</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="sp-block sp-final" aria-labelledby="howClose">
          <div className="sp-wrap">
            <div className="v2-ink-panel">
              <div>
                <h2 id="howClose">Begin with the first step.</h2>
                <p>Free to begin. GenMyo is not therapy, a diagnosis or an emergency service.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link to="/join" data-cta-location="how_it_works" className="v2-btn">
                  Begin my journey
                </Link>
                <Link to="/offerings#steps" className="v2-btn v2-btn-quiet">
                  See it with the four offerings
                </Link>
              </div>
            </div>
            <p className="sp-more sp-links">
              <Link to="/crisis">Crisis help</Link>
              {" · "}
              <Link to="/faq">More answers</Link>
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default HowItWorks;
