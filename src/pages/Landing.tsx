import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import {
  trackJoinFormSubmit,
  trackJoinFormSubmitFallback,
  trackWhatsappRedirect,
  getGaIds,
  getOrCreateLeadId,
} from "@/lib/analytics";
import { getWhatsAppUrl } from "@/config/whatsapp";
import "./landing.css";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdYB479pboOh2TO8dgUFSObYR5Kd7P0qOhw30kgJ0A33-jzqw/formResponse";
const REGISTRATION_API_URL = "/api/register";
const SECONDARY_AWS_API_URL =
  "https://2zvjy3mw7f.execute-api.ap-south-1.amazonaws.com/prod/register";

function postToGoogleForm(fields: Record<string, string>) {
  const iframe = document.createElement("iframe");
  iframe.name = "lp_hidden_iframe";
  iframe.style.display = "none";
  document.body.appendChild(iframe);

  const form = document.createElement("form");
  form.method = "POST";
  form.action = GOOGLE_FORM_URL;
  form.target = "lp_hidden_iframe";

  Object.entries(fields).forEach(([k, v]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = k;
    input.value = v;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();

  setTimeout(() => {
    document.body.removeChild(form);
    document.body.removeChild(iframe);
  }, 1000);
}

type TopicKey = "mirror" | "practice" | "guides" | "reflection" | "journal";

const OFFERINGS: Record<TopicKey, { title: string; text: string; soon?: string; blobClass?: string }> = {
  mirror: {
    title: "The Mirror",
    text: "Your 24x7 AI agent and your point of contact. Cards, journal, practices and guides all reach you through The Mirror.",
    soon: "My GenMyō dashboard: coming soon",
  },
  practice: {
    title: "Wellness practices",
    text: "Audio, video and breathing practices that meet your mood or need. Ask The Mirror any time, 24x7.",
    blobClass: "lp-c-practice",
  },
  guides: {
    title: "Guides",
    text: "Mindfulness guides for meditation, sleep, anxiety and stress, and mentors for life and career. The Mirror connects you when you want.",
    blobClass: "lp-c-guides",
  },
  reflection: {
    title: "Daily Reflection Cards",
    text: "A gentle home truth to try on, every day. Reflections come to you once you sign up.",
    blobClass: "lp-c-reflection",
  },
  journal: {
    title: "Your life journey's journal",
    text: "A place to keep your journey as it unfolds, always reachable through The Mirror.",
    blobClass: "lp-c-journal",
  },
};

const COUNTRIES: ReadonlyArray<[string, string]> = [
  ["India", "91"],
  ["Singapore", "65"],
  ["United States", "1"],
  ["United Kingdom", "44"],
  ["United Arab Emirates", "971"],
  ["Australia", "61"],
  ["Canada", "1"],
  ["Other", ""],
];

const HEADS = ["What should we call you?", "How can we reach you?", "One last thing"];

function isAdult(iso: string) {
  const d = new Date(iso + "T00:00:00");
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() - 18);
  return d.getFullYear() > 1900 && d <= limit;
}

function MirrorSvg({ gradientId }: { gradientId: string }) {
  return (
    <svg viewBox="0 0 160 190" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf9" />
          <stop offset="1" stopColor="#efe3cc" />
        </linearGradient>
      </defs>
      <ellipse className="shadow" cx="80" cy="182" rx="46" ry="6" />
      <g className="body">
        <path className="stem" d="M72 138h16l4 28H68z" />
        <rect className="stem" x="52" y="162" width="56" height="12" rx="6" />
        <circle className="frame" cx="80" cy="76" r="68" />
        <circle cx="80" cy="76" r="55" fill={`url(#${gradientId})`} />
        <circle className="rim" cx="80" cy="76" r="55" />
        <g className="mark">
          <path d="M80.0 67.0L80.0 46.0M84.5 68.2L91.0 56.9M87.8 71.5L106.0 61.0M89.0 76.0L102.0 76.0M87.8 80.5L106.0 91.0M84.5 83.8L91.0 95.1M80.0 85.0L80.0 106.0M75.5 83.8L69.0 95.1M72.2 80.5L54.0 91.0M71.0 76.0L58.0 76.0M72.2 71.5L54.0 61.0M75.5 68.2L69.0 56.9" />
          <circle cx="80" cy="76" r="3.2" />
        </g>
        <path className="shine" d="M40 58c6-14 18-23 31-26" />
      </g>
    </svg>
  );
}

function TopicArt({ topic }: { topic: Exclude<TopicKey, "mirror"> }) {
  if (topic === "practice") {
    return (
      <svg className="lp-art" viewBox="0 0 160 104" aria-hidden="true">
        <g filter="url(#lp-sketch)">
          <ellipse className="gold" cx="80" cy="93" rx="56" ry="8" />
          <path className="cloth" d="M71 47c-8 7-10 18-9 29h36c2-11-1-22-9-29z" />
          <path className="clay" d="M62 75c-14 3-31 7-30 14s26 7 48-1c21 9 47 8 49 1s-16-12-31-14z" />
          <path className="skin" d="M80 17c8 0 13 6 12 14s-6 13-13 13-12-6-12-14 6-13 13-13z" />
          <path d="M68 28c-3-10 8-18 17-14 5 2 8 7 7 13-8 0-15-3-18-8-1 4-3 7-6 9z" className="ink" />
          <path d="M80 13c-3-6 7-9 8-3" className="ink" />
          <path d="M72 31q3 3 6 0M83 31q3 3 6 0M76 38q4 3 8 0" />
          <path d="M71 47c-8 7-10 18-9 29M89 47c8 7 11 18 9 29" />
          <path d="M69 51c-6 12-13 21-27 25M91 51c6 12 13 21 27 25" />
          <path d="M42 76q-4 3 0 6 5 1 6-3M118 76q4 3 0 6-5 1-6-3" />
          <path d="M62 75c-14 3-31 7-30 14s26 7 48-1c21 9 47 8 49 1s-16-12-31-14" />
          <path d="M62 85c12-5 25-7 38-8M98 85c-11-5-22-7-35-8" />
          <path className="gold" d="M30 38q-8-2-9-10 9 0 9 10zM30 38q1-9 8-11 1 8-8 11zM131 30q7-2 9-9-8 0-9 9zM131 30q0-8-7-10-1 7 7 10z" />
          <path className="spark" d="M22 62l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM136 56l2-4 2 4 4 2-4 2-2 4-2-4-4-2z" />
        </g>
      </svg>
    );
  }
  if (topic === "guides") {
    return (
      <svg className="lp-art" viewBox="0 0 160 104" aria-hidden="true">
        <g filter="url(#lp-sketch)">
          <path className="cloth" d="M28 49c-8 8-9 19-8 30l33-1c0-8-3-17-13-29z" />
          <path className="cloth2" d="M132 49c8 8 9 19 8 30l-33-1c0-8 3-17 13-29z" />
          <path className="skin" d="M35 24c7 0 12 5 11 12s-5 12-12 11-11-5-10-12 4-11 11-11z" />
          <path d="M24 33c-2-9 7-15 15-12 5 2 8 5 8 10-8 1-13-2-16-5-1 3-4 6-7 7z" className="ink" />
          <path d="M39 36q2-2 4 0M38 41q3 3 6 0" />
          <path d="M28 49c-8 8-9 19-8 30M40 49c5 6 6 14 6 23M33 58c5 8 12 10 21 7M20 79c10 2 24 1 33-1l3 18M24 80l-2 17M16 50c-3 15-2 28 1 31" />
          <path className="skin" d="M125 24c-7 0-12 5-11 12s5 12 12 11 11-5 10-12-4-11-11-11z" />
          <path d="M137 41c5-8 2-20-8-22-9-2-16 3-17 10 7 2 15 0 18-4 1 6 3 12 7 16z" className="ink" />
          <path d="M117 36q2-2 4 0M116 41q3 3 6 0" />
          <path d="M132 49c8 8 9 19 8 30M120 49c-5 6-6 14-6 23M127 58c-5 8-12 10-21 7M140 79c-10 2-24 1-33-1l-3 18M136 80l2 17M144 50c3 15 2 28-1 31" />
          <path d="M66 76c9-2 19-2 28 0M80 77v19M71 97h18" />
          <path className="gold" d="M74 65h11v6q-1 4-6 4t-5-4zM85 66q5 0 4 3t-4 3" />
          <path d="M77 60q-3-3 0-6M82 60q-3-3 0-6" />
          <path className="card" d="M60 20c7-5 18-3 18 4s-8 10-15 8l-7 4 2-7c-3-2-2-6 2-9zM100 33c-6-5-17-3-17 4s8 9 14 8l7 4-2-7c3-3 2-6-2-9z" />
          <path className="spark" d="M82 12l2-4 2 4 4 2-4 2-2 4-2-4-4-2z" />
        </g>
      </svg>
    );
  }
  if (topic === "reflection") {
    return (
      <svg className="lp-art" viewBox="0 0 160 104" aria-hidden="true">
        <g filter="url(#lp-sketch)">
          <g transform="rotate(9 80 52)">
            <rect className="clay" x="52" y="12" width="62" height="80" rx="8" />
          </g>
          <g transform="rotate(-6 80 52)">
            <rect className="card" x="46" y="10" width="64" height="82" rx="8" />
            <circle className="gold" cx="78" cy="38" r="10" />
            <path d="M78 22v-5M78 54v5M62 38h-5M94 38h5M66.7 26.7l-3.5-3.5M89.3 49.3l3.5 3.5M89.3 26.7l3.5-3.5M66.7 49.3l-3.5 3.5" />
            <path d="M58 70q5-4 10 0t10 0t10 0t10 0M62 80q5-4 10 0t10 0t10 0" />
          </g>
          <path className="spark" d="M26 24l2-6 2 6 6 2-6 2-2 6-2-6-6-2zM132 20l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM128 78l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM30 76l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5z" />
        </g>
      </svg>
    );
  }
  return (
    <svg className="lp-art" viewBox="0 0 160 104" aria-hidden="true">
      <g filter="url(#lp-sketch)">
        <path className="card" d="M20 30q30-8 58 4v52q-28-10-58-4zM82 34q28-12 58-4v52q-30-6-58 4z" />
        <path d="M80 34v52" />
        <path d="M30 46h36M30 56h36M30 66h26" className="faint" />
        <path d="M94 74c10-14 18 4 28-12s-6-14 6-20" />
        <path className="gold" d="M129 34l2.5 5 5.5 1-4 4 1 5.5-5-2.5-5 2.5 1-5.5-4-4 5.5-1z" />
        <path className="clay" d="M102 84v14l4-4 4 4V84z" />
        <path className="gold" d="M22 92l30-17 4 7-30 17z" />
        <path d="M52 75l4 7" />
        <path className="spark" d="M24 20l2-5 2 5 5 2-5 2-2 5-2-5-5-2zM138 70l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5z" />
      </g>
    </svg>
  );
}

const Landing = () => {
  const stageRef = useRef<HTMLElement>(null);
  const branchesRef = useRef<SVGSVGElement>(null);
  const buddyRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLElement>(null);
  const joinRef = useRef<HTMLElement>(null);
  const popCloseRef = useRef<HTMLButtonElement>(null);
  const popCtaRef = useRef<HTMLButtonElement>(null);
  const popFromRef = useRef<HTMLElement | null>(null);
  const doneLinkRef = useRef<HTMLAnchorElement>(null);
  const drawnRef = useRef(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const birthDateRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);

  const [mood, setMood] = useState<"smile" | "listen">("smile");
  const [openTopic, setOpenTopic] = useState<TopicKey | null>(null);

  // Form state
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [prefilled, setPrefilled] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [finished, setFinished] = useState(false);

  const drawBranches = useCallback(() => {
    const svg = branchesRef.current;
    const stage = stageRef.current;
    const buddy = buddyRef.current;
    const center = centerRef.current;
    if (!svg || !stage || !buddy || !center) return;

    const st = stage.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${st.width} ${st.height}`);
    const b = buddy.getBoundingClientRect();
    const cb = center.getBoundingClientRect();
    const cx = b.left - st.left + b.width / 2;
    const cy = b.top - st.top + b.height * 0.4;
    const r = b.width * 0.46;
    const mobile = window.matchMedia("(max-width:1020px)").matches;

    let out = "";
    stage.querySelectorAll<HTMLElement>(".lp-node").forEach((n) => {
      const blob = n.querySelector<HTMLElement>(".lp-blob");
      if (!blob) return;
      const k = blob.getBoundingClientRect();
      const nx = k.left - st.left + k.width / 2;
      const ny = k.top - st.top + k.height / 2;
      const nr = k.width / 2;
      let d: string;
      let ex: number;
      let ey: number;
      if (mobile) {
        const sx = cx;
        const sy = cb.bottom - st.top + 6;
        ex = nx;
        ey = k.top - st.top - 4;
        const my = (sy + ey) / 2;
        d = `M${sx} ${sy}C${sx} ${my} ${ex} ${my} ${ex} ${ey}`;
      } else {
        const dx = nx - cx;
        const dy = ny - cy;
        const L = Math.hypot(dx, dy) || 1;
        const ux = dx / L;
        const uy = dy / L;
        const sx = cx + ux * (r + 8);
        const sy = cy + uy * (r + 8);
        ex = nx - ux * (nr * 0.82);
        ey = ny - uy * (nr * 0.82);
        const mx = (sx + ex) / 2 - uy * L * 0.14;
        const my = (sy + ey) / 2 + ux * L * 0.14;
        d = `M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}`;
      }
      out += `<path class="lp-branch" pathLength="1" d="${d}"/><circle class="lp-bud" cx="${ex}" cy="${ey}" r="6"/>`;
    });

    svg.innerHTML = out;
    // Not "static": Tailwind's .static utility would put the SVG back in flow.
    svg.classList.toggle("lp-drawn", drawnRef.current);
    drawnRef.current = true;
  }, []);

  useEffect(() => {
    drawBranches();
    const ro = "ResizeObserver" in window && stageRef.current ? new ResizeObserver(drawBranches) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", drawBranches);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawBranches);
    }
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", drawBranches);
    };
  }, [drawBranches]);

  const openPop = (key: TopicKey, from: HTMLElement | null) => {
    popFromRef.current = from;
    setMood("listen");
    setOpenTopic(key);
    requestAnimationFrame(() => popCloseRef.current?.focus({ preventScroll: true }));
  };

  const closePop = useCallback((restoreFocus = true) => {
    setOpenTopic(null);
    setMood("smile");
    if (restoreFocus && popFromRef.current) {
      popFromRef.current.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (!openTopic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePop();
      if (e.key === "Tab") {
        const focusables = [popCloseRef.current, popCtaRef.current].filter(Boolean) as HTMLElement[];
        if (!focusables.length) return;
        const i = focusables.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        focusables[(i + (e.shiftKey ? -1 : 1) + focusables.length) % focusables.length].focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openTopic, closePop]);

  const focusStep = (targetStep: number) => {
    requestAnimationFrame(() => {
      if (targetStep === 0) nameRef.current?.focus({ preventScroll: true });
      if (targetStep === 1) countryRef.current?.focus({ preventScroll: true });
      if (targetStep === 2) birthDateRef.current?.focus({ preventScroll: true });
    });
  };

  const goJoin = () => {
    joinRef.current?.scrollIntoView({ behavior: "smooth" });
    if (!finished) focusStep(step);
  };

  const handleCountryChange = (val: string) => {
    setCountry(val);
    setError("");
    const code = COUNTRIES.find((x) => x[0] === val)?.[1] || "";
    const v = whatsapp.trim();
    if (code && (!v || v === prefilled.trim())) {
      const nextPrefill = `+${code} `;
      setPrefilled(nextPrefill);
      setWhatsapp(nextPrefill);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (step === 0) {
      if (!name.trim()) {
        setError("Please type a name or nickname to continue.");
        nameRef.current?.focus();
        return;
      }
      setError("");
      setStep(1);
      focusStep(1);
      return;
    }
    if (step === 1) {
      if (!country) {
        setError("Please choose a country.");
        countryRef.current?.focus();
        return;
      }
      const w = whatsapp.trim();
      const digits = w.replace(/\D/g, "");
      if (!/^\+?[\d\s\-()]+$/.test(w) || digits.length < 8 || digits.length > 15) {
        setError("Please enter the full number, with country code.");
        whatsappRef.current?.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Please enter an email like name@example.com.");
        emailRef.current?.focus();
        return;
      }
      setError("");
      setStep(2);
      focusStep(2);
      return;
    }
    if (!birthDate) {
      setError("Please choose your date of birth.");
      birthDateRef.current?.focus();
      return;
    }
    if (!isAdult(birthDate)) {
      setError("GenMyō is for adults, so you will need to be 18 or older.");
      birthDateRef.current?.focus();
      return;
    }
    if (!terms) {
      setError("Please tick the box to agree before continuing.");
      termsRef.current?.focus();
      return;
    }

    setError("");
    setAlreadyRegistered(false);
    setIsSubmitting(true);

    const fullName = name.trim();
    const emailValue = email.trim();
    const [yyyy, mm, dd] = birthDate.trim().split("-");
    const dobValue = yyyy && mm && dd ? `${dd}/${mm}/${yyyy}` : birthDate.trim();
    const countryValue = country.trim();
    const fullWhatsapp = whatsapp.trim();

    const leadId = getOrCreateLeadId();
    const { clientId, sessionId } = await getGaIds();

    const contextPayload = [
      "Path: landing_page",
      leadId ? `lead_id: ${leadId}` : null,
      clientId ? `ga_client_id: ${clientId}` : null,
      sessionId ? `ga_session_id: ${sessionId}` : null,
      `DOB: ${dobValue}`,
      `Country: ${countryValue}`,
      "City: N/A",
    ]
      .filter(Boolean)
      .join(" | ");

    const fields: Record<string, string> = {
      "entry.1907368519": fullName,
      "entry.44984313": emailValue,
      "entry.1030588086": fullWhatsapp,
      "entry.79544609": contextPayload,
      "entry.1208177102": "",
      "entry.1640555608": dobValue,
      "entry.1418652324": countryValue,
      "entry.142785906": "N/A",
      lead_id: leadId,
      ga_client_id: clientId,
      ga_session_id: sessionId,
    };

    const triggerEmailNotification = () => {
      fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fullName,
          fullName,
          email: emailValue,
          whatsapp: fullWhatsapp,
          dob: dobValue,
          country: countryValue,
          city: "N/A",
          context: "",
        }),
      }).catch((err) => console.error("Email notification error:", err));
    };

    const triggerSecondaryAws = () => {
      fetch(SECONDARY_AWS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      }).catch((err) => console.error("Secondary AWS API submission error:", err));
    };

    const submitFlags = {
      has_country: Boolean(countryValue),
      has_dob: Boolean(dobValue),
      wrote_reflection_note: false,
      crisis_hold: false as const,
    };

    try {
      const response = await fetch(REGISTRATION_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (response.status === 409) {
        setAlreadyRegistered(true);
        setError("This WhatsApp number is already registered.");
        setStep(1);
        focusStep(1);
        return;
      }

      if (response.ok) {
        trackJoinFormSubmit(submitFlags);
      } else {
        trackJoinFormSubmitFallback(submitFlags);
      }
      triggerSecondaryAws();
      triggerEmailNotification();
      postToGoogleForm(fields);
      setFinished(true);
      requestAnimationFrame(() => doneLinkRef.current?.focus({ preventScroll: true }));
    } catch {
      trackJoinFormSubmitFallback(submitFlags);
      triggerSecondaryAws();
      triggerEmailNotification();
      postToGoogleForm(fields);
      setFinished(true);
      requestAnimationFrame(() => doneLinkRef.current?.focus({ preventScroll: true }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeOffering = openTopic ? OFFERINGS[openTopic] : null;

  return (
    <>
      <SEO
        title="GenMyō | Hear yourself more clearly"
        description="GenMyō is your guide to inner wellness, on WhatsApp. The Mirror, your 24x7 AI agent, brings you reflection cards, wellness practices, guides and your life journey's journal. Free to begin."
        canonical="/landing"
        noindex
      />

      <div className="lp">
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id="lp-sketch" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves={2} seed={7} />
            <feDisplacementMap in="SourceGraphic" scale={1.8} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>

        <header className="lp-top">
          <Link className="lp-brand" to="/">
            <img src="/genmyo-orb-gold.png" alt="" width={30} height={30} />
            <span>GenMyō</span>
          </Link>
          <nav className="lp-links" aria-label="More about GenMyō">
            <Link to="/how-it-works">How it works</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/organisations">Organisations</Link>
          </nav>
          <button className="lp-jump" type="button" onClick={goJoin}>
            Sign up free
          </button>
        </header>

        <section className="lp-brief" aria-labelledby="lp-headline">
          <h1 id="lp-headline">Hear yourself more clearly.</h1>
          <p className="lp-lead">
            Life moves fast. GenMyō puts The Mirror, your <strong>24x7 AI agent</strong>, by your side, so clarity,
            practices and guides are always <strong>one message away</strong>. Free to begin, so don&apos;t wait for a
            harder day.
          </p>
          <p className="lp-meaning">Gen means across generations. Myō means to revive, rejuvenate and light up.</p>
          <p className="lp-story">
            <Link className="lp-pill lp-pill-gold" to="/founders-story">
              Read the founder&apos;s story
            </Link>
            <Link className="lp-pill lp-pill-ink" to="/philosophy">
              Explore our philosophy
            </Link>
          </p>
        </section>

        <main className="lp-stage" ref={stageRef}>
          <svg className="lp-branches" ref={branchesRef} aria-hidden="true" />

          <button
            className="lp-node lp-n-practice"
            type="button"
            aria-haspopup="dialog"
            onClick={(e) => openPop("practice", e.currentTarget)}
          >
            <span className="lp-blob lp-c-practice">
              <TopicArt topic="practice" />
              <i className="lp-plus" aria-hidden="true">+</i>
            </span>
            <b>Wellness practices</b>
            <small>Audio, video and breathing</small>
          </button>

          <button
            className="lp-node lp-n-guides"
            type="button"
            aria-haspopup="dialog"
            onClick={(e) => openPop("guides", e.currentTarget)}
          >
            <span className="lp-blob lp-c-guides">
              <TopicArt topic="guides" />
              <i className="lp-plus" aria-hidden="true">+</i>
            </span>
            <b>Guides</b>
            <small>Mindfulness guides and mentors</small>
          </button>

          <button
            className="lp-node lp-n-reflection"
            type="button"
            aria-haspopup="dialog"
            onClick={(e) => openPop("reflection", e.currentTarget)}
          >
            <span className="lp-blob lp-c-reflection">
              <TopicArt topic="reflection" />
              <i className="lp-plus" aria-hidden="true">+</i>
            </span>
            <b>Daily Reflection Cards</b>
            <small>A gentle thought each day</small>
          </button>

          <button
            className="lp-node lp-n-journal"
            type="button"
            aria-haspopup="dialog"
            onClick={(e) => openPop("journal", e.currentTarget)}
          >
            <span className="lp-blob lp-c-journal">
              <TopicArt topic="journal" />
              <i className="lp-plus" aria-hidden="true">+</i>
            </span>
            <b>Your life journey&apos;s journal</b>
            <small>Your journey, kept</small>
          </button>

          <section className="lp-center" ref={centerRef} aria-label="The Mirror">
            <div className="lp-halo">
              <div className="lp-buddy" ref={buddyRef} data-mood={mood} role="img" aria-label="The Mirror">
                <MirrorSvg gradientId="lp-glass" />
              </div>
              <button
                className="lp-mirror-hit"
                type="button"
                aria-label="About The Mirror"
                aria-haspopup="dialog"
                onClick={(e) => openPop("mirror", e.currentTarget)}
              />
            </div>
            <p className="lp-tap">Tap The Mirror, or anything around it, to explore</p>
          </section>

          <p className="lp-more">Everything reaches you through The Mirror, and so much more.</p>
        </main>

        <section className="lp-join" id="join" ref={joinRef} aria-labelledby="lp-join-h">
          <p className="lp-moment">My First Moment · about a minute</p>
          <div className="lp-bar" aria-hidden="true">
            <i style={{ width: finished ? "100%" : `${((step + 1) / 3) * 100}%` }} />
          </div>
          {!finished && <p className="lp-stepno">Step {step + 1} of 3</p>}
          <h2 id="lp-join-h">{finished ? `You're in, ${name.trim()}.` : HEADS[step]}</h2>

          <div className="lp-buddy mini" data-mood="listen" role="img" aria-label="The Mirror">
            <MirrorSvg gradientId="lp-glass2" />
          </div>

          {!finished ? (
            <form className="lp-form" onSubmit={handleSubmit} noValidate>
              <div hidden={step !== 0}>
                <label htmlFor="lp-f-name">Name</label>
                <input
                  id="lp-f-name"
                  ref={nameRef}
                  name="name"
                  type="text"
                  autoComplete="given-name"
                  maxLength={60}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                />
              </div>

              <div hidden={step !== 1}>
                <label htmlFor="lp-f-country">Country</label>
                <select
                  id="lp-f-country"
                  ref={countryRef}
                  name="country"
                  value={country}
                  onChange={(e) => handleCountryChange(e.target.value)}
                >
                  <option value="">Choose a country</option>
                  {COUNTRIES.map(([n]) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <label htmlFor="lp-f-whatsapp">WhatsApp number</label>
                <input
                  id="lp-f-whatsapp"
                  ref={whatsappRef}
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Include your country code"
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    setError("");
                  }}
                />
                <label htmlFor="lp-f-email">Email</label>
                <input
                  id="lp-f-email"
                  ref={emailRef}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />
              </div>

              <div hidden={step !== 2}>
                <label htmlFor="lp-f-birthDate">Date of birth</label>
                <input
                  id="lp-f-birthDate"
                  ref={birthDateRef}
                  name="birthDate"
                  type="date"
                  autoComplete="bday"
                  value={birthDate}
                  onChange={(e) => {
                    setBirthDate(e.target.value);
                    setError("");
                  }}
                />
                <p className="lp-hint">GenMyō is for adults, aged 18 or older.</p>
                <label className="lp-check" htmlFor="lp-f-terms">
                  <input
                    id="lp-f-terms"
                    ref={termsRef}
                    name="terms"
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => {
                      setTerms(e.target.checked);
                      setError("");
                    }}
                  />
                  <span>
                    I am 18 or older and I agree to the <Link to="/terms">Terms</Link> and{" "}
                    <Link to="/privacy">Privacy Policy</Link>.
                  </span>
                </label>
              </div>

              <p className="lp-error" role="alert">
                {error}
              </p>
              <div className="lp-actions">
                <button
                  type="button"
                  className="lp-btn quiet"
                  onClick={() => {
                    if (step === 0) {
                      stageRef.current?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      setError("");
                      setStep(step - 1);
                      focusStep(step - 1);
                    }
                  }}
                >
                  {step ? "Back" : "Cancel"}
                </button>
                <button type="submit" className="lp-btn" disabled={isSubmitting}>
                  {isSubmitting ? "Creating…" : step === 2 ? "Create my Mirror" : "Continue"}
                </button>
              </div>
              {alreadyRegistered && (
                <p className="lp-hint" style={{ marginTop: 12 }}>
                  Already signed up?{" "}
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsappRedirect("button")}
                    style={{ textDecoration: "underline" }}
                  >
                    Open WhatsApp directly →
                  </a>
                </p>
              )}
            </form>
          ) : (
            <div className="lp-done">
              <p>Open WhatsApp and say hi. The Mirror will begin your first reflection.</p>
              <a
                className="lp-btn"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                ref={doneLinkRef}
                onClick={() => trackWhatsappRedirect("button")}
              >
                Open WhatsApp →
              </a>
            </div>
          )}

          <p className="lp-trust">
            AI-guided reflection, not medical or crisis care. Free to begin.{" "}
            <Link to="/crisis">In crisis? Get help here.</Link>
          </p>

          <div className="lp-next">
            <h3>What happens next</h3>
            <ol>
              <li>Share a few details here</li>
              <li>Open WhatsApp</li>
              <li>Say hi. The Mirror begins your first reflection</li>
            </ol>
          </div>
        </section>

        <section className="lp-closing" aria-labelledby="lp-closing-h">
          <h2 id="lp-closing-h">Begin your journey now</h2>
          <button className="lp-btn" type="button" onClick={goJoin}>
            Sign up free
          </button>
        </section>

        <div
          className={`lp-pop${openTopic ? " open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lp-pop-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePop();
          }}
        >
          <div className="lp-pop-card">
            <button
              className="lp-pop-close"
              ref={popCloseRef}
              type="button"
              aria-label="Close"
              onClick={() => closePop()}
            >
              ×
            </button>
            {openTopic && openTopic !== "mirror" && activeOffering?.blobClass && (
              <div className={`lp-blob lp-pop-art ${activeOffering.blobClass}`}>
                <TopicArt topic={openTopic} />
              </div>
            )}
            <h3 id="lp-pop-title">{activeOffering?.title}</h3>
            <p>{activeOffering?.text}</p>
            {activeOffering?.soon && <p className="lp-soon">{activeOffering.soon}</p>}
            <button
              className="lp-btn"
              ref={popCtaRef}
              type="button"
              onClick={() => {
                closePop(false);
                goJoin();
              }}
            >
              Begin your journey
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Landing;
