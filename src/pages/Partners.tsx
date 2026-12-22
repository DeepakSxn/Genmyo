import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import partnersHug from "@/assets/partners-hug.jpg";
import "./sitePages.css";
import "./orgPages.css";

const MINDFULNESS = [
  ["Mindfulness guide", "Meditation, breathing, sleep, anxiety and stress.", "A full mind, a restless night, or a need to settle.", "One-to-one or in a small group"],
] as const;

const MENTORS = [
  ["Mentor", "Life coaches and career mentors. They talk things through from lived experience.", "Direction, work and the next decision.", "One-to-one conversations"],
] as const;

const GROUPS = [
  ["Specialist facilitator", "Runs a session for a group.", "Tailored workplace programmes.", "Small groups, usually through an employer"],
] as const;

const MAIL = "mailto:hello@genmyo.ai";

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

const Partners = () => (
  <Layout showFAQ={false}>
    <SEO
      title="Guides and partners"
      description="Independent guides, mentors, coaches and facilitators, and partner organisations. Categories, not named practitioner profiles. Sessions are optional, non-clinical and paid separately."
      canonical="/partners"
    />
    <div className="sp">
      <header className="sp-head sp-wrap">
        <p className="v2-kicker">Guides and partners</p>
        <h1>The people behind the human side.</h1>
        <p className="sp-lead">Independent guides, mentors, coaches and facilitators, and partner organisations. Here is who does what.</p>
      </header>

      <section className="sp-block">
        <div className="sp-wrap sp-editorial">
          <div>
            <p className="v2-kicker">Real people · real expertise</p>
            <h2 className="font-serif text-4xl font-medium text-ink">Human guidance is not an afterthought.</h2>
            <p>People bring experience, presence and perspective. Every human session is optional, non-clinical and paid separately.</p>
            <div className="sp-actions" style={{ justifyContent: "flex-start" }}>
              <Link to="/?try=human#moment" className="v2-btn">Explore human support</Link>
              <button type="button" className="v2-btn v2-btn-quiet" onClick={() => scrollToId("join-us")}>Work with GenMyo</button>
            </div>
          </div>
          <figure>
            <img src={partnersHug} alt="Two people hugging" width="640" height="512" />
            <figcaption className="sp-caption">Illustrative photograph, not a guide or a partner.</figcaption>
          </figure>
        </div>
      </section>

      <section className="sp-block" aria-labelledby="rolesTitle">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Who does what</p>
            <h2 id="rolesTitle">Mindfulness guides and mentors do different work.</h2>
          </div>
          <h3 className="font-serif text-2xl font-medium text-ink">Mindfulness guides</h3>
          <div className="sp-roles" role="table" aria-label="Mindfulness guides">
            <div className="sp-role-head" role="row">
              <span role="columnheader">Guide</span>
              <span role="columnheader">What they do</span>
              <span role="columnheader">Good for</span>
              <span role="columnheader">How you meet</span>
            </div>
            {MINDFULNESS.map(([name, does, good, how]) => (
              <div className="sp-role" role="row" key={name}>
                <h3 role="cell">{name}</h3>
                <p role="cell">{does}</p>
                <p role="cell">{good}</p>
                <p role="cell">{how}</p>
              </div>
            ))}
          </div>
          <h3 className="font-serif text-2xl font-medium text-ink" style={{ marginTop: 36 }}>Mentors</h3>
          <div className="sp-roles" role="table" aria-label="Mentors">
            <div className="sp-role-head" role="row">
              <span role="columnheader">Guide</span>
              <span role="columnheader">What they do</span>
              <span role="columnheader">Good for</span>
              <span role="columnheader">How you meet</span>
            </div>
            {MENTORS.map(([name, does, good, how]) => (
              <div className="sp-role" role="row" key={name}>
                <h3 role="cell">{name}</h3>
                <p role="cell">{does}</p>
                <p role="cell">{good}</p>
                <p role="cell">{how}</p>
              </div>
            ))}
          </div>
          <h3 className="font-serif text-2xl font-medium text-ink" style={{ marginTop: 36 }}>Group sessions</h3>
          <div className="sp-roles" role="table" aria-label="Group sessions">
            <div className="sp-role-head" role="row">
              <span role="columnheader">Guide</span>
              <span role="columnheader">What they do</span>
              <span role="columnheader">Good for</span>
              <span role="columnheader">How you meet</span>
            </div>
            {GROUPS.map(([name, does, good, how]) => (
              <div className="sp-role" role="row" key={name}>
                <h3 role="cell">{name}</h3>
                <p role="cell">{does}</p>
                <p role="cell">{good}</p>
                <p role="cell">{how}</p>
              </div>
            ))}
          </div>
          <p className="sp-hint">
            <em>These describe the kinds of support you can ask for. They are not profiles of named people, and nothing on this page books a session.</em>{" "}
            None of them offers therapy, diagnosis or crisis care. Sessions are paid separately.
          </p>
        </div>
      </section>

      <section className="sp-block">
        <div className="sp-wrap">
          <div className="sp-center">
            <h2>Guides and partners are not the same thing.</h2>
          </div>
          <div className="sp-tiles">
            <article className="sp-tile">
              <p className="v2-kicker">People</p>
              <h3>Guides</h3>
              <p>Independent people. You choose whether to book one, and fees are shown first.</p>
            </article>
            <article className="sp-tile">
              <p className="v2-kicker">Organisations</p>
              <h3>Partners</h3>
              <p>Organisations in the mentor and guide partnership programme.</p>
              <p><a href="#join-us">About the programme</a></p>
            </article>
            <article className="sp-tile">
              <p className="v2-kicker">Organisations</p>
              <h3>Employers</h3>
              <p>Organisations that sponsor GenMyo for their people. They see participation only.</p>
              <p><Link to="/organisations">GenMyo for Work</Link></p>
            </article>
          </div>
        </div>
      </section>

      <section className="sp-block" id="join-us">
        <div className="sp-wrap">
          <div className="sp-center">
            <p className="v2-kicker">Work with GenMyo</p>
            <h2>Become a guide, a mentor or a partner.</h2>
          </div>
          <div className="sp-tiles">
            <article className="sp-tile">
              <h3>Mindfulness guides</h3>
              <p>Meditation, breathing, sleep, anxiety and stress, for individuals or small groups.</p>
              <a className="v2-btn v2-btn-quiet" href={`${MAIL}?subject=Mindfulness%20guide%20application`}>Apply by email</a>
            </article>
            <article className="sp-tile">
              <h3>Mentors</h3>
              <p>Life coaches and career mentors, within non-clinical boundaries.</p>
              <a className="v2-btn v2-btn-quiet" href={`${MAIL}?subject=Mentor%20application`}>Apply by email</a>
            </article>
            <article className="sp-tile">
              <h3>Partners</h3>
              <p>The mentor and guide partnership programme.</p>
              <a className="v2-btn v2-btn-quiet" href={`${MAIL}?subject=Partnership%20programme`}>Apply by email</a>
            </article>
          </div>
          <p className="sp-hint">Independent paid work, subject to vetting, agreed rates and availability.</p>
        </div>
      </section>

      <section className="sp-block sp-final">
        <div className="sp-wrap">
          <div className="v2-ink-panel">
            <div>
              <h2>Looking for a guide yourself?</h2>
              <p>See the kinds of human support and ask for an introduction. There is no booking form on this page.</p>
            </div>
            <Link to="/?try=human#moment" className="v2-btn">Explore human support</Link>
          </div>
        </div>
      </section>
    </div>
  </Layout>
);

export default Partners;
