import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import innerRun from "@/assets/inner-run.jpg";
import "./sitePages.css";

const DIMS = [
  ["Awareness", "What is driving my reaction?"],
  ["Equilibrium", "How do I respond when life changes?"],
  ["Agency", "What choices are available to me?"],
  ["Connection", "Do I make space to understand others?"],
  ["Purpose", "What makes my life meaningful?"],
] as const;

const STEPS = [
  ["01", "Awareness", "Understand thoughts, emotions and values."],
  ["02", "Intentional Living", "Bring awareness into everyday choices."],
  ["03", "Growth & Contribution", "Explore meaning, connection and positive contribution."],
] as const;

const InnerWellness = () => {
  return (
    <Layout showFAQ={false}>
      <SEO
        title="Understanding Inner Wellness"
        description="Happiness is our purpose. Inner Wellness is the pathway and your journey. GenMyo is your guide. Five questions to explore, not a score or a diagnosis."
      />
      <div className="sp">
        <header className="sp-head sp-wrap">
          <p className="v2-kicker">The journey within</p>
          <h1>Understanding Inner Wellness</h1>
          <p className="sp-lead">Happiness is our purpose. Inner Wellness is the pathway and your journey. GenMyo is your guide.</p>
        </header>

        <section className="sp-block" aria-labelledby="rethinkTitle">
          <div className="sp-wrap sp-editorial">
            <div className="sp-copy">
              <p className="v2-kicker">Rethinking happiness</p>
              <h2 id="rethinkTitle">What if happiness is something we can nurture, not something we have to chase?</h2>
              <p>
                Joy and difficulty are both part of life. Inner Wellness is not a demand to be positive, nor a substitute for mental or physical healthcare.
              </p>
            </div>
            <figure>
              <img className="sp-run" src={innerRun} alt="People exercising together outdoors" width="640" height="512" />
            </figure>
          </div>
        </section>

        <section className="sp-block" aria-labelledby="dimTitle">
          <div className="sp-wrap">
            <div className="sp-center" style={{ maxWidth: "760px", textAlign: "left", marginLeft: 0 }}>
              <p className="v2-kicker">The thinking behind GenMyō</p>
              <h2 id="dimTitle">Inner Wellness is a journey, not a score.</h2>
              <p className="sp-lead" style={{ marginLeft: 0 }}>
                Our proposed framework draws on self-understanding, balance, choice, connection and meaning. It is an invitation to explore life. It is not a clinical or diagnostic model.
              </p>
              <p className="sp-lead" style={{ marginLeft: 0 }}>
                It should not be transactional. It is built on continuous improvement, through navigating the highs and lows of our life journeys.
              </p>
            </div>
            <div className="sp-window">
              <div>
                <p className="v2-kicker">A Window Within · Five dimensions</p>
                <h3>Different questions. One inner world.</h3>
                <p>Notice your patterns and values, make room for change and choose what matters. None of this requires a number, streak or judgement.</p>
                <div className="sp-dims">
                  {DIMS.map(([name, question]) => (
                    <div className="sp-dim" key={name}>
                      <i aria-hidden="true" />
                      <b>{name}</b>
                      <span>{question}</span>
                    </div>
                  ))}
                </div>
              </div>
              <svg className="sp-orbit" viewBox="0 0 500 430" role="img" aria-label="Your inner world surrounded by Awareness, Equilibrium, Agency, Connection and Purpose">
                <circle cx="250" cy="215" r="174" fill="#f1eee5" />
                <circle cx="250" cy="215" r="138" fill="#f4ecdb" />
                <circle cx="250" cy="215" r="78" fill="#c2a053" />
                <g fontFamily="Cormorant Garamond, Georgia, serif" fontSize="27" fill="#1c1a16">
                  <text x="205" y="202">Your</text>
                  <text x="205" y="230">inner</text>
                  <text x="205" y="258">world</text>
                </g>
                <g fill="#fffdf9" stroke="#e9e1d4">
                  <rect x="115" y="25" width="120" height="30" rx="15" />
                  <rect x="360" y="118" width="132" height="30" rx="15" />
                  <rect x="320" y="378" width="120" height="30" rx="15" />
                  <rect x="20" y="335" width="140" height="30" rx="15" />
                  <rect x="8" y="168" width="120" height="30" rx="15" />
                </g>
                <g fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="#1c1a16">
                  <text x="132" y="45">AWARENESS</text>
                  <text x="376" y="138">EQUILIBRIUM</text>
                  <text x="348" y="398">AGENCY</text>
                  <text x="36" y="355">CONNECTION</text>
                  <text x="32" y="188">PURPOSE</text>
                </g>
              </svg>
            </div>
            <p className="sp-principle">
              <b>Design principle</b>
              <span>Humanistic psychology, meaning-centred thought and mindfulness inform the approach.</span>
            </p>
          </div>
        </section>

        <section className="sp-block" aria-labelledby="stepsTitle">
          <div className="sp-wrap">
            <div className="sp-center">
              <h2 id="stepsTitle">From within to the world around us</h2>
            </div>
            <div className="sp-tiles">
              {STEPS.map(([kicker, title, text]) => (
                <article className="sp-tile" key={kicker}>
                  <p className="v2-kicker">{kicker}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sp-block sp-final" aria-labelledby="wellClose">
          <div className="sp-wrap">
            <div className="v2-ink-panel">
              <div>
                <h2 id="wellClose">Inner Wellness Intelligence</h2>
                <p>AI-guided reflection, daily inspiration, mindfulness and human expertise, working together. You stay in control.</p>
              </div>
              <Link to="/offerings" className="v2-btn">
                See how the four offerings work together
              </Link>
            </div>
            <p className="sp-more">
              <Link to="/founders-story">Read the founding story</Link>
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default InnerWellness;
