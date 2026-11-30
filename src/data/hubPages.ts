/**
 * Hub pages (implementation plan P4-1): /guides, /self-reflection-questions, /alternatives.
 *
 * Job: give every guide, question set and comparison an internal link from a
 * crawlable index (36 pages were orphans in the audit), and give Google/AI
 * engines a clear topic map. Titles and descriptions are pulled from the
 * source data files so hubs never drift from the pages they list.
 */

import { clusterArticles } from "./clusterContent";
import { reflectionQuestionsLibrary } from "./reflectionQuestions";
import { guidePages } from "./guidePages";

export interface HubItem {
  href: string;
  title: string;
  description: string;
}

export interface HubGroup {
  id: string;
  title: string;
  description?: string;
  items: HubItem[];
}

export interface HubQuestionSet {
  title: string;
  questions: string[];
}

export interface HubPageData {
  path: string;
  /** Without brand: SEO adds " | GenMyo". Keep ≤ 51 chars. */
  metaTitle: string;
  /** 120–160 chars. */
  metaDescription: string;
  breadcrumb: string;
  h1: string;
  deck?: string;
  subtitle: string;
  /** Optional 25–50 word answer block (quotable). */
  answer?: string;
  /** Optional "how to use" steps shown before the content. */
  howTo?: { title: string; steps: string[] };
  /** Optional on-page question sets (the content of /self-reflection-questions). */
  questionSets?: { id: string; title: string; intro: string; sets: HubQuestionSet[] };
  groups: HubGroup[];
  note?: string;
  faqs: { q: string; a: string }[];
  crossLinks: { href: string; label: string }[];
  keywords: string[];
  dateModified: string;
}

/* -------------------------------------------------------------------------- */
/* Item builders — single source of truth for titles/descriptions             */
/* -------------------------------------------------------------------------- */

const trimTitle = (t: string) => t.replace(/\s*[|–-]\s*GenMyo\s*$/i, "").trim();

function firstSentence(text: string, max = 150): string {
  const s = text.split(/(?<=[.!?])\s/)[0] ?? text;
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
}

const cluster = (slug: string): HubItem => {
  const a = clusterArticles[slug];
  if (!a) throw new Error(`hubPages: unknown cluster article "${slug}"`);
  return { href: `/${slug}`, title: a.title, description: firstSentence(a.description) };
};

const guide = (path: string): HubItem => {
  const g = guidePages[path];
  if (!g) throw new Error(`hubPages: unknown guide "${path}"`);
  return { href: path, title: `${g.h1}${g.h1Accent ? `: ${g.h1Accent.replace(/\.$/, "")}` : ""}`, description: firstSentence(g.metaDescription) };
};

const situation = (slug: string): HubItem => {
  const q = reflectionQuestionsLibrary[slug];
  if (!q) throw new Error(`hubPages: unknown question set "${slug}"`);
  return {
    href: `/reflection-questions/${slug}`,
    title: `Reflection questions: ${q.situation.toLowerCase()}`,
    description: firstSentence(q.introduction),
  };
};

/** Custom-built pages (not in a data file). */
const page = (href: string, title: string, description: string): HubItem => ({
  href,
  title: trimTitle(title),
  description,
});

/* -------------------------------------------------------------------------- */
/* /guides                                                                    */
/* -------------------------------------------------------------------------- */

const guidesHub: HubPageData = {
  path: "/guides",
  metaTitle: "Guides to Overthinking, Journaling and Clarity",
  metaDescription:
    "Every GenMyo guide in one place: overthinking, starting a journal, feeling stuck, burnout, self-awareness and clarity. Practical, non-clinical, free to read.",
  breadcrumb: "Guides",
  h1: "Guides",
  deck: "Practical, quiet guides for when your head is busy.",
  subtitle:
    "Short, honest reads on overthinking, journaling, feeling stuck and finding clarity. Each one ends with a question you can actually use today.",
  groups: [
    {
      id: "overthinking-and-stress",
      title: "Overthinking, stress and overwhelm",
      description: "For when your mind will not slow down.",
      items: [
        guide("/overthinking"),
        guide("/burnout"),
        cluster("guided-reflection-overwhelm"),
        page(
          "/emotional-check-in",
          "How to Do an Emotional Check-In",
          "Name what you are feeling before you react: one guided question at a time.",
        ),
        cluster("languishing-vs-burnout-vs-depression"),
      ],
    },
    {
      id: "emotions",
      title: "Emotions and feelings",
      description: "Naming what you feel, and what to do when you feel nothing much at all.",
      items: [
        guide("/understand-your-emotions"),
        guide("/feeling-empty"),
        guide("/emotional-check-in-questions"),
      ],
    },
    {
      id: "journaling-and-reflection",
      title: "Journaling and reflection",
      description: "How to start, what to write, and how to keep going without a streak.",
      items: [
        guide("/how-to-start-journaling"),
        guide("/whatsapp-journaling"),
        cluster("guided-reflection"),
        cluster("guided-reflection-end-of-day"),
        cluster("guided-reflection-morning"),
        cluster("guided-reflection-weekly-review"),
        cluster("free-ai-journaling"),
      ],
    },
    {
      id: "feeling-stuck",
      title: "Feeling stuck or lost",
      description: "In life, at work, in your twenties, or busy but going nowhere.",
      items: [
        guide("/feeling-lost-in-life"),
        cluster("feeling-stuck"),
        cluster("feeling-stuck-in-life"),
        cluster("feeling-stuck-but-busy"),
        cluster("feeling-stuck-in-your-20s"),
        cluster("stuck-in-a-job"),
        cluster("just-do-something-doesnt-work"),
        cluster("guided-reflection-career"),
      ],
    },
    {
      id: "clarity-and-decisions",
      title: "Clarity and decisions",
      items: [
        cluster("knowing-what-you-want"),
        cluster("guided-reflection-clarity"),
        cluster("guided-reflection-decision-making"),
      ],
    },
    {
      id: "self-awareness",
      title: "Self-awareness and inner wellness",
      items: [
        guide("/self-discovery"),
        cluster("self-awareness"),
        page(
          "/feeling-disconnected",
          "Feeling Disconnected from Yourself",
          "Numb, on autopilot, unable to name what you feel? Why it happens and a gentle first step back.",
        ),
        cluster("inner-alignment"),
        cluster("quiet-wellness"),
      ],
    },
    {
      id: "our-approach",
      title: "How we think about wellness",
      description: "Why GenMyo asks questions instead of giving advice.",
      items: [
        page(
          "/philosophy",
          "Our philosophy",
          "Why GenMyo is quiet on purpose: no feed, no streaks, no optimisation score.",
        ),
        cluster("philosophy-streaks"),
        cluster("philosophy-self-optimisation-critique"),
        cluster("philosophy-inner-alignment"),
        cluster("philosophy-no-morning-routine"),
        cluster("philosophy-why-wellness-got-loud"),
        cluster("philosophy-growth-at-your-own-pace"),
      ],
    },
    {
      id: "research",
      title: "Research",
      items: [
        page(
          "/100-conversations",
          "The 100 Conversations Report",
          "What 108 anonymised guided reflections taught us about what actually helps when you are stuck.",
        ),
        page("/blog", "The GenMyo Journal", "Notes on reflection, clarity and quiet growth."),
      ],
    },
  ],
  faqs: [
    {
      q: "Are GenMyo's guides free?",
      a: "Yes. Every guide is free to read, with no sign-up. If you want to be asked the questions instead of reading them, The Mirror offers a free two-minute guided reflection on WhatsApp.",
    },
    {
      q: "Are these guides medical or therapy advice?",
      a: "No. They are practical, non-clinical self-reflection guides. GenMyo is not therapy, not a diagnostic tool and not a crisis service. If you are struggling, please speak to a qualified professional.",
    },
    {
      q: "Where should I start?",
      a: "If your mind keeps looping, start with how to stop overthinking. If you want a daily habit, start with how to start journaling. If you feel stuck, start with the feeling stuck guide.",
    },
  ],
  crossLinks: [
    { href: "/self-reflection-questions", label: "Self-reflection questions" },
    { href: "/alternatives", label: "Journaling app comparisons" },
  ],
  keywords: ["overthinking guide", "journaling guide", "self reflection guide", "feeling stuck", "guided reflection"],
  dateModified: "2026-11-04",
};

/* -------------------------------------------------------------------------- */
/* /self-reflection-questions                                                 */
/* -------------------------------------------------------------------------- */

const SITUATIONS = [
  "feeling-stuck-at-work",
  "before-a-big-decision",
  "before-a-career-change",
  "after-a-breakup",
  "after-rejection",
  "cant-sleep",
  "feeling-behind",
  "feeling-numb",
  "overwhelmed",
  "sunday-night",
];

const questionsHub: HubPageData = {
  path: "/self-reflection-questions",
  metaTitle: "Self-Reflection Questions: 40 Honest Questions",
  metaDescription:
    "40 self-reflection questions for adults: daily check-ins, self-discovery, clarity, relationships and work, plus question sets for 10 hard moments in life.",
  breadcrumb: "Self-reflection questions",
  h1: "Self-reflection questions",
  deck: "Forty honest questions, and sets for the hard moments.",
  subtitle:
    "Good questions do more than advice. Pick one, answer it in a sentence or two, and notice what comes up. No blank page required.",
  answer:
    "Self-reflection questions are open questions you ask yourself to understand your thoughts, feelings and choices. The most useful ones are specific, honest and answerable today, such as “What is taking up most of my mind right now?” Answer one at a time, briefly, and end with one small next step.",
  howTo: {
    title: "How to use self-reflection questions",
    steps: [
      "Pick one question, not ten. One honest answer is worth more than a list.",
      "Answer in a sentence or two: on paper, in your notes app or in a chat.",
      "Notice the first answer that comes up, then ask “and what else?” once.",
      "End with one line: “One small thing I could do about this is…”.",
    ],
  },
  questionSets: {
    id: "questions",
    title: "40 self-reflection questions for adults",
    intro: "Grouped by what you need right now. Choose one group, then one question.",
    sets: [
      {
        title: "Daily check-in",
        questions: [
          "What is taking up most of my mind right now?",
          "How am I really feeling, in one word?",
          "What gave me energy today, and what drained it?",
          "What do I need right now that I am not getting?",
          "What am I carrying that I could put down?",
          "What would make the rest of today 10% easier?",
          "What did I avoid today, and why?",
          "What went better than I expected?",
        ],
      },
      {
        title: "Self-discovery",
        questions: [
          "When did I last feel completely like myself?",
          "What matters to me more than I usually admit?",
          "What do people misunderstand about me?",
          "What am I quietly proud of?",
          "What would I do with a free Saturday if nobody was watching?",
          "Which of my habits belong to an older version of me?",
          "What does a good ordinary day look like for me?",
          "What am I curious about lately?",
        ],
      },
      {
        title: "Clarity and decisions",
        questions: [
          "What decision am I putting off, and what is it costing me?",
          "If I already knew the answer, what would it be?",
          "What would I choose if I could not fail?",
          "Whose opinion am I giving too much weight?",
          "What is in my control here, and what is not?",
          "How will this look in a year?",
          "What is the smallest next step I could take this week?",
          "What am I assuming that might not be true?",
        ],
      },
      {
        title: "Relationships",
        questions: [
          "Who do I feel most like myself around?",
          "Which relationship needs more honesty from me?",
          "What have I been wanting to say to someone?",
          "Where am I giving more than I can afford?",
          "Who would I like to thank, and for what?",
          "What do I need from the people closest to me right now?",
          "Which conversation keeps replaying in my head, and what do I actually know about it?",
          "How do I want people to feel after spending time with me?",
        ],
      },
      {
        title: "Work and direction",
        questions: [
          "What part of my work would I keep if I could only keep one?",
          "What am I learning right now?",
          "Am I busy, or am I moving forward?",
          "What would I try if my job title did not matter?",
          "What drained me most at work this week?",
          "What would “enough” look like for me?",
          "What skill would make the next year easier?",
          "Where do I want to be in three years, honestly?",
        ],
      },
    ],
  },
  groups: [
    {
      id: "by-situation",
      title: "Questions for specific moments",
      description: "Short question sets for the times your usual questions do not fit.",
      items: SITUATIONS.map(situation),
    },
    {
      id: "question-guides",
      title: "Question guides",
      description: "Full guides built around a set of questions.",
      items: [guide("/self-discovery"), guide("/emotional-check-in-questions")],
    },
    {
      id: "guided-reflections",
      title: "Guided reflections",
      description: "Longer, structured reflections for a specific time of day or decision.",
      items: [
        cluster("guided-reflection"),
        cluster("guided-reflection-morning"),
        cluster("guided-reflection-end-of-day"),
        cluster("guided-reflection-weekly-review"),
        cluster("guided-reflection-clarity"),
        cluster("guided-reflection-decision-making"),
        cluster("guided-reflection-career"),
        cluster("guided-reflection-overwhelm"),
      ],
    },
  ],
  faqs: [
    {
      q: "What are good self-reflection questions?",
      a: "Good self-reflection questions are open, specific and answerable today. For example: “What is taking up most of my mind right now?”, “What is in my control here?” and “What is the smallest next step I could take?”",
    },
    {
      q: "How many self-reflection questions should I answer?",
      a: "One is enough. Answering a single question honestly, in a sentence or two, is more useful than skimming through a long list.",
    },
    {
      q: "How often should I reflect?",
      a: "A few minutes daily or a few times a week works for most people. Consistency matters more than length.",
    },
    {
      q: "What is the difference between self-reflection and journaling?",
      a: "Self-reflection is the act of looking honestly at your thoughts and choices. Journaling is one way to do it, in writing. You can also reflect by talking, recording voice notes or answering guided questions in a chat.",
    },
    {
      q: "Can someone ask me these questions?",
      a: "Yes. The Mirror by GenMyo is a free guided reflection on WhatsApp that asks one question at a time and waits for your answer. It is not therapy or a crisis service.",
    },
  ],
  crossLinks: [
    { href: "/how-to-start-journaling", label: "How to start journaling" },
    { href: "/guides", label: "All guides" },
  ],
  keywords: [
    "self reflection questions",
    "self reflection questions for adults",
    "daily reflection questions",
    "self discovery questions",
    "reflective questions",
    "guided self reflection questions",
  ],
  dateModified: "2026-11-04",
};

/* -------------------------------------------------------------------------- */
/* /alternatives                                                              */
/* -------------------------------------------------------------------------- */

const alternativesHub: HubPageData = {
  path: "/alternatives",
  metaTitle: "Journaling App Alternatives and Comparisons",
  metaDescription:
    "Compare journaling apps and AI journaling: Rosebud and Stoic alternatives, AI journaling vs therapy, privacy, free options and journaling on WhatsApp.",
  breadcrumb: "Comparisons",
  h1: "Comparisons",
  deck: "Journaling apps, AI journaling and the alternatives.",
  subtitle:
    "If you are choosing a way to reflect, these pages compare the options side by side, including when GenMyo is not the right fit.",
  groups: [
    {
      id: "app-alternatives",
      title: "Journaling app alternatives",
      items: [
        page(
          "/alternatives/rosebud",
          "Rosebud Journal Alternative",
          "How Rosebud's AI journal compares with guided reflection on WhatsApp.",
        ),
        page(
          "/alternatives/stoic",
          "Stoic App Alternative",
          "A Stoic journaling alternative without streaks, compared with The Mirror on WhatsApp.",
        ),
      ],
    },
    {
      id: "ai-journaling",
      title: "AI journaling, compared",
      items: [
        cluster("ai-journaling-vs-therapy"),
        cluster("is-ai-journaling-private"),
        cluster("free-ai-journaling"),
      ],
    },
    {
      id: "ways-to-journal",
      title: "Ways to journal",
      items: [guide("/whatsapp-journaling"), guide("/how-to-start-journaling"), cluster("guided-reflection")],
    },
  ],
  note:
    "These comparisons are written by GenMyo, so we are not a neutral party. We link to every product we mention so you can check its current features and pricing yourself.",
  faqs: [
    {
      q: "What is the best journaling app?",
      a: "It depends on how you like to reflect. If you enjoy writing long entries, a dedicated journaling app or a notebook works well. If the blank page stops you, a guided option that asks one question at a time, like The Mirror on WhatsApp, can be easier to keep up.",
    },
    {
      q: "Is there a journaling app that doesn't need a download?",
      a: "Yes. The Mirror by GenMyo runs inside WhatsApp, so there is no separate app to install. You sign up once on genmyo.ai in about 30 seconds.",
    },
    {
      q: "Can AI journaling replace therapy?",
      a: "No. AI journaling can help you organise your thoughts, but it cannot diagnose or treat anything. If you are struggling, please speak to a qualified professional.",
    },
  ],
  crossLinks: [
    { href: "/guides", label: "All guides" },
    { href: "/self-reflection-questions", label: "Self-reflection questions" },
  ],
  keywords: [
    "journaling app alternatives",
    "rosebud alternative",
    "stoic app alternative",
    "ai journaling app",
    "journaling app without download",
  ],
  dateModified: "2026-11-04",
};

export const hubPages: Record<string, HubPageData> = {
  [guidesHub.path]: guidesHub,
  [questionsHub.path]: questionsHub,
  [alternativesHub.path]: alternativesHub,
};

export const hubPaths = Object.keys(hubPages);

/** Map legacy cluster categories to the hub that now owns them (breadcrumbs + eyebrow labels). */
export const CATEGORY_HUB: Record<string, { href: string; label: string }> = {
  "Commercial Comparison": { href: "/alternatives", label: "Comparisons" },
  "Informational (Stuck)": { href: "/guides", label: "Guides" },
  "Link Magnet (Reflections)": { href: "/self-reflection-questions", label: "Self-reflection questions" },
  "Brand Moat": { href: "/guides", label: "Guides" },
};
