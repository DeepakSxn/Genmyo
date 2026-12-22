import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import goodStrawberries from "@/assets/good-strawberries.jpg";
import goodHands from "@/assets/good-hands.jpg";
import goodSneakers from "@/assets/good-sneakers.jpg";
import goodWalk from "@/assets/good-walk.jpg";
import goodGame from "@/assets/good-game.jpg";
import goodLaptop from "@/assets/good-laptop.jpg";
import "./sitePages.css";
import "./orgPages.css";

const MAIL = "mailto:hello@genmyo.ai";

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function money(value: number) {
  return `US$${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

function Calculator() {
  const [revenue, setRevenue] = useState("1000000");
  const [share, setShare] = useState("1");
  const [cost, setCost] = useState("12");
  const r = Number(revenue);
  const s = Number(share);
  const c = Number(cost);
  const valid = revenue !== "" && share !== "" && cost !== "" && r >= 0 && s >= 0 && s <= 100 && c >= 1;
  const funds = valid ? (r * s) / 100 : null;
  const places = funds != null ? Math.floor(funds / c) : null;

  return (
    <div className="sp-calc">
      <div>
        <label htmlFor="goodRevenue">Annual revenue (USD)</label>
        <input id="goodRevenue" type="number" min={0} max={1000000000} step={10000} value={revenue} onChange={(e) => setRevenue(e.target.value)} />
        <label htmlFor="goodShare">Illustrative allocation (%)</label>
        <input id="goodShare" type="number" min={0} max={100} step={0.1} value={share} onChange={(e) => setShare(e.target.value)} />
        <label htmlFor="goodCost">Assumed annual cost per place (USD)</label>
        <input id="goodCost" type="number" min={1} max={1000000} step={1} value={cost} onChange={(e) => setCost(e.target.value)} />
        <div className="sp-result" aria-live="polite">
          <div><strong>{funds == null ? "—" : money(funds)}</strong><span>Illustrative funding</span></div>
          <div><strong>{places == null ? "—" : places.toLocaleString("en-US")}</strong><span>Potential annual places</span></div>
        </div>
      </div>
    </div>
  );
}

const SCALE = [
  ["Prove", "Thousands of lives", "Validate activation, retention, safety, willingness to pay and initial outcomes."],
  ["Scale", "Millions of lives", "Replicate viable distribution through employers, community partners and localised digital delivery."],
  ["Transform", "Across societies", "Expand only where affordability, delivery capacity and independently evaluated outcomes support it."],
] as const;

const POSSIBLE = [
  ["AI-assisted delivery", "Personalised reflection without requiring a human for every interaction. Cost and safety still need validation at volume."],
  ["Familiar channels", "WhatsApp-first access reduces new-app friction. Connectivity and platform dependence remain constraints."],
  ["Multiple routes to reach", "Direct membership, employers and community partners can support repeatable distribution."],
  ["Local relevance", "Develop multilingual and culturally appropriate experiences with local partners."],
  ["Human depth", "Optional guides complement digital experiences, subject to capacity and affordability."],
] as const;

const FLOW = [
  ["01", "Access", "Familiar WhatsApp-first experiences and a free starting point."],
  ["02", "Practice", "The Mirror, daily reflections, guided practices and optional human guidance."],
  ["03", "Inner capacity", "Explore awareness, equilibrium, agency, connection and purpose."],
  ["04", "Everyday choices", "Apply insights to relationships, work and personal decisions."],
  ["05", "Collective good", "Explore whether individual changes translate into stronger connections and contribution."],
] as const;

const MEASURES = [
  ["What", "Voluntary wellbeing, agency and connection measures at baseline and follow-up."],
  ["Who", "Adults reached, access barriers and inclusion, using voluntary demographic information."],
  ["How much", "Reach, meaningful engagement, 30- and 90-day retention and magnitude of change."],
  ["Contribution", "Explore what would have happened without GenMyo through suitable comparison designs."],
  ["Risk", "Monitor adverse experiences, complaints, drop-off, escalation quality and privacy."],
] as const;

const THESIS = [
  ["Scalable distribution", "Familiar digital channels and AI-assisted reflection can reduce access friction, subject to safety and delivery validation."],
  ["Commercial sustainability", "Test willingness to pay, retention and unit economics alongside sponsored access."],
  ["Additionality", "Impact capital could accelerate localisation, accessibility, community pilots, guide vetting and independent evaluation."],
] as const;

const SDGS = [
  ["SDG 3 · Well-being", "Promoting everyday wellbeing."],
  ["SDG 8 · Decent work", "Supporting healthier workplace experiences."],
  ["SDG 10 · Reduced inequalities", "Exploring affordable and sponsored access."],
  ["SDG 17 · Partnerships", "Working with community organisations and funders."],
] as const;

const TRUST = [
  ["Responsible AI and human support", "Non-clinical. Not therapy, diagnosis or crisis care. Safety screening, escalation and practitioner credentials need validation before wider deployment."],
  ["Privacy and dignity", "Voluntary participation and measurement. Funders should receive aggregate reporting only, with small groups suppressed and no private reflections shared."],
  ["Accountability", "Establish complaints channels, review unintended harms and publish transparent pilot findings before scaling."],
] as const;

const ForGood = () => (
  <Layout showFAQ={false}>
    <SEO
      title="GenMyo for Good"
      description="When people understand themselves better, good can travel further. Cited context from WHO and ITU, and ambitions labelled as aspirations, not results."
      canonical="/for-good"
    />
    <div className="sp">
      <section className="sp-wrap sp-good-hero" aria-labelledby="good-title">
        <div>
          <p className="v2-kicker">GenMyo for Good · Inner transformation. Collective impact.</p>
          <h1 id="good-title">Change within.<br /><em>Change the world around us.</em></h1>
          <p className="sp-lead" style={{ marginLeft: 0 }}>
            When people understand themselves better, they can live with greater intention, connect more deeply and contribute more meaningfully. We want that possibility to be accessible to everyone.
          </p>
          <div className="sp-actions" style={{ justifyContent: "flex-start" }}>
            <button type="button" className="v2-btn" onClick={() => scrollToId("good-vision")}>Explore our impact vision</button>
            <button type="button" className="v2-btn v2-btn-quiet" onClick={() => scrollToId("good-partner")}>Partner with us</button>
          </div>
        </div>
        <figure>
          <img className="sp-photo sp-good-top" src={goodStrawberries} alt="People loading boxes of strawberries onto a truck" width="640" height="512" />
          <figcaption className="sp-caption">Illustrative photograph, not a beneficiary.</figcaption>
        </figure>
      </section>

      <section className="sp-block" id="good-vision">
        <div className="sp-wrap sp-editorial">
          <div>
            <p className="v2-kicker">The opportunity</p>
            <h2 className="font-serif text-4xl font-medium text-ink">Inner wellness should not be a privilege.</h2>
            <p>Life brings uncertainty, pressure and transitions. Cost, stigma and unfamiliar technology can make support harder to access. GenMyo offers a non-clinical starting point for everyday reflection, guided practice and optional human connection.</p>
            <p>The opportunity is to make everyday reflection and connection easier to access, without positioning GenMyo as treatment.</p>
          </div>
          <figure>
            <img className="sp-good-hands" src={goodHands} alt="An adult hand holding a child's hand" width="640" height="512" />
            <figcaption className="sp-caption">Illustrative photograph, not a beneficiary.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap sp-band">
          <p className="v2-kicker">The need and the reach</p>
          <h2 className="font-serif text-3xl">A global challenge. A digital opportunity.</h2>
          <div className="sp-stats">
            <article>
              <strong>1 in 6</strong>
              <h3>People report loneliness globally</h3>
              <p>Connection matters across generations.</p>
              <p><a href="https://www.who.int/news-room/questions-and-answers/item/social-connection" target="_blank" rel="noopener noreferrer">WHO · 2025</a></p>
            </article>
            <article>
              <strong>17.4%</strong>
              <h3>Young adults aged 18–29 report loneliness</h3>
              <p>A relevant adult audience for GenMyo.</p>
              <p><a href="https://www.paho.org/sites/default/files/2025-08/9789240112360-eng.pdf#page=44" target="_blank" rel="noopener noreferrer">WHO report · 2025</a></p>
            </article>
            <article>
              <strong>6.3bn</strong>
              <h3>People online worldwide</h3>
              <p>76% of the global population in 2026.</p>
              <p><a href="https://www.itu.int/ff2026/" target="_blank" rel="noopener noreferrer">ITU · 2026</a></p>
            </article>
          </div>
          <div className="sp-ineq">
            <h3>Access and inequality matter</h3>
            <div className="sp-bar-row">
              <span>Low-income countries</span><b>24.3%</b>
              <i><u style={{ width: "81%" }} /></i>
            </div>
            <div className="sp-bar-row">
              <span>High-income countries</span><b>11%</b>
              <i><u style={{ width: "36.67%" }} /></i>
            </div>
            <p>Reported loneliness is approximately twice as prevalent in low-income countries. <a href="https://www.who.int/news-room/questions-and-answers/item/social-connection" target="_blank" rel="noopener noreferrer">WHO · 2025</a></p>
          </div>
          <p className="sp-hint" style={{ textAlign: "left" }}>Global context, not GenMyo market size or evidence of efficacy. ITU estimates 2 billion people remain offline. Connectivity, language, affordability and digital literacy remain barriers.</p>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap sp-band">
          <p className="v2-kicker">Our global ambition</p>
          <h2 className="font-serif text-3xl">Designed for one. Built for millions.</h2>
          <p className="sp-lead" style={{ marginLeft: 0 }}>Personal relevance at population scale. Our ambition is to make everyday inner wellness accessible across generations, cultures and economic circumstances.</p>
          <div className="sp-ambition">
            <article>
              <strong>1 million</strong>
              <h3>Long-term reach ambition</h3>
              <p>Extend access across markets through digital delivery and institutional partnerships.</p>
            </article>
            <article>
              <strong>10 million+</strong>
              <h3>Global impact vision</h3>
              <p>Make meaningful inner wellness experiences accessible at population scale.</p>
            </article>
          </div>
          <p className="sp-hint" style={{ textAlign: "left" }}>Aspirations for cumulative unique adults reached, not current users, active members, proven outcomes or forecasts. No timeline is implied.</p>
          <div className="sp-scale">
            {SCALE.map(([kicker, title, text], index) => (
              <article key={kicker}>
                <i className="sp-scale-track" aria-hidden="true"><u style={{ width: `${(index + 1) * 33.333}%` }} /></i>
                <p className="v2-kicker">{kicker}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <h3 className="font-serif text-2xl mt-6">What makes scale possible?</h3>
          <div className="sp-measures">
            {POSSIBLE.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Our theory of change</p>
            <h2>Small moments. A wider ripple.</h2>
          </div>
          <div className="sp-flow">
            {FLOW.map(([n, title, text]) => (
              <article key={n}><span className="sp-num">{n}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <div className="sp-ripple">
            <svg viewBox="0 0 320 320" role="img" aria-label="Potential ripple from individual to relationships, workplaces and communities, and society">
              <circle cx="160" cy="160" r="151" fill="#e6d6b8" />
              <circle cx="160" cy="160" r="119" fill="#b9c6a7" />
              <circle cx="160" cy="160" r="85" fill="#d6af69" />
              <circle cx="160" cy="160" r="52" fill="#7c4723" />
              <g className="sp-ripple-label" textAnchor="middle">
                <text x="160" y="28">Society</text>
                <text x="160" y="62">Work and community</text>
                <text x="160" y="96">Relationships</text>
              </g>
              <g className="sp-ripple-core" textAnchor="middle">
                <text x="160" y="156">Individual</text>
                <text x="160" y="172">transformation</text>
              </g>
            </svg>
            <div>
              <h3 className="font-serif text-2xl">Good can travel beyond the individual.</h3>
              <p>Greater self-awareness and intentional choices may influence relationships, workplaces and communities. We intend to explore these effects, without assuming a numerical multiplier.</p>
            </div>
          </div>
          <p className="sp-hint">A proposed pathway to impact, not proven causality. <Link to="/inner-wellness">Our Inner Wellness framework</Link></p>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap sp-band">
          <p className="v2-kicker">Inclusion across generations</p>
          <h2 className="font-serif text-3xl">Different lives. Shared human needs.</h2>
          <div className="sp-tiles sp-audience">
            <article className="sp-tile">
              <img src={goodSneakers} alt="Two pairs of sneakers against a graffiti wall" width="480" height="360" loading="lazy" />
              <h3>Young adults</h3>
              <p>Navigating identity, education and early careers.</p>
            </article>
            <article className="sp-tile">
              <img className="sp-audience-walk" src={goodWalk} alt="A man and a woman walking down a street" width="480" height="360" loading="lazy" />
              <h3>Families and carers</h3>
              <p>Finding space for themselves while supporting others.</p>
            </article>
            <article className="sp-tile">
              <img className="sp-audience-game" src={goodGame} alt="Men gathered around a board game outdoors" width="480" height="360" loading="lazy" />
              <h3>Older adults</h3>
              <p>Exploring connection, transitions and continuing purpose.</p>
            </article>
          </div>
          <p className="sp-hint" style={{ textAlign: "left" }}>These are audiences, not photographs of beneficiaries. The photographs on this page are illustrative. Initial sponsored pilots would focus on adults facing barriers to access, with community partners shaping eligibility and safeguarding.</p>
        </div>
      </section>

      <section className="sp-block" id="good-access">
        <div className="sp-wrap sp-editorial">
          <div>
            <p className="v2-kicker">Growth and good, built together</p>
            <h2>A business designed to extend access.</h2>
            <p>Memberships, workplace programmes and optional paid human sessions are potential revenue streams. We propose exploring a revenue-linked access fund alongside sponsorship from employers and foundations.</p>
            <p>Funded places would be offered only when resources and delivery capacity are secured. The allocation, eligibility, service scope and unit costs require approval and pilot validation.</p>
            <p><Link to="/organisations">Explore GenMyo for Work</Link></p>
          </div>
          <figure>
            <img className="sp-good-laptop" src={goodLaptop} alt="A laptop, coffee cup and small plant on a round table" width="640" height="512" loading="lazy" />
            <figcaption className="sp-caption">Illustrative photograph, not a beneficiary.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap sp-band sp-calc-grid">
          <div>
            <p className="v2-kicker">Illustrative impact model</p>
            <h2>What could growth make possible?</h2>
            <p>Explore a hypothetical revenue-linked funding model. Adjust the assumptions to see how many annual access places might be funded.</p>
            <p className="sp-hint" style={{ textAlign: "left" }}>Not a forecast, a price, or a commitment. Excludes administration and other programme costs. Assumes the full allocation is available for places.</p>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Evidence before claims</p>
            <h2>Measure what matters.</h2>
            <p className="sp-lead">A proposed evaluation framework informed by the five dimensions of impact.</p>
          </div>
          <div className="sp-measures">
            {MEASURES.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <p className="sp-hint">Proposed measures, not reported outcomes. Publish sample sizes, attrition, limitations and costs per meaningful outcome. Seek independent evaluation as pilots mature.</p>
          <div className="sp-band" style={{ marginTop: 22 }}>
            <p className="v2-kicker">Early learning</p>
            <h3 className="font-serif text-2xl">108 anonymised reflections</h3>
            <p>GenMyo’s own 100 Conversations report describes exploratory reflections collected January–June 2026. It is not independent evidence of improved wellbeing.</p>
            <p><Link to="/100-conversations">Read the original report</Link></p>
          </div>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">The impact investment thesis</p>
            <h2>Capital that can enable more than growth.</h2>
          </div>
          <div className="sp-tiles">
            {THESIS.map(([title, text]) => (
              <article className="sp-tile" key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <p className="sp-hint">GenMyo is at an early stage. Financial sustainability and impact outcomes remain to be demonstrated.</p>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Global relevance</p>
            <h2>Contributing to shared ambitions.</h2>
          </div>
          <div className="sp-tiles four">
            {SDGS.map(([title, text]) => (
              <article className="sp-tile" key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <p className="sp-hint">Indicative alignment, not UN endorsement or verified impact. <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener noreferrer">UN Sustainable Development Goals</a></p>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap sp-trust">
          <div>
            <p className="v2-kicker">Trust and dignity</p>
            <h2>Good must be built into how we operate.</h2>
          </div>
          <div className="sp-trust-list">
            {TRUST.map(([title, text]) => (
              <details key={title}>
                <summary>{title}</summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-block sp-final" id="good-partner">
        <div className="sp-wrap">
          <div className="v2-ink-panel">
            <div>
              <p className="v2-kicker">Build with us</p>
              <h2>Help make human change more accessible.</h2>
              <p>We welcome conversations with impact investors, foundations, employers and community partners.</p>
              <p>An invitation to discuss our vision, not an offer of securities or a request for funds. Programmes and funding arrangements are subject to approval and validation.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a className="v2-btn" href={`${MAIL}?subject=GenMyo%20for%20Good%20%E2%80%93%20founder%20conversation`}>Connect with our founder</a>
              <a className="v2-btn v2-btn-quiet" href={`${MAIL}?subject=GenMyo%20for%20Good%20%E2%80%93%20community%20pilot`}>Explore a community pilot</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  </Layout>
);

export default ForGood;
