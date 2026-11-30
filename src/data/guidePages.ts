/**
 * Demand-led guide pages (implementation plan P5).
 *
 * Keyword sources: GENMYO_SEO_GEO_CONVERSION_AUDIT.md §7.2 (Google Trends IN/SG),
 * §10.3 (People-also-ask + related searches) and §11.3 (AI-engine tests).
 *
 * Content rules (plan "Page brief standard" + A2 content QA):
 *  - 25–50 word standalone answer block first (quotable by AI engines)
 *  - H2s phrased as the questions people actually search
 *  - non-clinical: no diagnosis/treatment claims, crisis signposting on every page
 *  - every number sourced (100 Conversations, n = 108, self-reported)
 *  - one CTA: guided reflection → /join?context=<slug> (form always stays)
 */

export type GuideLang = "en" | "hi";

export interface GuideStep {
  name: string;
  text: string;
}

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  /** Short, quotable 1–2 sentence lead answer shown in bold-ish style. */
  lead?: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: GuideStep[];
  table?: GuideTable;
  /** Grouped prompt lists (e.g. "30 journal prompts"). */
  promptGroups?: { title: string; prompts: string[] }[];
  /** Internal links rendered under the section. */
  links?: { href: string; label: string }[];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideUi {
  answerLabel: string;
  takeaways: string;
  onThisPage: string;
  starterTitle: string;
  starterIntro: string;
  faqTitle: string;
  relatedTitle: string;
  ctaButton: string;
  ctaSub: string;
  inlineCtaTitle: string;
  inlineCtaText: string;
  byline: string;
  updated: string;
  readTime: string;
  home: string;
  safety: string;
  safetyLink: string;
}

export interface GuidePageData {
  path: string;
  /** Hero animation: thoughts (overthinking), page (journaling), chat (WhatsApp). */
  heroArt?: "thoughts" | "page" | "chat" | "words" | "ember" | "gauge" | "compass" | "layers" | "energy";
  /** Health-adjacent page awaiting qualified review: noindex + kept out of sitemap/llms until false. */
  needsReview?: boolean;
  lang: GuideLang;
  /** Without brand: SEO adds " | GenMyo". Keep ≤ 51 chars. */
  metaTitle: string;
  /** 120–160 chars. */
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  subtitle: string;
  /** 25–50 words, standalone, quotable. */
  answer: string;
  takeaways: string[];
  datePublished: string;
  dateModified: string;
  readMinutes: number;
  joinContext: string;
  primaryKeyword: string;
  keywords: string[];
  sections: GuideSection[];
  /** Section id whose steps become HowTo schema. */
  howToSectionId?: string;
  /** Insert the inline CTA after this section id. */
  inlineCtaAfter?: string;
  starterQuestions: string[];
  faqs: GuideFaq[];
  related: { href: string; label: string }[];
  alternates?: { hrefLang: string; path: string }[];
  closingHeading: string;
  ui?: Partial<GuideUi>;
}

export const DEFAULT_GUIDE_UI: GuideUi = {
  answerLabel: "The short answer",
  takeaways: "Key takeaways",
  onThisPage: "On this page",
  starterTitle: "Questions to start with",
  starterIntro: "Pick one. Answer it honestly, in a sentence or two. That is enough for today.",
  faqTitle: "Frequently asked questions",
  relatedTitle: "Keep reading",
  ctaButton: "Try a 2-minute guided reflection",
  ctaSub: "Free, about two minutes, inside WhatsApp. No app to download.",
  inlineCtaTitle: "Prefer to be asked the questions?",
  inlineCtaText:
    "The Mirror is a guided reflection inside WhatsApp. It asks one question at a time, waits for you, and never gives a lecture.",
  byline: "By the GenMyo team",
  updated: "Updated",
  readTime: "minute read",
  home: "Home",
  safety:
    "GenMyo is not therapy, not a diagnostic tool and not a crisis service. If you feel unsafe or overwhelmed, please contact local emergency services or a crisis line.",
  safetyLink: "Crisis support",
};

const RESEARCH_LINE =
  "In GenMyo's analysis of 108 guided reflections (January–June 2026), 89% of participants said one well-formed question was more useful than direct advice, and 74% said they felt less tension after putting their main dilemma into words (self-reported).";

/* -------------------------------------------------------------------------- */
/* /overthinking                                                              */
/* -------------------------------------------------------------------------- */

const overthinking: GuidePageData = {
  path: "/overthinking",
  heroArt: "thoughts",
  lang: "en",
  metaTitle: "How to Stop Overthinking (Even at Night): 9 Ways",
  metaDescription:
    "Why you overthink, how to stop overthinking at night, the 3-3-3 rule, and a free 2-minute guided reflection on WhatsApp that turns a loop into one next step.",
  eyebrow: "Overthinking",
  h1: "How to Stop Overthinking",
  h1Accent: "and get one clear thought back.",
  subtitle:
    "Overthinking is not a character flaw. It is a loop. These are practical, non-clinical ways to interrupt it: during the day, at night, and in relationships.",
  answer:
    "To stop overthinking, interrupt the loop instead of arguing with it. Name the one thought that keeps repeating, get it out of your head in writing, and ask one question about it, such as “What is actually in my control here?” Then choose one small next step and let the rest wait.",
  takeaways: [
    "Overthinking means going over the same thoughts again and again without reaching a decision or feeling better.",
    "The fastest interruption is to name the loop in one sentence and write it down outside your head.",
    "One better question helps more than more answers: “What do I actually know, and what am I assuming?”",
    "The 3-3-3 rule (see 3 things, hear 3 sounds, move 3 body parts) is a quick grounding exercise to come back to the present.",
    "At night, park the thought on a “tomorrow list” instead of solving it in bed.",
    "If overthinking is constant, affects sleep or work for weeks, or comes with panic or very low mood, talk to a professional.",
  ],
  datePublished: "2026-11-04",
  dateModified: "2026-11-04",
  readMinutes: 9,
  joinContext: "overthinking",
  primaryKeyword: "how to stop overthinking",
  keywords: [
    "how to stop overthinking",
    "overthinking",
    "overthinking meaning",
    "how to stop overthinking at night",
    "3-3-3 rule for overthinking",
    "why do I overthink",
    "signs of overthinking",
    "how to stop overthinking everything",
    "overthinking in relationships",
    "overthinking and anxiety",
    "how to stop being an overthinker",
  ],
  sections: [
    {
      id: "what-is-overthinking",
      heading: "What is overthinking?",
      lead:
        "Overthinking means repeatedly going over the same thoughts without reaching a decision or feeling any better. Thinking moves you toward a choice; overthinking circles back to where it started.",
      paragraphs: [
        "It usually takes one of two shapes. Rumination looks backwards: replaying a conversation, a mistake or something you wish you had said. Worry looks forwards: a chain of “what ifs” about something that has not happened yet.",
        "Almost everyone overthinks sometimes, especially before a big decision, after a difficult conversation or when life feels uncertain. Overthinking on its own is a thinking pattern, not a diagnosis.",
      ],
    },
    {
      id: "signs-of-overthinking",
      heading: "Signs you are overthinking",
      lead: "You are probably overthinking when thinking about something makes you more tired, not more clear.",
      bullets: [
        "You replay conversations and messages, looking for what you “should have” said.",
        "You ask yourself the same question many times and never land on an answer.",
        "Small decisions (what to reply, what to order, what to wear) take far too long.",
        "You keep seeking reassurance from friends, search engines or AI, and it only helps for a few minutes.",
        "You lie awake at night with your mind running through scenarios.",
        "You imagine worst-case outcomes and treat them as likely.",
        "You feel mentally exhausted after “thinking it through”, but nothing has changed.",
      ],
    },
    {
      id: "why-do-i-overthink",
      heading: "Why do I overthink everything?",
      lead:
        "Most overthinking is the mind trying to protect you from uncertainty or from making a mistake. The intention is good; the method just does not work.",
      bullets: [
        "Uncertainty: when you cannot know the outcome, the mind keeps running simulations.",
        "An unmade decision: an open question uses up attention until it is closed or consciously parked.",
        "Fear of getting it wrong: perfectionism turns every choice into a test.",
        "Tiredness and stress: a tired brain is worse at letting go of a thought.",
        "A thought that has never been said out loud: it stays vague, so it stays loud.",
      ],
      paragraphs: [
        "Noticing which of these is behind your loop is already useful. It tells you whether you need information, a decision, rest, or simply to say the thing in words.",
      ],
    },
    {
      id: "how-to-stop-overthinking",
      heading: "How to stop overthinking: 9 ways that actually help",
      lead:
        "You cannot think your way out of a thinking loop. These steps work because they change what you are doing, not just what you are thinking.",
      steps: [
        {
          name: "Name the loop in one sentence",
          text: "Write the thought as a single plain sentence, for example “I'm worried my manager is unhappy with me.” A named thought is smaller than a vague one.",
        },
        {
          name: "Get it out of your head",
          text: "Write it on paper, in a notes app or in a chat. Externalising a thought gives your working memory something else to hold on to.",
        },
        {
          name: "Ask one better question instead of looking for more answers",
          text: "Try “What do I actually know, and what am I assuming?” or “If a friend told me this, what would I ask them?” One good question usually does more than ten articles.",
        },
        {
          name: "Separate what you can control from what you cannot",
          text: "Draw two columns. Act on the first. For the second, write “not mine to solve today” and stop there.",
        },
        {
          name: "Give worry a time slot",
          text: "Pick 10–15 minutes later in the day as a “worry window”. When the thought shows up earlier, note it down and save it for that slot.",
        },
        {
          name: "Choose the smallest next step",
          text: "Not the whole solution. Just one step you could take in the next 24 hours: send the message, ask the question, book the appointment, or decide to wait.",
        },
        {
          name: "Use the 3-3-3 rule to come back to the present",
          text: "Name 3 things you can see, 3 sounds you can hear, and move 3 parts of your body. It takes under a minute and pulls attention out of the loop.",
        },
        {
          name: "Move your body for a few minutes",
          text: "A short walk, stretching or climbing the stairs changes your state faster than another round of thinking.",
        },
        {
          name: "Stop re-checking and reassurance-seeking",
          text: "Re-reading the message, re-asking the friend or re-searching the symptom feeds the loop. Decide once, then leave it alone for a set time.",
        },
      ],
    },
    {
      id: "3-3-3-rule",
      heading: "What is the 3-3-3 rule for overthinking?",
      lead:
        "The 3-3-3 rule is a quick grounding exercise: look around and name 3 things you can see, listen for 3 sounds you can hear, then move 3 parts of your body.",
      paragraphs: [
        "It is a popular, simple technique for pulling attention back into the present moment when your thoughts are racing. It does not solve the problem you were thinking about; it gives you enough calm to look at it clearly.",
        "A good pattern is: 3-3-3 first to settle, then one honest question about the thought, then one next step.",
      ],
    },
    {
      id: "overthinking-at-night",
      heading: "How to stop overthinking at night",
      lead:
        "Night-time overthinking is common because the day's distractions are gone and you are tired. The goal is not to solve the problem in bed, but to park it until morning.",
      bullets: [
        "Keep a notepad (or a chat with yourself) by the bed and write the thought down as a single sentence.",
        "Add it to a “tomorrow list” with one possible next step. Your mind relaxes when it trusts the thought will not be lost.",
        "Do a short end-of-day reflection earlier in the evening, so fewer open loops follow you to bed.",
        "Put the phone away from the bed: doom-scrolling and re-reading messages restart the loop.",
        "If you have been awake for a long time, get up, keep the lights low and do something quiet until you feel sleepy.",
      ],
      links: [
        { href: "/reflection-questions/cant-sleep", label: "Reflection questions for when you can't sleep" },
        { href: "/guided-reflection-end-of-day", label: "A guided end-of-day reflection" },
      ],
    },
    {
      id: "overthinking-in-relationships",
      heading: "Overthinking in relationships",
      lead:
        "Relationship overthinking usually means reading meaning into small signals: a short reply, a delay, a tone. The fix is to separate what happened from the story you have added to it.",
      bullets: [
        "Write down only the facts: “She replied with ‘ok’ after two hours.”",
        "Then write the story you are telling yourself: “She is annoyed with me.”",
        "Ask: “What else could explain this?” List two other possibilities.",
        "If it still matters tomorrow, ask the person directly and kindly. One honest conversation ends more loops than a week of guessing.",
      ],
      links: [{ href: "/reflection-questions/after-a-breakup", label: "Reflection questions after a breakup" }],
    },
    {
      id: "overthinking-vs-problem-solving",
      heading: "Overthinking vs problem-solving: what is the difference?",
      lead: "Problem-solving ends in a decision or a next step. Overthinking ends in more questions.",
      table: {
        caption: "How to tell useful thinking from a loop",
        headers: ["", "Overthinking", "Problem-solving"],
        rows: [
          ["Direction", "Circles back to the same point", "Moves toward a decision"],
          ["Focus", "What if…? Why did I…?", "What's the next step?"],
          ["Ends with", "More questions, more doubt", "An action, or a choice to wait"],
          ["How it feels", "Draining, restless", "Lighter, even if the answer is hard"],
        ],
      },
      paragraphs: [
        "Overthinking and anxiety are related but not the same. Overthinking is a thinking pattern most people experience. Anxiety disorders are health conditions that only a qualified professional can assess. If your overthinking feels constant or uncontrollable, that is worth talking to someone about.",
      ],
    },
    {
      id: "guided-reflection-for-overthinking",
      heading: "How guided reflection helps with overthinking",
      lead:
        "Guided reflection replaces the open-ended loop with one question at a time, so your attention has somewhere specific to go.",
      paragraphs: [
        "The Mirror, GenMyo's guided reflection, runs inside WhatsApp. You share what is on your mind, and it asks one slow question at a time: no advice, no lecture, no streaks. A session takes about two minutes, and it ends with a clearer view of the thought, not a to-do list.",
        RESEARCH_LINE,
      ],
      links: [
        { href: "/100-conversations", label: "Read the 100 Conversations report" },
        { href: "/how-it-works", label: "How The Mirror works" },
      ],
    },
    {
      id: "when-to-get-help",
      heading: "When to talk to a professional",
      lead:
        "Self-help is for everyday overthinking. Please speak to a doctor, counsellor or psychologist if any of the following are true.",
      bullets: [
        "Overthinking is constant and has affected your sleep, work or relationships for several weeks.",
        "It comes with panic attacks, a racing heart or feeling unable to breathe.",
        "You feel low, hopeless or numb most days.",
        "You have thoughts of harming yourself. If so, please contact local emergency services or a crisis line now.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "how-to-stop-overthinking",
  inlineCtaAfter: "how-to-stop-overthinking",
  starterQuestions: [
    "What is the one thought I keep coming back to?",
    "What do I actually know here, and what am I assuming?",
    "What part of this is in my control today?",
    "If a friend had this thought, what would I ask them?",
    "What is the smallest next step I could take?",
    "What can safely wait until tomorrow?",
  ],
  faqs: [
    {
      q: "How do I stop being an overthinker?",
      a: "Treat overthinking as a habit, not an identity. Each time you notice a loop, name it in one sentence, write it down, ask one question about it and choose one small next step. Over a few weeks, the loops get shorter because your mind learns they have somewhere to go.",
    },
    {
      q: "What is the 3-3-3 rule for overthinking?",
      a: "It is a grounding exercise: name 3 things you can see, 3 sounds you can hear, and move 3 parts of your body. It brings your attention back to the present in under a minute, which makes it easier to look at the original thought calmly.",
    },
    {
      q: "Is overthinking bad for you?",
      a: "Occasional overthinking is normal. When it becomes constant, it can drain your energy, disturb sleep and make decisions harder. If it is affecting your daily life for weeks, it is worth speaking to a professional.",
    },
    {
      q: "Why do I overthink everything?",
      a: "Usually because of uncertainty, an unmade decision, fear of making a mistake, or tiredness. Your mind keeps running scenarios to feel prepared. Naming the real reason (do you need information, a decision, rest or to say something?) helps you choose what to do next.",
    },
    {
      q: "How do I stop overthinking at night?",
      a: "Write the thought down as one sentence, add one possible next step to a “tomorrow list”, and keep your phone away from the bed. A short reflection earlier in the evening also means fewer open loops at bedtime.",
    },
    {
      q: "Is overthinking a mental illness?",
      a: "No. Overthinking on its own is a common thinking pattern, not a diagnosis. It can be part of conditions such as anxiety or depression, which only a qualified professional can assess. If you are worried, speak to a doctor or counsellor.",
    },
    {
      q: "Can journaling help with overthinking?",
      a: "Yes, for many people. Writing a thought down moves it out of your head and makes it concrete. Guided journaling, where you answer one question at a time, works well for overthinkers because it avoids the blank page.",
    },
    {
      q: "How does GenMyo help with overthinking?",
      a: "The Mirror by GenMyo is a free guided reflection inside WhatsApp. It asks one question at a time to help you see a looping thought clearly. It takes about two minutes, needs no app download, and is not therapy or a crisis service.",
    },
  ],
  related: [
    { href: "/how-to-start-journaling", label: "How to start journaling" },
    { href: "/guided-reflection-overwhelm", label: "Guided reflection for overwhelm" },
    { href: "/emotional-check-in", label: "How to do an emotional check-in" },
    { href: "/reflection-questions/cant-sleep", label: "Questions for when you can't sleep" },
    { href: "/whatsapp-journaling", label: "Journaling on WhatsApp" },
  ],
  closingHeading: "One thought. One question. About two minutes.",
};

/* -------------------------------------------------------------------------- */
/* /how-to-start-journaling                                                   */
/* -------------------------------------------------------------------------- */

const startJournaling: GuidePageData = {
  path: "/how-to-start-journaling",
  heroArt: "page",
  lang: "en",
  metaTitle: "How to Start Journaling (Without the Blank Page)",
  metaDescription:
    "New to journaling? How to start, what to write, 30 journal prompts for beginners, the main types of journaling, and how to keep going even if you hate writing.",
  eyebrow: "Journaling for beginners",
  h1: "How to Start Journaling",
  h1Accent: "without staring at a blank page.",
  subtitle:
    "You do not need a beautiful notebook, a morning routine or an hour a day. You need one question and two minutes. Here is how to start, what to write, and how to keep going.",
  answer:
    "To start journaling, skip the blank page and begin with one question. Set a two-minute timer, answer a simple prompt such as “What's taking up most of my mind today?”, and write whatever comes without editing. Do it at the same time each day, and let short entries count.",
  takeaways: [
    "Journaling is writing down your thoughts and feelings to understand them better. Any format works: paper, notes app, voice note or chat.",
    "Start with two minutes and one question. Short and regular beats long and rare.",
    "Attach journaling to something you already do daily, such as your first tea or the commute home.",
    "When you don't know what to write, answer a prompt. There are 30 beginner prompts below.",
    "Skip streaks. Missing a day is normal; just start again with one line.",
    "If writing feels like a chore, try guided journaling, where questions are asked for you.",
  ],
  datePublished: "2026-11-04",
  dateModified: "2026-11-04",
  readMinutes: 10,
  joinContext: "start-journaling",
  primaryKeyword: "how to start journaling",
  keywords: [
    "how to start journaling",
    "journaling for beginners",
    "how to journal",
    "what to write in a journal",
    "journal prompts for beginners",
    "how to start journaling and what to write",
    "types of journaling",
    "is it healthy to journal daily",
    "journaling for mental health",
    "guided journaling",
    "how to start journaling for self improvement",
  ],
  sections: [
    {
      id: "what-is-journaling",
      heading: "What is journaling?",
      lead:
        "Journaling is the practice of writing down your thoughts, feelings and experiences so you can understand them better. Unlike a diary, which records what happened, a journal is mainly about what it meant to you.",
      paragraphs: [
        "There is no correct format. A journal can be a paper notebook, a notes app, voice notes, or a chat where you answer questions. What matters is that thoughts move from your head into words, where you can look at them.",
      ],
    },
    {
      id: "benefits-of-journaling",
      heading: "Why journal? The benefits people notice",
      lead:
        "Most people journal for clarity: putting a thought into words makes it smaller, more specific and easier to act on.",
      bullets: [
        "Clearer thinking: vague worries become specific sentences you can respond to.",
        "Better decisions: writing out options shows you what you already prefer.",
        "Noticing patterns: over weeks, you see what drains you and what helps.",
        "Less mental clutter: thoughts parked on a page stop circling in your head.",
        "Knowing yourself better: regular honest answers build self-awareness.",
      ],
      paragraphs: [
        "Psychologists have studied “expressive writing” since the 1980s, and many people find it helps them process difficult experiences. Journaling is a self-reflection habit, though, not a treatment, and it does not replace professional support when you need it.",
      ],
    },
    {
      id: "how-to-start",
      heading: "How to start journaling: 7 simple steps",
      lead: "The best journaling habit is the one small enough to survive a busy week.",
      steps: [
        {
          name: "Pick the easiest format for you",
          text: "Paper, a notes app, or a chat. If you are always on your phone, a phone-based journal will get used more than a notebook in a drawer.",
        },
        {
          name: "Attach it to something you already do",
          text: "After your first tea, on the commute home, or just before bed. A fixed cue removes the daily decision.",
        },
        {
          name: "Start with two minutes",
          text: "Set a timer. Two honest minutes are better than a 30-minute plan you never start.",
        },
        {
          name: "Use one prompt instead of a blank page",
          text: "Answer one question, for example “What's taking up most of my mind today?” Prompts remove the hardest part: knowing where to begin.",
        },
        {
          name: "Write without editing",
          text: "Spelling, grammar and handwriting do not matter. Nobody else will read it. Write the way you would talk to yourself.",
        },
        {
          name: "End with one line",
          text: "Finish with “One thing I noticed:” or “One small next step:”. This turns reflection into clarity.",
        },
        {
          name: "Forget streaks",
          text: "Missing a day is not failure. When you come back, write one line. Consistency over months matters more than an unbroken chain.",
        },
      ],
    },
    {
      id: "what-to-write",
      heading: "What to write in a journal (when you don't know what to say)",
      lead: "If you don't know what to write, write about what is taking up the most space in your mind right now, even if it seems small.",
      bullets: [
        "One thing that is bothering you, and why.",
        "A decision you keep putting off, and what each option would feel like.",
        "How your body feels today: tired, tense, restless, calm?",
        "A conversation you keep replaying.",
        "Something that went better than expected.",
        "What you need more of this week, and what you need less of.",
        "If nothing comes: “I don't know what to write because…” and keep going.",
      ],
    },
    {
      id: "journal-prompts-for-beginners",
      heading: "30 journal prompts for beginners",
      lead: "Pick one prompt per day. Do not answer all of them; one honest answer is enough.",
      promptGroups: [
        {
          title: "Daily check-in",
          prompts: [
            "What's taking up most of my mind today?",
            "How am I actually feeling right now, in one word?",
            "What drained my energy today?",
            "What gave me energy today?",
            "What do I need right now that I'm not getting?",
            "What am I carrying that I could put down?",
          ],
        },
        {
          title: "Clarity and decisions",
          prompts: [
            "What decision am I avoiding, and why?",
            "If I already knew the answer, what would it be?",
            "What would I do if I wasn't afraid of getting it wrong?",
            "What is in my control here, and what isn't?",
            "What's the smallest next step I could take this week?",
            "Whose opinion am I worrying about too much?",
          ],
        },
        {
          title: "Self-discovery",
          prompts: [
            "When did I last feel completely like myself?",
            "What matters to me more than I admit?",
            "What do I keep saying I'll do “one day”?",
            "What would I like people to understand about me?",
            "What am I proud of that nobody knows about?",
            "What does a good ordinary day look like for me?",
          ],
        },
        {
          title: "Stress and overthinking",
          prompts: [
            "What is the one thought I keep coming back to?",
            "What do I actually know, and what am I assuming?",
            "What's the worst realistic outcome, and could I handle it?",
            "What can wait until tomorrow?",
            "If a friend felt this way, what would I tell them?",
            "What would make tonight 10% easier?",
          ],
        },
        {
          title: "Gratitude and growth",
          prompts: [
            "What is one small thing that went right today?",
            "Who made my week a little better?",
            "What did I learn about myself this month?",
            "What am I better at now than a year ago?",
            "What am I looking forward to?",
            "What would I like to remember about this period of my life?",
          ],
        },
      ],
    },
    {
      id: "types-of-journaling",
      heading: "Types of journaling: which one should you try?",
      lead: "Different types of journaling suit different goals. Beginners usually do best with prompt-based or guided journaling.",
      table: {
        caption: "Common types of journaling compared",
        headers: ["Type", "What it is", "Good for"],
        rows: [
          ["Prompt-based journaling", "Answering one question per entry", "Beginners, anyone who hates the blank page"],
          ["Guided journaling", "Questions are asked for you, one at a time (app, book or chat)", "Overthinkers, busy people, staying consistent"],
          ["Free writing / morning pages", "Writing continuously for a set time or number of pages", "Clearing mental clutter, creativity"],
          ["Gratitude journaling", "Listing a few things you're grateful for", "Noticing what's going well"],
          ["Reflective (end-of-day) journaling", "Reviewing what happened and what it meant", "Learning from your days, sleeping with fewer open loops"],
          ["Bullet journaling", "Short notes, lists and trackers in one notebook", "Organising tasks and habits"],
          ["Voice or chat journaling", "Speaking or messaging instead of writing", "People who think out loud or live on their phone"],
        ],
      },
    },
    {
      id: "how-often",
      heading: "How often should you journal, and for how long?",
      lead:
        "For most beginners, two to ten minutes a day, or a few times a week, is plenty. Regularity matters more than length.",
      paragraphs: [
        "Is it healthy to journal daily? For most people, yes. A short daily entry helps you notice patterns. If you find journaling turns into going over the same worries again and again, switch to prompts that end with a next step, or try guided questions instead of free writing.",
        "The best time to journal is the time you will actually do it. Mornings suit planning and intention; evenings suit reflection and letting the day go.",
      ],
    },
    {
      id: "why-people-quit",
      heading: "Why most people quit journaling (and how to keep going)",
      lead: "People rarely quit because journaling does not work. They quit because the habit is too big, too vague or too guilt-driven.",
      table: {
        headers: ["Why people stop", "What to do instead"],
        rows: [
          ["The blank page feels intimidating", "Use one prompt or let someone ask you a question"],
          ["Entries feel like they must be long or profound", "Allow one-line entries; they count"],
          ["A broken streak feels like failure", "Drop streaks; just restart with one line"],
          ["No time", "Two minutes, attached to something you already do"],
          ["“I hate writing”", "Try voice notes or chat-based guided reflection"],
        ],
      },
      links: [{ href: "/philosophy-streaks", label: "Why we don't believe in streaks" }],
    },
    {
      id: "guided-journaling-on-whatsapp",
      heading: "Try guided journaling on WhatsApp",
      lead:
        "If a notebook or another app is the barrier, journal where you already are. The Mirror by GenMyo asks one reflective question at a time inside WhatsApp.",
      paragraphs: [
        "You sign up once on genmyo.ai (about 30 seconds), then reflect in a normal WhatsApp chat. There is no app to download, no streaks and no advice: just questions, asked slowly, so you can hear yourself think. A session takes about two minutes.",
        RESEARCH_LINE,
      ],
      links: [
        { href: "/whatsapp-journaling", label: "How WhatsApp journaling works" },
        { href: "/how-it-works", label: "How The Mirror works" },
      ],
    },
  ],
  howToSectionId: "how-to-start",
  inlineCtaAfter: "how-to-start",
  starterQuestions: [
    "What's taking up most of my mind today?",
    "How am I actually feeling right now, in one word?",
    "What decision am I avoiding?",
    "What do I need more of this week?",
    "What's one small thing that went right today?",
    "What's one small next step I could take?",
  ],
  faqs: [
    {
      q: "How do I start journaling as a beginner?",
      a: "Pick the easiest format (paper, notes app or chat), attach it to a daily habit like your morning tea, set a two-minute timer and answer one prompt such as “What's taking up most of my mind today?” Write without editing and let short entries count.",
    },
    {
      q: "What should I write in my journal?",
      a: "Write about whatever is taking up the most space in your mind: a worry, a decision, a feeling, a conversation you keep replaying or something that went well. If nothing comes, answer a journal prompt or start with “I don't know what to write because…”.",
    },
    {
      q: "Is it healthy to journal every day?",
      a: "For most people, yes. A few minutes a day helps you notice patterns and think more clearly. If daily journaling turns into repeating the same worries, use prompts that end with a next step, or try guided journaling instead.",
    },
    {
      q: "What is the best time of day to journal?",
      a: "Whenever you will actually do it. Morning journaling suits planning and setting intentions; evening journaling suits reflecting on the day and letting it go before sleep.",
    },
    {
      q: "How long should a journal entry be?",
      a: "As long as it needs to be. One honest sentence is a valid entry. Most beginners do well with two to ten minutes; consistency matters far more than length.",
    },
    {
      q: "Is digital journaling as good as writing by hand?",
      a: "Both work. Handwriting can feel slower and more deliberate; digital journaling is easier to keep up because your phone is always with you. Choose the format you will use most often.",
    },
    {
      q: "What if I hate writing?",
      a: "Try voice notes, bullet points or guided journaling, where questions are asked for you one at a time. Chat-based reflection on WhatsApp feels more like a conversation than writing an essay.",
    },
    {
      q: "Is journaling the same as therapy?",
      a: "No. Journaling is a self-reflection habit. It can help you understand your thoughts, but it does not diagnose or treat anything. If you are struggling, please speak to a qualified professional.",
    },
  ],
  related: [
    { href: "/overthinking", label: "How to stop overthinking" },
    { href: "/whatsapp-journaling", label: "Journaling on WhatsApp" },
    { href: "/guided-reflection", label: "What is guided reflection?" },
    { href: "/guided-reflection-end-of-day", label: "End-of-day reflection" },
    { href: "/free-ai-journaling", label: "Free AI journaling" },
    { href: "/emotional-check-in", label: "How to do an emotional check-in" },
  ],
  closingHeading: "Start with one question. We'll ask it for you.",
};

/* -------------------------------------------------------------------------- */
/* /whatsapp-journaling                                                       */
/* -------------------------------------------------------------------------- */

const whatsappJournaling: GuidePageData = {
  path: "/whatsapp-journaling",
  heroArt: "chat",
  lang: "en",
  metaTitle: "WhatsApp Journaling: A Guided Journal on WhatsApp",
  metaDescription:
    "Journal on WhatsApp with no app to download. Message-yourself tips, plus GenMyo's free guided reflection that asks one question at a time. Private, ~2 minutes.",
  eyebrow: "WhatsApp journaling",
  h1: "Journal on WhatsApp",
  h1Accent: "one guided question at a time.",
  subtitle:
    "No new app, no blank page, no streaks. Two ways to keep a journal inside the app you already open every day: on your own, or with a guided reflection.",
  answer:
    "WhatsApp journaling means reflecting or keeping a journal inside WhatsApp instead of a separate app. You can message yourself, or use GenMyo's The Mirror: sign up once on genmyo.ai, then a guided reflection asks you one question at a time in a WhatsApp chat. It is free and takes about two minutes.",
  takeaways: [
    "You can journal on WhatsApp alone using the “Message yourself” chat, or with a guided reflection like The Mirror by GenMyo.",
    "The Mirror asks one question at a time, waits for your reply, and gives no advice or lectures.",
    "It is free, needs no app download and takes about two minutes; sign-up on genmyo.ai takes about 30 seconds.",
    "GenMyo only messages you when you start a session. Reply STOP to end prompts or DELETE to erase your history.",
    "Your reflections are not used to train AI models.",
    "It is a self-reflection tool, not therapy and not a crisis service.",
  ],
  datePublished: "2026-11-04",
  dateModified: "2026-11-04",
  readMinutes: 7,
  joinContext: "whatsapp-journaling",
  primaryKeyword: "whatsapp journaling",
  keywords: [
    "whatsapp journaling",
    "journal on whatsapp",
    "whatsapp journal",
    "guided journaling on whatsapp",
    "ai journal whatsapp",
    "journaling bot whatsapp",
    "journaling app without download",
    "message yourself whatsapp journal",
    "whatsapp reflection",
  ],
  sections: [
    {
      id: "what-is-whatsapp-journaling",
      heading: "What is WhatsApp journaling?",
      lead:
        "WhatsApp journaling is keeping a journal, or doing a short daily reflection, inside a WhatsApp chat instead of in a notebook or a dedicated journaling app.",
      paragraphs: [
        "There are two kinds. Self-journaling uses WhatsApp's “Message yourself” chat as a private notebook. Guided journaling uses a service that asks you reflective questions in the chat, so you answer instead of starting from a blank page.",
        "Both work for the same reason: WhatsApp is already open on your phone many times a day, so there is no new habit or app to remember.",
      ],
    },
    {
      id: "how-to-journal-on-whatsapp",
      heading: "How to journal on WhatsApp (guided, with The Mirror)",
      lead: "The guided way takes about 30 seconds to set up and about two minutes per reflection.",
      steps: [
        {
          name: "Sign up once on genmyo.ai",
          text: "Share a few basic details on the join page. It takes about 30 seconds and is free.",
        },
        {
          name: "Open WhatsApp and say hi",
          text: "Tap the button to open the chat with The Mirror and send a message to start.",
        },
        {
          name: "Answer one question at a time",
          text: "The Mirror asks a single reflective question and waits. Reply in your own words, as briefly or as fully as you like.",
        },
        {
          name: "Notice what comes up",
          text: "After a few questions, most people see their situation more clearly. A session takes about two minutes.",
        },
        {
          name: "Come back whenever you want",
          text: "There are no streaks or reminders. GenMyo only messages you when you start a session.",
        },
      ],
      links: [{ href: "/how-it-works", label: "See the full How it works page" }],
    },
    {
      id: "message-yourself",
      heading: "How to journal on WhatsApp on your own (the “Message yourself” chat)",
      lead: "If you prefer to journal without any guidance, WhatsApp's “Message yourself” chat works as a simple private notebook.",
      bullets: [
        "Start a new chat and choose your own name (“Message yourself”) at the top of the contact list.",
        "Pin the chat so it is always at the top.",
        "Write a short entry each day, or send yourself a voice note if you prefer talking.",
        "Star important entries so you can find them later.",
        "Use a fixed opening question each day, such as “What's on my mind today?”, to avoid the blank page.",
        "Remember that these messages follow your WhatsApp backup settings.",
      ],
    },
    {
      id: "why-whatsapp",
      heading: "Why journal on WhatsApp instead of a journaling app?",
      lead: "Most journaling habits fail because of friction: another app, another login, another notification. WhatsApp removes that.",
      bullets: [
        "It is already on your phone and you open it every day.",
        "A chat feels like a conversation, which is easier than writing an essay.",
        "There is nothing to download, update or pay for to get started.",
        "Short replies feel natural in a chat, so short entries feel acceptable.",
        "With guided reflection, you never face a blank page.",
      ],
    },
    {
      id: "compare",
      heading: "WhatsApp journaling vs journaling apps vs paper",
      lead: "The right format is the one you will keep using. Here is how the options compare.",
      table: {
        caption: "Ways to keep a journal compared",
        headers: ["", "The Mirror on WhatsApp", "“Message yourself” on WhatsApp", "Journaling app", "Paper journal"],
        rows: [
          ["Download needed", "No", "No", "Yes", "No"],
          ["Guided questions", "Yes, one at a time", "No", "Sometimes", "No (unless a prompt book)"],
          ["Cost to start", "Free", "Free", "Often free trial, then subscription", "Cost of a notebook"],
          ["Streaks or gamification", "None", "None", "Often", "None"],
          ["Where it lives", "WhatsApp chat", "WhatsApp chat", "Separate app", "Notebook"],
        ],
      },
    },
    {
      id: "is-it-private",
      heading: "Is journaling on WhatsApp private?",
      lead:
        "With The Mirror, your reflections are not used to train AI models, and you can delete your history at any time by replying DELETE.",
      paragraphs: [
        "Messages travel through WhatsApp to reach GenMyo and are processed by GenMyo's backend services. GenMyo only messages you when you initiate a session, and replying STOP ends automated prompts at any time.",
        "For the full detail on what is stored, for how long and who can read it, see the privacy page.",
      ],
      links: [
        { href: "/privacy", label: "What GenMyo stores (privacy in plain English)" },
        { href: "/is-ai-journaling-private", label: "Is AI journaling private?" },
      ],
    },
    {
      id: "whatsapp-journal-prompts",
      heading: "WhatsApp journal prompts to try",
      lead: "Short questions suit a chat. Use one per day, whether you journal alone or with guidance.",
      bullets: [
        "What's on my mind right now?",
        "What am I avoiding thinking about?",
        "What drained me today, and what helped?",
        "What decision is waiting for me?",
        "What do I want tomorrow to feel like?",
        "What's one thing I'm grateful for today?",
      ],
      links: [{ href: "/how-to-start-journaling", label: "30 journal prompts for beginners" }],
    },
    {
      id: "who-its-for",
      heading: "Who WhatsApp journaling is for, and who it isn't for",
      lead: "It suits people who want a few minutes of clarity without adding another app to their life.",
      bullets: [
        "Good for: busy people, overthinkers, people who have tried and quit journaling apps, and anyone who thinks better in conversation.",
        "Not for: medical or psychological treatment. GenMyo is not therapy, not a diagnostic tool and not a crisis service.",
        "If you are in crisis, please contact local emergency services or a crisis line straight away.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "how-to-journal-on-whatsapp",
  inlineCtaAfter: "how-to-journal-on-whatsapp",
  starterQuestions: [
    "What's on my mind right now?",
    "What feeling have I been ignoring today?",
    "What decision am I putting off?",
    "What do I need more of this week?",
    "What would make tomorrow a little lighter?",
    "What's one thing I want to remember about today?",
  ],
  faqs: [
    {
      q: "Can I use WhatsApp as a journal?",
      a: "Yes. You can use WhatsApp's “Message yourself” chat as a private notebook, or use a guided service such as The Mirror by GenMyo, which asks you reflective questions one at a time inside WhatsApp.",
    },
    {
      q: "Is there a journaling bot on WhatsApp?",
      a: "Yes. The Mirror by GenMyo is a guided reflection that runs inside WhatsApp. After a 30-second sign-up on genmyo.ai, it asks one question at a time and waits for your reply. It gives no advice or lectures.",
    },
    {
      q: "Is GenMyo's WhatsApp journaling free?",
      a: "Yes. Reflecting with The Mirror is free, and there is no app to download. You only need a 30-second sign-up on genmyo.ai.",
    },
    {
      q: "Do I need to download an app?",
      a: "No. You complete a short sign-up on genmyo.ai and then reflect inside WhatsApp, the messaging app you already use.",
    },
    {
      q: "Will GenMyo message me every day?",
      a: "No. GenMyo only messages you when you initiate a session. There are no streaks, pushy reminders or marketing follow-ups. Reply STOP at any time to end automated prompts.",
    },
    {
      q: "Are my reflections private and used to train AI?",
      a: "Your reflections are not used to train AI models. Messages travel through WhatsApp to reach GenMyo and are processed by GenMyo's backend services. Reply DELETE to erase your reflection history.",
    },
    {
      q: "How long does a WhatsApp reflection take?",
      a: "About two minutes. You can reply instantly or come back later; the conversation waits for you.",
    },
    {
      q: "Is WhatsApp journaling the same as therapy?",
      a: "No. It is a self-reflection practice. GenMyo is not therapy, not a diagnostic tool and not a crisis service. If you are struggling, please speak to a qualified professional.",
    },
  ],
  related: [
    { href: "/how-to-start-journaling", label: "How to start journaling" },
    { href: "/overthinking", label: "How to stop overthinking" },
    { href: "/free-ai-journaling", label: "Free AI journaling" },
    { href: "/is-ai-journaling-private", label: "Is AI journaling private?" },
    { href: "/alternatives/rosebud", label: "A Rosebud alternative on WhatsApp" },
    { href: "/how-it-works", label: "How The Mirror works" },
  ],
  closingHeading: "Your journal is already on your phone.",
};

import { wellnessGuidePages } from "./guidePagesWellness";

export const guidePages: Record<string, GuidePageData> = {
  [overthinking.path]: overthinking,
  [startJournaling.path]: startJournaling,
  [whatsappJournaling.path]: whatsappJournaling,
};

for (const p of wellnessGuidePages) guidePages[p.path] = p;

export const guidePaths = Object.keys(guidePages);
