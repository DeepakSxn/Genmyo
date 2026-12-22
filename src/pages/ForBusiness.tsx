import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { BusinessPilotForm } from "@/components/BusinessPilotForm";
import orgWindow from "@/assets/org-window.jpg";
import personaRajit from "@/assets/Rajit.png";
import personaSid from "@/assets/sid.png";
import personaGaurav from "@/assets/gaurav.jpg";
import personaDeepak from "@/assets/deepak.png";
import personaSaptajit from "@/assets/saptajit.jpg";
import "./sitePages.css";
import "./orgPages.css";

const JUMPS = [
  ["work", "For your people"],
  ["both", "Employer and employee"],
  ["employer", "What employers see"],
  ["compare", "Compared with an EAP"],
  ["programme", "Design a programme"],
  ["packages", "Packages"],
  ["story", "The GenMyo story"],
] as const;

const SUPPORT = [
  ["Workforce discovery", "Voluntary discovery, reported in aggregate."],
  ["Everyday Inner Wellness", "Sponsored access to the four offerings on WhatsApp."],
  ["Practitioner-led programmes", "Small-group facilitated sessions."],
  ["Personal mentoring & guidance", "One-to-one mentoring, mindfulness and coaching."],
  ["Leadership & manager enablement", "Workshops on empathy, communication and transitions."],
  ["Workforce intelligence", "Privacy-protected adoption reporting."],
] as const;

const SIDES = [
  {
    who: "For employees",
    rows: [
      ["What employees get", ["The Mirror, Daily Reflections and Guided Practices on WhatsApp, sponsored", "Nothing to install. About two minutes a day.", "Human guidance: mentors, guides, coaches and facilitators", "No payment details needed"]],
      ["What employees see", ["Their own reflections, moments and preferences, private to them", "Their employer never sees what they say to The Mirror", "Taking part is voluntary"]],
    ],
    note: "Moving on from the company? Your GenMyo stays yours, as an individual member.",
  },
  {
    who: "For employers",
    rows: [
      ["What employers get", ["Sponsored everyday Inner Wellness for their people", "Practitioner-led programmes and manager enablement", "Adoption reporting and programme reviews"]],
      ["What employers see", ["Participation in aggregate, for groups of ten or more (proposed)", "Never the exchanges between an employee and The Mirror", "Never individual profiles, scores or classifications"]],
    ],
    note: "",
  },
] as const;

const WEEKS = [
  [38, 34, 18, 6],
  [56, 45, 28, 14],
  [66, 53, 36, 19],
  [72, 60, 43, 24],
  [76, 65, 48, 28],
  [78, 69, 52, 31],
] as const;
const ROWS = ["Activation", "Weekly active", "Meaningful participation", "Human programme participation"] as const;
const EXAMPLES = [
  ["Overview", 5],
  ["Week 2", 1],
  ["Small cohort", -1],
] as const;

const COMPARE = [
  ["Access", "Inside WhatsApp, no new app", "New app and login", "Hotline or portal", "Survey link"],
  [
    "Foundation",
    "Proprietary framework and content, grounded in humanistic psychology",
    "Content library",
    "Clinical counselling",
    "Measurement",
  ],
  ["When it helps", "Every day, before crisis begins", "When opened", "In a crisis", "Once a quarter"],
  ["Availability", "24x7, private", "Self-serve", "Office hours or hotline", "Periodic"],
  [
    "What employees do",
    "Share, reflect, practise and build inner capability",
    "Track and consume content",
    "Call when in crisis",
    "Fill in a form",
  ],
  [
    "Personalisation",
    "Aligned to your profile, generation and stage of life",
    "Generic programmes",
    "Case by case",
    "Same questions for all",
  ],
  [
    "Human support",
    "Mindfulness experts, coaches, counsellors and mentors",
    "Varies",
    "Clinical pathway",
    "Rarely",
  ],
  [
    "Safety",
    "Strong guardrails. Never recommends or offers clinical treatment",
    "Varies",
    "Clinical protocols",
    "None",
  ],
  [
    "What the employer sees",
    "Anonymous trends, never individuals",
    "Often individual dashboards",
    "Usage statistics",
    "Survey scores",
  ],
  [
    "Outcome",
    "Greater inner wellness awareness, self-empowerment and personal agency",
    "Content engagement",
    "Crisis handled",
    "A score",
  ],
] as const;

const HUMANS = [
  ["Mindfulness guides", "Attention, presence, breathwork and everyday practice."],
  ["Life & career mentors", "Direction, transitions, boundaries and meaningful decisions."],
  ["Professional coaches", "Leadership, confidence and communication."],
  ["Specialist facilitators", "Group learning and tailored workplace programmes."],
] as const;

const PROGRAMMES = [
  ["Finding direction", "Explore values and career choices", "Mentor-led discussion; reflection on expectations; optional career mentoring."],
  ["Making space", "Explore competing responsibilities", "Guide-led awareness, boundaries, small experiments and reflection."],
  ["Leading with humanity", "Build conscious leadership", "Facilitated listening, empathy, difficult conversations and practice."],
  ["Navigating change", "Make sense of transitions", "Human-led exploration of uncertainty, choices and next steps."],
  ["Across generations", "Understand different perspectives", "Facilitated dialogue without age-based assumptions."],
  ["Purpose & contribution", "Explore meaning beyond achievement", "Mentoring, personal values and voluntary contribution."],
] as const;

const PACKAGES = [
  ["01", "Essential", "Sponsored Awareness and core engagement review."],
  ["02", "Professional", "Intentional Living capabilities as available."],
  ["03", "Enterprise", "Future adaptive Growth & Contribution capabilities."],
] as const;

const FAQS = [
  ["What does HR actually see?", "Aggregate signals only: how many people were invited, how many take part and how that changes over time. Never a person's private chat, and nothing at all for a group too small to report."],
  ["What we measure, and what we will not invent", "Participation and cohort signals. No invented results: every figure on this page is a fictional example and is labelled as one."],
  ["Sponsored membership", "Employees explore the same four offerings as individual members, and need no payment details. Organisations may fund enhanced access or expert sessions. Terms to be agreed."],
  ["Corporate membership, services and billing", "Contracts, quotations, sponsored access, allowances, invoices and renewals are proposed for a later GenMyo for Work portal. No portal or payment is live."],
  ["Human connection at work", "Peer connection, mentoring across generations and manager listening skills, alongside individual reflection. Participation is voluntary."],
] as const;

const PEOPLE = [
  ["Rajit Punshi", "Founder", "Founder", personaRajit],
  ["Sid Punshi", "Product and growth", "Founding team", personaSid],
  ["Gaurav Singh", "AI, product and growth", "Founding team", personaGaurav],
  ["Deepak Saxena", "AI and product engineering", "Founding team", personaDeepak],
  ["Saptajit Banerjee", "Social media and growth", "Founding team", personaSaptajit],
] as const;

const BELIEFS = [
  ["Clarity and resilience", "Space to understand experiences and respond to setbacks."],
  ["Belonging and purpose", "Relationships, and what matters to you."],
  ["Human wisdom, supported by AI", "People keep choice and agency."],
] as const;

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function Cohort() {
  const [week, setWeek] = useState(5);
  const [small, setSmall] = useState(false);
  const row = WEEKS[week];
  const weekLabel = `Week ${week + 1}${week === WEEKS.length - 1 ? " (latest)" : ""}`;

  return (
    <figure className="sp-cohort">
      <figcaption className="sp-cohort-head">
        <p className="sp-ref-kicker">Cohort view · aggregate only</p>
        <p className="sp-flag">Fictional example · 100 invited employees</p>
      </figcaption>
      {small ? (
        <div className="sp-suppressed">
          <h3>Insufficient data</h3>
          <p>All metrics are suppressed for this example cohort because it is too small.</p>
        </div>
      ) : (
        <div className="sp-cohort-body">
          <div className="sp-cohort-chart">
            <h3>Weekly active employees</h3>
            <p>Share of invited employees who used GenMyo each week. Select a week.</p>
            <div className="sp-plot-wrap">
              <div className="sp-yaxis" aria-hidden="true"><span>75%</span><span>50%</span><span>25%</span><span>0</span></div>
              <div className="sp-plot" role="group" aria-label="Weekly active employees, weeks 1 to 6. Fictional example.">
                {WEEKS.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    className="sp-col"
                    aria-pressed={index === week}
                    aria-label={`Week ${index + 1}: ${item[1]}% weekly active. Fictional example.`}
                    style={{ ["--h" as string]: `${(item[1] / 75) * 100}%` }}
                    onClick={() => setWeek(index)}
                  >
                    <b>{item[1]}%</b>
                    <i />
                  </button>
                ))}
              </div>
              <div className="sp-xaxis" aria-hidden="true">
                {WEEKS.map((_, index) => <span key={index}>W{index + 1}</span>)}
              </div>
            </div>
          </div>
          <div className="sp-cohort-side" aria-live="polite">
            <h3>{weekLabel} at a glance</h3>
            <div className="sp-meters">
              {ROWS.map((label, index) => (
                <div className="sp-meter" key={label}>
                  <span>{label}</span>
                  <b>{row[index]}%</b>
                  <i><u style={{ width: `${row[index]}%` }} /></i>
                </div>
              ))}
            </div>
            <div className="sp-ctiles">
              <div><b>100</b><span>Invited</span></div>
              <div><b>{row[0]}</b><span>Activated so far</span></div>
              <div><b>10+</b><span>People before a group is reported (proposed)</span></div>
            </div>
          </div>
        </div>
      )}
      {!small && (
        <details className="sp-why">
          <summary>Show the numbers as a table</summary>
          <div className="sp-table-scroll">
            <table className="sp-cohort-table">
              <caption className="sr-only">Fictional example: percent of 100 invited employees, by week</caption>
              <thead>
                <tr>
                  <th scope="col">Week</th>
                  {ROWS.map((label) => <th scope="col" key={label}>{label}</th>)}
                </tr>
              </thead>
              <tbody>
                {WEEKS.map((item, index) => (
                  <tr key={index}>
                    <th scope="row">Week {index + 1}</th>
                    {item.map((value, cell) => <td key={cell}>{value}%</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
      <p className="sp-cohort-note">Illustrative preview with fictional data. Not a pilot result.</p>
      <p className="sp-cohort-note">Small cohorts: metrics suppressed. Technical and contractual controls require validation.</p>
      <details className="sp-why">
        <summary>Explore reporting examples and privacy controls</summary>
        <div className="sp-chips" role="group" aria-label="Choose an example">
          {EXAMPLES.map(([label, index]) => (
            <button
              key={label}
              type="button"
              aria-pressed={index < 0 ? small : !small && week === index}
              onClick={() => {
                if (index < 0) setSmall(true);
                else {
                  setSmall(false);
                  setWeek(index);
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="sp-cohort-note">Proposed minimum cohort of ten plus suppression and anti-reidentification controls. No individual profiles, scores or conversation-derived employee classifications.</p>
      </details>
    </figure>
  );
}

function Programme() {
  const [index, setIndex] = useState(0);
  const item = PROGRAMMES[index];
  return (
    <div className="sp-band">
      <div className="sp-chips" role="group" aria-label="Choose a theme">
        {PROGRAMMES.map((programme, i) => (
          <button key={programme[0]} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {programme[0]}
          </button>
        ))}
      </div>
      <div className="sp-out">
        <h3>{item[1]}</h3>
        <p>{item[2]}</p>
        <p className="sp-hint" style={{ textAlign: "left", marginTop: 8 }}>Weeks 1–2: understand · 3–4: practise · 5–6: reflect and continue.</p>
      </div>
      <p className="sp-hint">8–12 participants · six weekly 60-minute sessions. Tailored scope and separate fees.</p>
      <p className="sp-more">
        <button type="button" className="v2-btn v2-btn-quiet" onClick={() => scrollToId("pilot-form")}>
          Discuss a programme
        </button>
      </p>
    </div>
  );
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const ForBusiness = () => (
  <Layout showFAQ={false}>
    <SEO
      title="Human wellbeing at work"
      description="An Inner Wellness guide for the people behind the organisation. Employers see participation in aggregate. They never see what an employee and The Mirror say."
      canonical="/organisations"
      jsonSchema={faqSchema}
    />
    <div className="sp">
      <header className="sp-head sp-wrap">
        <p className="v2-kicker">GenMyo for Work</p>
        <h1>Human wellbeing at work.</h1>
        <p className="sp-lead">An Inner Wellness guide for the people behind the organisation.</p>
        <div className="sp-actions">
          <button type="button" className="v2-btn" onClick={() => scrollToId("packages")}>Corporate packages</button>
          <button type="button" className="v2-btn v2-btn-quiet" onClick={() => scrollToId("pilot-form")}>Discuss a paid pilot</button>
        </div>
        <nav className="sp-onpage" aria-label="On this page">
          <span>On this page</span>
          {JUMPS.map(([id, label]) => (
            <button key={id} type="button" onClick={() => scrollToId(id)}>{label}</button>
          ))}
        </nav>
      </header>

      <section className="sp-block" id="work">
        <div className="sp-wrap sp-editorial">
          <div>
            <p className="v2-kicker">Human first. Technology second.</p>
            <h2 className="font-serif text-4xl font-medium text-ink">Behind every employee is a human being.</h2>
            <p>Real mentors, guides and facilitators, supported by everyday Inner Wellness on WhatsApp. Private experiences never become employee assessments.</p>
            <p className="mt-4"><Link to="/join" className="v2-btn v2-btn-quiet">Employee access</Link></p>
            <ul className="sp-assure" aria-label="What this is, and is not">
              <li>No app to install</li>
              <li>Aggregate-only reporting</li>
              <li>Not therapy</li>
              <li>Not surveillance</li>
            </ul>
          </div>
          <figure>
            <img className="sp-window-photo" src={orgWindow} alt="People standing in front of a large window looking out over a city" width="640" height="512" />
            <figcaption className="sp-caption">Illustrative photograph, not an employee or a customer.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Six ways to support your people</p>
            <h2>Choose the support your organisation needs.</h2>
          </div>
          <div className="sp-tiles">
            {SUPPORT.map(([title, text]) => (
              <article className="sp-tile" key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-block" id="both" aria-labelledby="bothTitle">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Employer and employee</p>
            <h2 id="bothTitle">What each side gets, and what each side sees.</h2>
            <p className="sp-lead">Employees get private support. Employers see participation, never the person.</p>
          </div>
          <div className="sp-sides">
            {SIDES.map((side) => (
              <article className="sp-side" key={side.who}>
                <h3>{side.who}</h3>
                {side.rows.map(([title, items]) => (
                  <div key={title}>
                    <p className="v2-kicker">{title}</p>
                    <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                ))}
                {side.note ? <p className="sp-hint" style={{ textAlign: "left" }}>{side.note}</p> : null}
              </article>
            ))}
          </div>
          <div className="sp-pledge" role="note">
            <strong>Employers never see what an employee and The Mirror say to each other.</strong>
            <p>Not the conversations, not the reflections, not who said what.</p>
          </div>
          <p className="sp-hint">Proposed design. Terms, reporting and privacy controls are subject to confirmation and validation.</p>
        </div>
      </section>

      <section className="sp-block" id="employer" aria-labelledby="dashTitle">
        <div className="sp-wrap">
          <div className="sp-center" style={{ textAlign: "left", marginLeft: 0 }}>
            <p className="sp-ref-kicker">Employer view · fictional data</p>
            <h2 id="dashTitle">See participation, never private reflections.</h2>
            <p className="sp-lead" style={{ marginLeft: 0 }}>Who was invited, how many take part, and how that changes week by week.</p>
          </div>
          <Cohort />
        </div>
      </section>

      <section className="sp-block" id="compare" aria-labelledby="cmpTitle">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">How is this different from an EAP?</p>
            <h2 id="cmpTitle">Beside a wellbeing app, a traditional EAP and a pulse survey.</h2>
            <p className="sp-lead">A comparison of categories, not of named competitors.</p>
          </div>
          <div className="sp-table-scroll">
            <table className="sp-compare">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">What is compared</span></th>
                  <th scope="col" className="us">GenMyō</th>
                  <th scope="col">Wellbeing app</th>
                  <th scope="col">Traditional EAP</th>
                  <th scope="col">Pulse survey</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([axis, ...cells]) => (
                  <tr key={axis}>
                    <th scope="row">{axis}</th>
                    {cells.map((cell, index) => (
                      <td key={index} className={index === 0 ? "us" : undefined}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sp-hint sp-swipe-hint">Swipe sideways to see all four.</p>
          <p className="sp-hint">GenMyō is non-clinical and sits alongside your existing EAP. Clinical support stays directly accessible.</p>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Real people · real expertise</p>
            <h2>Human guidance is not an afterthought.</h2>
          </div>
          <div className="sp-tiles four">
            {HUMANS.map(([title, text]) => (
              <article className="sp-tile" key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <p className="sp-hint">Categories, not practitioner profiles. <Link to="/partners">See how the guides differ</Link></p>
        </div>
      </section>

      <section className="sp-block" id="programme" aria-labelledby="progTitle">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Design a programme</p>
            <h2 id="progTitle">What matters to your people?</h2>
          </div>
          <Programme />
        </div>
      </section>

      <section className="sp-block" id="packages">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Enterprise packages</p>
            <h2>Three ways to partner.</h2>
          </div>
          <div className="sp-packages">
            {PACKAGES.map(([kicker, name, text]) => (
              <article className="sp-package" key={name}>
                <p className="v2-kicker">{kicker}</p>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="sp-hint">All corporate access is paid. Human services are separately contracted or funded by an agreed allowance. Pricing by quotation.</p>
        </div>
      </section>

      <section className="sp-block" id="pilot">
        <div className="sp-wrap">
          <div className="sp-pilot">
            <div>
              <h2 className="font-serif text-3xl font-medium text-ink">Start with a focused paid pilot.</h2>
              <p>30–50 employees · four weeks · voluntary onboarding · optional human-led workshop · agreed engagement measures and founder-led review.</p>
              <p className="sp-hint" style={{ textAlign: "left" }}>Contracts and quotations are discussed after this form. No portal or payment is live. Complements existing EAPs. No guaranteed outcomes.</p>
            </div>
            <BusinessPilotForm />
          </div>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap sp-faq">
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <header className="sp-head sp-wrap" id="story">
        <p className="v2-kicker">About GenMyo</p>
        <h2 className="font-serif text-4xl">The GenMyo story</h2>
        <p className="sp-lead">Before GenMyo was a platform, it was a personal journey.</p>
      </header>
      <section className="sp-block">
        <div className="sp-wrap sp-editorial">
          <div>
            <h2 className="font-serif text-3xl font-medium text-ink">People need space to hear themselves, not another source of noise.</h2>
            <p>GenMyo grew from that conviction. Rajit Punshi's career in risk and resilience, the uncertainty of entrepreneurship and his experience of finding strength within himself shaped it.</p>
            <p className="sp-more" style={{ textAlign: "left" }}><Link to="/founders-story">Read Rajit's full letter</Link></p>
          </div>
          <div className="sp-story-art">
            <svg viewBox="0 0 200 120" width="200" aria-hidden="true">
              <circle cx="150" cy="42" r="18" fill="#e2c77d" />
              <path d="M20 96c30-28 50-28 80 0 20-24 40-24 70 0" fill="none" stroke="#8a5226" strokeWidth="2" />
              <path d="M30 96h140" stroke="#c2a053" strokeWidth="2" />
            </svg>
            <p>Happiness is our purpose. Inner Wellness is the pathway and your journey. GenMyo is your guide.</p>
          </div>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">What we believe</p>
            <h2>Human first. Technology second.</h2>
          </div>
          <div className="sp-tiles">
            {BELIEFS.map(([title, text]) => (
              <article className="sp-tile" key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <p className="sp-more"><Link to="/philosophy">Read our philosophy</Link></p>
        </div>
      </section>

      <section className="sp-block" id="people">
        <div className="sp-wrap">
          <div className="sp-center"><h2>Our people</h2></div>
          <div className="sp-people">
            {PEOPLE.map(([name, role, kind, photo]) => (
              <article className="sp-person" key={name}>
                <img className="sp-person-photo" src={photo} alt={`${name}, ${role}`} width="88" height="88" loading="lazy" />
                <p className="v2-kicker">{kind}</p>
                <h3>{name}</h3>
                <p>{role}</p>
              </article>
            ))}
          </div>
          <p className="sp-more">
            <Link to="/team">Meet the team and advisory network</Link>
            {" · "}
            <Link to="/partners">Guides and partners</Link>
          </p>
        </div>
      </section>

      <section className="sp-block sp-final">
        <div className="sp-wrap" style={{ maxWidth: 720 }}>
          <h2 className="font-serif text-3xl">GenMyo for Good</h2>
          <p>Contribution is part of our philosophy, not a paid privilege. GenMyo for Good is a separate initiative in development. No funding mechanism is committed yet.</p>
          <p><Link to="/for-good">Explore GenMyo for Good</Link></p>
        </div>
      </section>
    </div>
  </Layout>
);

export default ForBusiness;
