/**
 * Inner-wellness guide pages (audit top-30 topics not yet covered):
 * /understand-your-emotions, /feeling-empty, /emotional-check-in-questions,
 * /feeling-lost-in-life, /self-discovery, /burnout.
 *
 * Same content rules as guidePages.ts: answer block first, H2s as real
 * questions, non-clinical, crisis signposting, only sourced claims.
 * /burnout is health-adjacent (YMYL): it ships with needsReview = true
 * (noindex, out of the sitemap) until a qualified reviewer signs it off.
 *
 * Prose is kept short on purpose. Lists, tables, and FAQ answers carry
 * the extractable detail.
 */

import type { GuidePageData } from "./guidePages";

const RESEARCH_LINE =
  "In GenMyo's analysis of 108 guided reflections (January–June 2026), 89% of participants said one well-formed question was more useful than direct advice, and 74% said they felt less tension after putting their main dilemma into words (self-reported).";

const PRO_HELP_LEAD =
  "These ideas are for everyday ups and downs. Please speak to a doctor, counsellor or psychologist if any of the following are true.";

const MIRROR_LINE =
  "The Mirror by GenMyo asks one question at a time on WhatsApp and waits. About two minutes. It is not therapy or a crisis service.";

/* -------------------------------------------------------------------------- */
/* /understand-your-emotions                                                  */
/* -------------------------------------------------------------------------- */

const understandEmotions: GuidePageData = {
  path: "/understand-your-emotions",
  heroArt: "words",
  lang: "en",
  metaTitle: "How to Understand Your Emotions (and Name Them)",
  metaDescription:
    "How to understand your emotions: why naming feelings precisely helps, a simple 4-step method, a list of feeling words, and questions to ask yourself today.",
  eyebrow: "Understanding emotions",
  h1: "How to Understand Your Emotions",
  h1Accent: "start by naming them precisely.",
  subtitle:
    "“I feel bad” is a blur. A precise name — disappointed, overwhelmed, lonely — makes the feeling smaller and shows you what it is asking for.",
  answer:
    "To understand an emotion, notice it in your body, name it precisely, ask what triggered it, and choose one small response. “Disappointed” is more useful than “bad”, because it points to an expectation that was missed. This takes about a minute.",
  takeaways: [
    "Tight chest, heavy shoulders, a clenched jaw, or restless legs often arrive before the word does.",
    "If you only have “bad” or “fine”, try disappointed, lonely, ashamed, overwhelmed, resentful, or numb.",
    "Frustration usually means a blocked goal. Anxiety usually means you care about something uncertain.",
    "A response can be rest, one conversation, a boundary, or waiting until tomorrow.",
    "Mixed feelings are normal. Relieved, guilty, and tired can all be true at once. Name each one.",
  ],
  datePublished: "2026-11-05",
  dateModified: "2026-11-12",
  readMinutes: 5,
  joinContext: "emotions",
  primaryKeyword: "how to understand my emotions",
  keywords: [
    "how to understand my emotions",
    "how to understand your emotions",
    "how to name your feelings",
    "emotional awareness",
    "how to identify emotions",
    "feelings words list",
    "why can't I understand my feelings",
    "emotional granularity",
  ],
  sections: [
    {
      id: "why-emotions-are-hard",
      heading: "Why are emotions so hard to understand?",
      lead:
        "Feelings arrive fast, often mixed, and most of us were never taught the words. So we say “fine”, “stressed” or “bad”.",
      paragraphs: [
        "A busy day makes it worse. If you never pause, the feeling comes back later as irritability, tiredness, or a sense that something is off.",
      ],
    },
    {
      id: "name-it-precisely",
      heading: "Why naming a feeling precisely helps",
      lead:
        "A specific word makes a feeling smaller, and it points to what you need next.",
      paragraphs: [
        "Psychologists call this emotional granularity. Research on affect labelling finds that putting feelings into words can reduce how intense they feel. “Bad” goes nowhere. “Disappointed” points to a missed expectation. “Overwhelmed” points to too much at once. “Lonely” points to a need for connection.",
      ],
    },
    {
      id: "how-to-understand-your-emotions",
      heading: "How to understand your emotions: 4 steps",
      lead: "About a minute. In your head, on paper, or in a chat.",
      steps: [
        {
          name: "Notice it in your body",
          text: "Where is the tension, heaviness, heat, or restlessness?",
        },
        {
          name: "Find the most accurate word",
          text: "Start broad (sad, angry, afraid), then get specific. Use the list below if you stall.",
        },
        {
          name: "Ask what it's telling you",
          text: "What just happened? Frustration often means a blocked goal. Anxiety often means you care about something uncertain.",
        },
        {
          name: "Choose one small response",
          text: "Sometimes naming it is enough. If not: rest, a conversation, a boundary, or waiting until tomorrow.",
        },
      ],
    },
    {
      id: "feelings-words-list",
      heading: "A feelings word list: go beyond “good” and “bad”",
      lead: "If only “bad” or “fine” comes to mind, look for a sharper word.",
      table: {
        caption: "Broad feelings and more precise words",
        headers: ["If you feel…", "It might be more precisely…"],
        rows: [
          ["Bad", "Disappointed, guilty, ashamed, embarrassed, hurt, regretful"],
          ["Sad", "Lonely, grieving, homesick, discouraged, empty, nostalgic"],
          ["Angry", "Frustrated, resentful, irritated, betrayed, jealous, impatient"],
          ["Afraid", "Anxious, nervous, insecure, overwhelmed, worried, exposed"],
          ["Tired", "Drained, numb, bored, flat, burnt out, unmotivated"],
          ["Good", "Calm, relieved, proud, grateful, hopeful, content, connected"],
        ],
      },
    },
    {
      id: "mixed-emotions",
      heading: "What if I feel several things at once?",
      lead: "Mixed emotions are normal. Name each one. Don't hunt for a single word.",
      bullets: [
        "List them: “I feel relieved, a bit guilty, and tired.”",
        "Start with the strongest one.",
        "If two disagree, like excitement and fear, something matters to you in two ways.",
      ],
    },
    {
      id: "physical-signs",
      heading: "How emotions show up in your body",
      lead: "No word yet? Start with the sensation and work backwards.",
      bullets: [
        "Tight chest or shallow breathing: often worry.",
        "Heavy shoulders or limbs: often sadness or tiredness.",
        "Clenched jaw or a hot face: often anger or embarrassment.",
        "Restless legs or a racing mind: often nervousness.",
        "A hollow feeling: exhaustion, or feelings you haven't had room for.",
      ],
      paragraphs: [
        "Patterns, not rules. Persistent physical symptoms can have medical causes, so check those with a doctor.",
      ],
    },
    {
      id: "guided-reflection",
      heading: "Using guided questions to understand your feelings",
      lead: "A good question makes a feeling easier to name than staring at it.",
      paragraphs: [MIRROR_LINE, RESEARCH_LINE],
      links: [
        { href: "/emotional-check-in", label: "How to do an emotional check-in" },
        { href: "/emotional-check-in-questions", label: "Emotional check-in questions" },
      ],
    },
    {
      id: "when-to-get-help",
      heading: "When to talk to a professional",
      lead: PRO_HELP_LEAD,
      bullets: [
        "Strong emotions affect your sleep, work, or relationships for weeks.",
        "You feel numb, hopeless, or very low most days.",
        "Feelings swing hard and feel out of your control.",
        "You have thoughts of harming yourself. Please contact local emergency services or a crisis line now.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "how-to-understand-your-emotions",
  inlineCtaAfter: "how-to-understand-your-emotions",
  starterQuestions: [
    "What am I feeling most strongly right now?",
    "Where do I notice it in my body?",
    "If “bad” isn't precise enough, what is the real word?",
    "What happened just before this feeling showed up?",
    "What is this feeling telling me matters?",
    "What do I need: rest, company, space, or action?",
  ],
  faqs: [
    {
      q: "How do I understand my emotions?",
      a: "Notice it in your body, name it precisely, ask what triggered it, then choose one small response. A minute a day builds the habit.",
    },
    {
      q: "Why can't I identify my feelings?",
      a: "Many people were never taught feeling words, and busy days leave no pause. Start with the body, then a feelings word list, and name one feeling a day.",
    },
    {
      q: "What is emotional granularity?",
      a: "Emotional granularity is telling similar feelings apart: disappointed, lonely, or tired, rather than just “sad”. It can be practised.",
    },
    {
      q: "Is it normal to feel two emotions at once?",
      a: "Yes. Relief and guilt, or excitement and fear, often arrive together. Name each one instead of forcing one word.",
    },
    {
      q: "Does naming emotions really help?",
      a: "For many people, yes. Affect-labelling research suggests that putting a feeling into words can lower its intensity, and a precise name shows what you need next.",
    },
    {
      q: "Can GenMyo help me understand my emotions?",
      a: "The Mirror by GenMyo is a free guided reflection on WhatsApp. It asks one question at a time so you can notice and name what you feel. It is not therapy or a crisis service.",
    },
  ],
  related: [
    { href: "/emotional-check-in-questions", label: "Emotional check-in questions" },
    { href: "/feeling-empty", label: "Why you feel empty" },
    { href: "/feeling-disconnected", label: "Feeling disconnected from yourself" },
    { href: "/overthinking", label: "How to stop overthinking" },
    { href: "/self-awareness", label: "How to build self-awareness" },
    { href: "/how-to-start-journaling", label: "How to start journaling" },
  ],
  closingHeading: "Find the word for what you feel.",
};

/* -------------------------------------------------------------------------- */
/* /feeling-empty                                                             */
/* -------------------------------------------------------------------------- */

const feelingEmpty: GuidePageData = {
  path: "/feeling-empty",
  heroArt: "ember",
  lang: "en",
  metaTitle: "Why Do I Feel Empty Even When Life Is Good?",
  metaDescription:
    "Feeling empty inside even though life looks fine? Why it happens, how to tell what's missing, and gentle steps and questions to reconnect with what matters.",
  eyebrow: "Feeling empty",
  h1: "Why Do I Feel Empty When Life Is Good?",
  h1Accent: "everything's ticked, and something's missing.",
  subtitle:
    "A full calendar can still feel hollow. That usually means the days work, and they do not feel like yours. Here is how to tell what is missing, and what to do this week.",
  answer:
    "Feeling empty when life looks good is a flat feeling without a clear object, which is why it does not feel like ordinary sadness. Your days are often full of things that function, not things that matter to you. Find one hour when you last felt alive, and do a little more of whatever you were doing.",
  takeaways: [
    "Usual sources: days on autopilot, a life shaped by other people's expectations, exhaustion, few conversations where you feel known, or a goal that arrived and felt like nothing.",
    "Ask which parts of this week you actually chose, and when you last felt alive for an hour.",
    "If you are depleted, rest before you look for meaning. Exhaustion and emptiness feel alike.",
    "One honest conversation with someone who knows you often shifts it more than a new plan.",
    "If it lasts most days for more than two weeks, with lost interest, sleep or appetite changes, or hopelessness, speak to a doctor or counsellor.",
  ],
  datePublished: "2026-11-05",
  dateModified: "2026-11-12",
  readMinutes: 5,
  joinContext: "feeling-empty",
  primaryKeyword: "why do I feel empty even when life is good",
  keywords: [
    "why do I feel empty",
    "feeling empty inside",
    "why do I feel empty even when life is good",
    "feeling empty and lost",
    "feeling hollow",
    "how to stop feeling empty",
    "feeling unfulfilled",
    "everything is fine but I feel empty",
  ],
  sections: [
    {
      id: "what-feeling-empty-means",
      heading: "What does feeling empty mean?",
      lead:
        "Hollowness or flatness: going through the day without much feeling, even when nothing is obviously wrong.",
      paragraphs: [
        "People say “numb” or “everything is fine, but I don't feel it.” Sadness has an object. Emptiness often doesn't, which is why it feels confusing when life looks good.",
      ],
    },
    {
      id: "why-it-happens",
      heading: "Why you might feel empty even when life is good",
      lead: "Emptiness is usually a signal that something important is missing.",
      bullets: [
        "Autopilot: the day runs on routine you didn't really choose.",
        "Other people's expectations: the life looks right, and it isn't yours.",
        "Exhaustion: no energy left to feel much.",
        "Disconnection: people around you, few conversations where you feel known.",
        "A reached goal: the milestone arrives, and the feeling you expected doesn't.",
        "A big change: a move, a breakup, or a new stage leaves a gap.",
      ],
    },
    {
      id: "what-is-missing",
      heading: "How to tell what's missing",
      lead: "These questions show where the hollow feeling points.",
      bullets: [
        "When did I last feel fully alive, even for an hour?",
        "What did I used to love that I've quietly stopped?",
        "Which parts of my week did I actually choose?",
        "Who do I feel most like myself around?",
        "Am I tired, or am I bored?",
      ],
    },
    {
      id: "how-to-stop-feeling-empty",
      heading: "How to stop feeling empty: 6 gentle steps",
      lead: "You don't need to overhaul your life.",
      steps: [
        {
          name: "Name it without judging it",
          text: "“I feel empty, even though things are okay.” That is information, not ingratitude.",
        },
        {
          name: "Rest first if you're depleted",
          text: "If you're exhausted, meaning can't get through. A few nights of real rest can change more than a plan.",
        },
        {
          name: "Find one small spark",
          text: "Music, a walk, cooking, a friend. Do a little more of whatever still flickers.",
        },
        {
          name: "Have one real conversation",
          text: "Tell one person how you actually are. Emptiness often eases when you feel known.",
        },
        {
          name: "Notice the “shoulds”",
          text: "Mark what you chose this week and what you do because you should. Seeing it is enough for now.",
        },
        {
          name: "Check in briefly",
          text: "Two minutes, a few times a week. Notice what lifts you and what drains you.",
        },
      ],
    },
    {
      id: "empty-vs-depression",
      heading: "Is feeling empty a sign of depression?",
      lead:
        "Feeling empty now and then is common. Emptiness that lasts can be one sign of depression, which only a qualified professional can assess.",
      paragraphs: [
        "If it lasts most days for more than a couple of weeks, and comes with losing interest in almost everything, sleep or appetite changes, or hopelessness, speak to a doctor or counsellor.",
      ],
    },
    {
      id: "guided-reflection",
      heading: "How guided reflection can help",
      lead: "A good question gives you a place to start.",
      paragraphs: [
        "The Mirror by GenMyo might ask “When did you last feel like yourself?” and then wait. No programme, no advice.",
        RESEARCH_LINE,
      ],
      links: [
        { href: "/feeling-disconnected", label: "Feeling disconnected from yourself" },
        { href: "/feeling-stuck-but-busy", label: "Busy but unfulfilled" },
      ],
    },
    {
      id: "when-to-get-help",
      heading: "When to talk to a professional",
      lead: PRO_HELP_LEAD,
      bullets: [
        "You've felt empty or numb most days for more than two weeks.",
        "You've lost interest in almost everything you used to enjoy.",
        "Sleep, appetite, or energy have changed a lot.",
        "You feel hopeless, or have thoughts of harming yourself. Please contact local emergency services or a crisis line now.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "how-to-stop-feeling-empty",
  inlineCtaAfter: "how-to-stop-feeling-empty",
  starterQuestions: [
    "When did I last feel fully like myself?",
    "What used to matter that I've stopped making time for?",
    "Which parts of my week did I actually choose?",
    "Am I tired, or am I bored?",
    "Who would I like one honest conversation with?",
    "What still sparks something, even a little?",
  ],
  faqs: [
    {
      q: "Why do I feel empty even when life is good?",
      a: "Often your days are full of things that work, not things that feel meaningful. Autopilot, other people's expectations, exhaustion, disconnection, or a goal that didn't feel as expected are common causes.",
    },
    {
      q: "Is feeling empty normal?",
      a: "Yes, now and then. If it lasts most days for weeks, or comes with hopelessness, speak to a professional.",
    },
    {
      q: "How do I stop feeling empty inside?",
      a: "Name it without judging it, rest if you're depleted, do a little more of something that still sparks interest, and have one honest conversation.",
    },
    {
      q: "Is feeling empty the same as depression?",
      a: "Not necessarily. Persistent emptiness with loss of interest, sleep or appetite changes, or hopelessness can be a sign of depression. A doctor or counsellor can assess that.",
    },
    {
      q: "Why do I feel empty after achieving a goal?",
      a: "The milestone often can't deliver the feeling it promised. That gap is a cue to ask what you actually want next.",
    },
    {
      q: "Can GenMyo help if I feel empty?",
      a: "The Mirror by GenMyo is a free guided reflection on WhatsApp. It asks one gentle question at a time so you can notice what still matters. It is not therapy or a crisis service.",
    },
  ],
  related: [
    { href: "/understand-your-emotions", label: "How to understand your emotions" },
    { href: "/feeling-lost-in-life", label: "Feeling lost in life" },
    { href: "/feeling-disconnected", label: "Feeling disconnected from yourself" },
    { href: "/feeling-stuck-but-busy", label: "Stuck but busy" },
    { href: "/self-discovery", label: "Self-discovery" },
    { href: "/emotional-check-in-questions", label: "Emotional check-in questions" },
  ],
  closingHeading: "Find the small thing that still matters.",
};

/* -------------------------------------------------------------------------- */
/* /emotional-check-in-questions                                              */
/* -------------------------------------------------------------------------- */

const checkInQuestions: GuidePageData = {
  path: "/emotional-check-in-questions",
  heroArt: "gauge",
  lang: "en",
  metaTitle: "Emotional Check-In Questions for Adults (30+)",
  metaDescription:
    "30+ emotional check-in questions for adults: quick daily check-ins, deeper weekly ones, questions for work, partners and friends, and how to use them.",
  eyebrow: "Emotional check-in questions",
  h1: "Emotional Check-In Questions",
  h1Accent: "for adults, not classrooms.",
  subtitle:
    "One question, one honest sentence. Use the four below today. Thirty more are grouped further down, for daily life, the week, work, and the people close to you.",
  answer:
    "An emotional check-in asks how you really are, in one sentence, and then what you need. A short one most days and a deeper one once a week is enough to see the pattern. These four will start you. The full set of 34 is on this page.",
  takeaways: [
    "How am I really feeling, in one word?",
    "What am I feeling most strongly right now?",
    "What do I need today that I'm not getting?",
    "What's my energy like, from 1 to 10, and what would make today a little easier?",
    "With a partner or a team, ask one open question, let people pass, and listen before you try to fix anything.",
  ],
  datePublished: "2026-11-05",
  dateModified: "2026-11-12",
  readMinutes: 6,
  joinContext: "emotional-check-in",
  primaryKeyword: "emotional check in questions for adults",
  keywords: [
    "emotional check in questions",
    "emotional check in questions for adults",
    "daily check in questions",
    "check in questions for work",
    "how are you really feeling questions",
    "mental health check in questions",
    "check in questions for couples",
    "weekly check in questions",
  ],
  sections: [
    {
      id: "what-is-a-check-in",
      heading: "What is an emotional check-in?",
      lead:
        "A short pause to notice how you really feel and what you need, before the day decides for you.",
      paragraphs: [
        "Thirty seconds or five minutes. Alone or with someone. The point is to notice, not to fix.",
      ],
      links: [{ href: "/emotional-check-in", label: "How to do an emotional check-in" }],
    },
    {
      id: "how-to-use",
      heading: "How to use these questions",
      lead: "One question. One honest sentence. Same time of day.",
      steps: [
        { name: "Pick one question", text: "One you can answer right now." },
        { name: "Answer in a sentence", text: "“Tired, and a bit anxious about tomorrow” is enough." },
        { name: "Ask one follow-up", text: "“What do I need?” turns noticing into a next step." },
        { name: "Repeat", text: "Coffee, the commute, or before bed. Regularity shows the pattern." },
      ],
    },
    {
      id: "check-in-question-list",
      heading: "34 emotional check-in questions for adults",
      lead: "Grouped by when you might use them. Pick one.",
      promptGroups: [
        {
          title: "Quick daily check-in",
          prompts: [
            "How am I really feeling, in one word?",
            "What am I feeling most strongly right now?",
            "What's my energy like, from 1 to 10?",
            "What's on my mind that I haven't said out loud?",
            "What do I need today that I'm not getting?",
            "What would make today a little easier?",
            "What am I looking forward to?",
            "What am I dreading, and why?",
          ],
        },
        {
          title: "Deeper weekly check-in",
          prompts: [
            "What drained me most this week?",
            "What gave me energy this week?",
            "When did I feel most like myself?",
            "What emotion kept coming back?",
            "What did I avoid, and what was I avoiding feeling?",
            "What am I proud of from this week?",
            "What do I want to do differently next week?",
            "What do I need to let go of?",
          ],
        },
        {
          title: "When things feel heavy",
          prompts: [
            "What exactly feels heavy right now?",
            "What is in my control, and what isn't?",
            "Who could I tell how I'm really doing?",
            "What's the kindest thing I can do for myself tonight?",
            "Is this about today, or something older?",
            "What would I say to a friend feeling this way?",
          ],
        },
        {
          title: "At work (with yourself or a team)",
          prompts: [
            "How's your energy for the week ahead?",
            "What's taking up most of your headspace?",
            "Is your workload feeling manageable?",
            "What's one thing that would help you this week?",
            "What's going well that we should notice?",
            "Is there anything you'd like support with?",
          ],
        },
        {
          title: "With a partner, friend or family",
          prompts: [
            "How are you really, not just “fine”?",
            "What's been on your mind lately?",
            "What's something you need more of from me?",
            "When did you last feel really understood?",
            "What's been the best part of your week?",
            "Is there something you've wanted to say?",
          ],
        },
      ],
    },
    {
      id: "check-ins-at-work",
      heading: "How to run emotional check-ins at work",
      lead: "Optional, brief, and followed by listening.",
      bullets: [
        "“Pass” is always an acceptable answer.",
        "One question per meeting is plenty.",
        "Leaders answer first, and answer honestly.",
        "Don't problem-solve on the spot. Thank people, then follow up privately if needed.",
        "For team patterns, keep check-ins anonymous and only report groups large enough that no one can be identified.",
      ],
      links: [{ href: "/organisations", label: "Anonymous team check-ins with GenMyo for Business" }],
    },
    {
      id: "guided-check-in",
      heading: "Prefer to be asked?",
      lead: "It is easier to answer a question than to remember to ask yourself one.",
      paragraphs: [MIRROR_LINE, RESEARCH_LINE],
    },
    {
      id: "when-to-get-help",
      heading: "When a check-in shows something bigger",
      lead: PRO_HELP_LEAD,
      bullets: [
        "Your answers have been mostly low, numb, or hopeless for weeks.",
        "Check-ins keep showing you can't cope with daily life.",
        "You notice thoughts of harming yourself. Please contact local emergency services or a crisis line now.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "how-to-use",
  inlineCtaAfter: "check-in-question-list",
  starterQuestions: [
    "How am I really feeling, in one word?",
    "What am I feeling most strongly right now?",
    "What's my energy like today, from 1 to 10?",
    "What do I need today that I'm not getting?",
    "What's on my mind that I haven't said out loud?",
    "What would make today a little easier?",
  ],
  faqs: [
    {
      q: "What are good emotional check-in questions for adults?",
      a: "Open and specific: “How am I really feeling, in one word?”, “What do I need today that I'm not getting?”, “What drained me most this week?” Use one at a time.",
    },
    {
      q: "How do you do an emotional check-in?",
      a: "Pause, pick one question, answer in a sentence, then ask “What do I need?” Repeat at the same time each day or week.",
    },
    {
      q: "How often should I do an emotional check-in?",
      a: "A quick daily check-in and a deeper weekly one works for most people. A few times a week still helps.",
    },
    {
      q: "What are good check-in questions for work meetings?",
      a: "Keep them light and optional: “How's your energy for the week?”, “What's taking up most of your headspace?”, “What's one thing that would help you this week?” Let people pass.",
    },
    {
      q: "What's a good check-in question for a partner?",
      a: "Try “How are you really, not just fine?” or “What's something you need more of from me?” Ask when things are calm, and listen.",
    },
    {
      q: "Can GenMyo ask me check-in questions?",
      a: "Yes. The Mirror by GenMyo is a free guided reflection on WhatsApp that asks one check-in question at a time. It is not therapy or a crisis service.",
    },
  ],
  related: [
    { href: "/emotional-check-in", label: "How to do an emotional check-in" },
    { href: "/understand-your-emotions", label: "How to understand your emotions" },
    { href: "/self-reflection-questions", label: "40 self-reflection questions" },
    { href: "/how-to-start-journaling", label: "How to start journaling" },
    { href: "/burnout", label: "Signs of burnout" },
    { href: "/organisations", label: "GenMyo for Business" },
  ],
  closingHeading: "One honest question a day.",
};

/* -------------------------------------------------------------------------- */
/* /feeling-lost-in-life                                                      */
/* -------------------------------------------------------------------------- */

const feelingLost: GuidePageData = {
  path: "/feeling-lost-in-life",
  heroArt: "compass",
  lang: "en",
  metaTitle: "Feeling Lost in Life? What It Means and What Helps",
  metaDescription:
    "Feeling lost in life with no clear purpose? Why it happens, how it differs from feeling stuck, and small steps and questions to find your direction.",
  eyebrow: "Feeling lost",
  h1: "Feeling Lost in Life",
  h1Accent: "you don't need a map, just a next step.",
  subtitle:
    "The old direction stopped fitting before a new one showed up. You need a next step you can take this week, not a map of the rest of your life.",
  answer:
    "Feeling lost means you do not know where to go. Feeling stuck means you know, and you cannot move. Lost usually arrives when a chapter ends — studies, a breakup, a move, a career — before the next one is clear. Look for one next step that feels true.",
  takeaways: [
    "Lost needs a small experiment. Stuck needs one action you have been avoiding.",
    "Notice what you keep coming back to when no one is watching. That curiosity is the clue.",
    "Write what you think you should want, then what you actually want. The gap is often the lost feeling.",
    "Try one low-risk experiment for two weeks: a conversation, a short course, or a small project.",
    "If lost has become hopeless most days, or you have lost interest in almost everything for weeks, talk to a professional.",
  ],
  datePublished: "2026-11-05",
  dateModified: "2026-11-12",
  readMinutes: 5,
  joinContext: "feeling-lost",
  primaryKeyword: "feeling lost in life",
  keywords: [
    "feeling lost in life",
    "feeling lost in life with no purpose",
    "I feel lost in life",
    "what to do when you feel lost",
    "feeling lost in your 20s",
    "feeling lost and confused",
    "how to find direction in life",
    "no direction in life",
  ],
  sections: [
    {
      id: "what-feeling-lost-means",
      heading: "What does it mean to feel lost in life?",
      lead:
        "You don't know where you're going or why. The old direction no longer fits, and a new one hasn't shown up.",
      paragraphs: [
        "It can feel like drifting, or comparing yourself to people who seem sure. Uncomfortable, and very human.",
      ],
    },
    {
      id: "why-you-feel-lost",
      heading: "Why do I feel so lost?",
      lead: "Most people feel lost at a transition, when one chapter has ended.",
      bullets: [
        "Finishing studies, or a few years into a first career.",
        "A breakup, a move, a loss, or a change in family life.",
        "Reaching a goal and finding it wasn't what you wanted.",
        "Living by someone else's plan, and starting to notice.",
        "Watching other people seem certain.",
        "Exhaustion: when you're depleted, nothing looks meaningful.",
      ],
    },
    {
      id: "lost-vs-stuck",
      heading: "Feeling lost vs feeling stuck: what's the difference?",
      lead: "They feel similar. They need different next moves.",
      table: {
        headers: ["", "Feeling lost", "Feeling stuck"],
        rows: [
          ["Core feeling", "I don't know where to go", "I know where, but I can't move"],
          ["What's missing", "Direction", "Momentum"],
          ["Helpful question", "What am I curious about?", "What's the smallest step I'm avoiding?"],
          ["First move", "Explore and experiment", "Act on one small step"],
        ],
      },
      links: [{ href: "/feeling-stuck-in-life", label: "If you feel stuck rather than lost" }],
    },
    {
      id: "what-to-do",
      heading: "What to do when you feel lost: 6 steps",
      lead: "You need a little more information about yourself, not a life purpose by Friday.",
      steps: [
        {
          name: "Stop demanding certainty",
          text: "Aim for the next step, not the whole path.",
        },
        {
          name: "Notice what you keep coming back to",
          text: "Topics, people, or activities you drift toward when no one is watching.",
        },
        {
          name: "Separate wants from expectations",
          text: "Write what you think you should want, then what you actually want.",
        },
        {
          name: "Run a small experiment",
          text: "Two weeks, low risk: a short course, a side project, or a conversation with someone whose work interests you.",
        },
        {
          name: "Look after the basics",
          text: "Sleep, movement, and time with people you like. Direction is hard to see when you're empty.",
        },
        {
          name: "Notice what the experiment did",
          text: "Did it give energy or take it? Direction usually shows up in those small answers.",
        },
      ],
    },
    {
      id: "lost-in-your-20s",
      heading: "Feeling lost in your 20s (and 30s)",
      lead: "Those years are full of turning points, so feeling lost is common.",
      paragraphs: [
        "Most people have not figured it out. The years after study are often a sorting process: try things, keep what fits, drop what doesn't.",
      ],
      links: [{ href: "/feeling-stuck-in-your-20s", label: "Feeling stuck in your 20s" }],
    },
    {
      id: "guided-reflection",
      heading: "How guided reflection helps when you feel lost",
      lead: "Advice adds noise. A question helps you hear your own answer.",
      paragraphs: [
        "The Mirror by GenMyo might ask “What do you keep coming back to?” and then wait. About two minutes. No programme.",
        RESEARCH_LINE,
      ],
      links: [{ href: "/knowing-what-you-want", label: "A framework for knowing what you want" }],
    },
    {
      id: "when-to-get-help",
      heading: "When to talk to a professional",
      lead: PRO_HELP_LEAD,
      bullets: [
        "Feeling lost has turned into feeling hopeless most days.",
        "You've lost interest in almost everything for weeks.",
        "It is seriously affecting sleep, work, or relationships.",
        "You have thoughts of harming yourself. Please contact local emergency services or a crisis line now.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "what-to-do",
  inlineCtaAfter: "what-to-do",
  starterQuestions: [
    "What chapter of my life just ended, or is ending?",
    "What do I keep coming back to when no one's watching?",
    "What do I actually want, separate from what I think I should want?",
    "When did I last feel a sense of direction?",
    "What small experiment could I try in the next two weeks?",
    "What's one next step that feels true?",
  ],
  faqs: [
    {
      q: "Why do I feel lost in life?",
      a: "Usually an old direction has ended and a new one hasn't formed, often after study, a breakup, a move, or a career change. Comparison and exhaustion make it feel worse.",
    },
    {
      q: "What should I do when I feel lost?",
      a: "Drop the demand for certainty, notice what you keep coming back to, separate your wants from other people's expectations, and try one small experiment.",
    },
    {
      q: "Is it normal to feel lost in your 20s?",
      a: "Yes. Your 20s are full of transitions, and most people are still sorting what fits.",
    },
    {
      q: "What's the difference between feeling lost and feeling stuck?",
      a: "Lost means you don't know where to go, so explore. Stuck means you know where and can't move, so take one small action.",
    },
    {
      q: "How do I find my purpose when I feel lost?",
      a: "Follow curiosity and run small experiments. Purpose usually gets clearer by doing, not by thinking harder.",
    },
    {
      q: "Can GenMyo help when I feel lost?",
      a: "The Mirror by GenMyo is a free guided reflection on WhatsApp. It asks one question at a time so you can find your own next step. It is not therapy or a crisis service.",
    },
  ],
  related: [
    { href: "/feeling-stuck-in-life", label: "Feeling stuck in life" },
    { href: "/knowing-what-you-want", label: "Knowing what you want" },
    { href: "/self-discovery", label: "Self-discovery" },
    { href: "/feeling-empty", label: "Why you feel empty" },
    { href: "/feeling-stuck-in-your-20s", label: "Feeling stuck in your 20s" },
    { href: "/guided-reflection-clarity", label: "Clarity reflections" },
  ],
  closingHeading: "Find one next step that feels true.",
};

/* -------------------------------------------------------------------------- */
/* /self-discovery                                                            */
/* -------------------------------------------------------------------------- */

const selfDiscovery: GuidePageData = {
  path: "/self-discovery",
  heroArt: "layers",
  lang: "en",
  metaTitle: "Self-Discovery: How to Find Yourself + 30 Questions",
  metaDescription:
    "What self-discovery means, 6 practical steps to find yourself, and 30 self-discovery questions about your values, strengths, energy and direction.",
  eyebrow: "Self-discovery",
  h1: "Self-Discovery",
  h1Accent: "finding who you are under the roles.",
  subtitle:
    "Who you are under the job, the family role, and other people's plans. Answer the three questions here today. Thirty more are grouped below.",
  answer:
    "Self-discovery is learning your values, your energy, and your needs, underneath the roles you play. Spend a week noticing what lifts you and what drains you, and answer one honest question a day. The three questions in this opening are enough to begin.",
  takeaways: [
    "When do I feel most like myself?",
    "What gives me energy that I don't make time for?",
    "Whose expectations am I still living by?",
    "For seven days, write two lines: what lifted you, and what drained you.",
    "A time you felt proud, and a time you felt uneasy, will show you two or three values worth keeping.",
  ],
  datePublished: "2026-11-05",
  dateModified: "2026-11-12",
  readMinutes: 6,
  joinContext: "self-discovery",
  primaryKeyword: "self discovery",
  keywords: [
    "self discovery",
    "self discovery questions",
    "how to find yourself",
    "how to discover yourself",
    "self discovery journey",
    "who am I questions",
    "questions to get to know yourself",
    "self discovery activities",
  ],
  sections: [
    {
      id: "what-is-self-discovery",
      heading: "What is self-discovery?",
      lead:
        "Understanding who you are beneath the roles: your values, strengths, needs, and what gives you energy.",
      paragraphs: [
        "It isn't a finish line. Self-awareness is noticing a reaction in the moment. Self-discovery is the bigger picture of what you value and want now.",
      ],
      links: [{ href: "/self-awareness", label: "How to build self-awareness" }],
    },
    {
      id: "why-it-matters",
      heading: "Why self-discovery matters",
      lead: "When you know what matters, fewer choices feel like “shoulds”.",
      bullets: [
        "Clearer choices, measured against your own values.",
        "Less comparison, because you know your own path.",
        "Easier to say what you need in a relationship.",
        "More time on things that give energy back.",
      ],
    },
    {
      id: "how-to-find-yourself",
      heading: "How to find yourself: 6 practical steps",
      lead: "Ordinary weeks. No retreat required.",
      steps: [
        {
          name: "Notice your energy",
          text: "For one week, note what gave energy and what drained it.",
        },
        {
          name: "Name your values",
          text: "A time you felt proud, and a time you felt uneasy. Write the three values that keep showing up.",
        },
        {
          name: "Separate roles from self",
          text: "Employee, child, partner, friend. Who are you when none of those are needed?",
        },
        {
          name: "Revisit what you loved before",
          text: "What did you love at 10 or 15, before anyone judged it?",
        },
        {
          name: "Try something small and new",
          text: "A class, a new walk, a different kind of book.",
        },
        {
          name: "Ask one question a day",
          text: "Short honest answers over weeks beat one long reflection a year.",
        },
      ],
    },
    {
      id: "self-discovery-questions",
      heading: "30 self-discovery questions",
      lead: "One a day. A sentence or two is enough.",
      promptGroups: [
        {
          title: "Values",
          prompts: [
            "What matters to me more than I usually admit?",
            "When did I last feel proud of myself, and why?",
            "What would I stand up for, even if it cost me?",
            "What do I want to be known for?",
            "Which of my choices would surprise people who know me?",
            "What do I refuse to compromise on?",
          ],
        },
        {
          title: "Energy and joy",
          prompts: [
            "What makes me lose track of time?",
            "What did I love as a child that I've stopped doing?",
            "Which people leave me feeling more like myself?",
            "What does a good ordinary day look like for me?",
            "What am I curious about right now?",
            "What drains me, even when it looks fine on paper?",
          ],
        },
        {
          title: "Strengths",
          prompts: [
            "What do people come to me for?",
            "What comes easily to me that seems hard for others?",
            "What am I quietly good at?",
            "When have I surprised myself?",
            "What skill would I like to be known for in five years?",
            "What compliment do I find hard to accept?",
          ],
        },
        {
          title: "Who I am beneath the roles",
          prompts: [
            "Who am I when no one needs anything from me?",
            "Which of my habits belong to an older version of me?",
            "What would I do with a free year?",
            "What do I believe now that I didn't believe five years ago?",
            "Whose expectations am I still living by?",
            "What part of myself do I hide, and why?",
          ],
        },
        {
          title: "Direction",
          prompts: [
            "What do I want more of in my life?",
            "What do I want less of?",
            "What would I try if I couldn't fail?",
            "What am I tolerating that I don't have to?",
            "What does “enough” look like for me?",
            "What is one small step toward the life I want?",
          ],
        },
      ],
    },
    {
      id: "self-discovery-activities",
      heading: "Self-discovery activities that actually help",
      lead: "One at a time. Notice how you feel during and after.",
      bullets: [
        "A one-week energy log: two lines a day.",
        "A values sort: top five, then top three.",
        "Ten things you loved before age 15.",
        "A walk without your phone, with one question.",
        "Ask two people you trust: “When am I at my best?”",
        "A two-minute reflection where someone else asks the question.",
      ],
    },
    {
      id: "guided-reflection",
      heading: "Self-discovery with guided questions",
      lead: "Easier when someone asks and then waits.",
      paragraphs: [MIRROR_LINE, RESEARCH_LINE],
      links: [{ href: "/self-reflection-questions", label: "40 more self-reflection questions" }],
    },
  ],
  howToSectionId: "how-to-find-yourself",
  inlineCtaAfter: "how-to-find-yourself",
  starterQuestions: [
    "When do I feel most like myself?",
    "What gives me energy that I don't make time for?",
    "What matters to me more than I usually admit?",
    "Whose expectations am I still living by?",
    "What did I love before anyone judged it?",
    "What is one small step toward the life I want?",
  ],
  faqs: [
    {
      q: "What is self-discovery?",
      a: "The ongoing process of understanding your values, strengths, needs, and what gives you energy, beneath the roles you play.",
    },
    {
      q: "How do I start a self-discovery journey?",
      a: "For one week, notice what gives you energy. Name three values. Answer one question a day.",
    },
    {
      q: "What are good self-discovery questions?",
      a: "Specific ones: “When do I feel most like myself?”, “What matters more than I admit?”, “Whose expectations am I living by?”, “What makes me lose track of time?”",
    },
    {
      q: "How long does self-discovery take?",
      a: "There is no finish line. A few weeks of regular questions can still bring real clarity.",
    },
    {
      q: "Is self-discovery the same as self-awareness?",
      a: "Related. Self-awareness is noticing a thought or reaction in the moment. Self-discovery is the bigger picture of what you value and who you are becoming.",
    },
    {
      q: "Can GenMyo help with self-discovery?",
      a: "The Mirror by GenMyo is a free guided reflection on WhatsApp. It asks one question at a time so you can notice your own patterns. It is not therapy or a crisis service.",
    },
  ],
  related: [
    { href: "/self-awareness", label: "How to build self-awareness" },
    { href: "/self-reflection-questions", label: "40 self-reflection questions" },
    { href: "/feeling-lost-in-life", label: "Feeling lost in life" },
    { href: "/knowing-what-you-want", label: "Knowing what you want" },
    { href: "/inner-alignment", label: "What is inner alignment?" },
    { href: "/how-to-start-journaling", label: "How to start journaling" },
  ],
  closingHeading: "Meet yourself, one question at a time.",
};

/* -------------------------------------------------------------------------- */
/* /burnout  (needs qualified review before indexing)                          */
/* -------------------------------------------------------------------------- */

const burnout: GuidePageData = {
  path: "/burnout",
  heroArt: "energy",
  needsReview: true,
  lang: "en",
  metaTitle: "Signs of Burnout (and How to Recover from It)",
  metaDescription:
    "The signs of burnout at work, how it differs from stress, why it happens, and practical, non-clinical steps to recover, plus when to talk to a professional.",
  eyebrow: "Burnout",
  h1: "Signs of Burnout",
  h1Accent: "and how to start recovering.",
  subtitle:
    "Demands have outrun recovery. These are the signs, how they differ from ordinary stress, and the first steps back.",
  answer:
    "Burnout is exhaustion from stress that has gone on too long, usually at work. The World Health Organization describes three signs: feeling depleted, growing distant or cynical about your job, and feeling less effective. It is an occupational phenomenon, not a medical diagnosis. Recovery needs real rest and a change in what is causing the strain. See a doctor if you are struggling to function.",
  takeaways: [
    "Exhaustion that a weekend or a night's sleep does not fix.",
    "Dreading work, or feeling detached and cynical about it, while getting less done.",
    "Stress feels urgent and restless. Burnout feels flat, as if nothing is left.",
    "The usual causes sit in the work: the load, little control, effort that goes unnoticed, and being always reachable.",
    "First steps: name it, protect sleep and time offline, change one thing you control, and tell someone. If you cannot get through the day, see a doctor or counsellor.",
  ],
  datePublished: "2026-11-05",
  dateModified: "2026-11-12",
  readMinutes: 6,
  joinContext: "burnout",
  primaryKeyword: "signs of burnout",
  keywords: [
    "signs of burnout",
    "burnout at work",
    "burnout symptoms",
    "how to recover from burnout",
    "burnout vs stress",
    "am I burnt out",
    "what is burnout",
    "workplace burnout",
  ],
  sections: [
    {
      id: "what-is-burnout",
      heading: "What is burnout?",
      lead:
        "Physical and emotional exhaustion from long-term stress that hasn't been managed, most often at work.",
      paragraphs: [
        "In ICD-11, the World Health Organization calls burnout an occupational phenomenon, not a medical condition: energy depletion, mental distance or cynicism about your job, and reduced effectiveness. Caring roles, unpaid work, and study can feel very similar.",
      ],
    },
    {
      id: "signs-of-burnout",
      heading: "Signs of burnout",
      lead: "It usually builds over months. You don't need every sign.",
      bullets: [
        "Exhaustion that a weekend or a night's sleep doesn't fix.",
        "Dreading work, or feeling detached and cynical about it.",
        "Getting less done, while working as hard or harder.",
        "A shorter fuse with people you care about.",
        "Trouble concentrating or making simple decisions.",
        "Losing interest in things you enjoyed outside work.",
        "Headaches, tension, or getting ill more often. Check persistent symptoms with a doctor.",
      ],
    },
    {
      id: "burnout-vs-stress",
      heading: "Burnout vs stress: what's the difference?",
      lead: "Stress is usually too much. Burnout is usually nothing left.",
      table: {
        headers: ["", "Stress", "Burnout"],
        rows: [
          ["Feels like", "Urgency, too much to do", "Emptiness, nothing left to give"],
          ["Energy", "Over-activated, restless", "Depleted, flat"],
          ["Emotions", "Anxious, on edge", "Detached, cynical, numb"],
          ["Outlook", "If I can just get through this…", "What's the point?"],
        ],
      },
      links: [{ href: "/languishing-vs-burnout-vs-depression", label: "Languishing vs burnout vs depression" }],
    },
    {
      id: "why-it-happens",
      heading: "Why burnout happens",
      lead: "Usually a mismatch between demands and resources, not a personal weakness.",
      bullets: [
        "Workload that stays too high for too long.",
        "Little control over how or when you work.",
        "Effort that isn't recognised.",
        "Poor support or relationships at work.",
        "Values that clash with what the job requires.",
        "No real recovery: always on, always reachable.",
      ],
    },
    {
      id: "how-to-recover",
      heading: "How to recover from burnout: first steps",
      lead: "Rest, and a change in what caused the strain. Both.",
      steps: [
        {
          name: "Admit it to yourself",
          text: "“I think I'm burnt out.” That is information, not failure.",
        },
        {
          name: "Protect real rest",
          text: "Sleep and time offline, not only enough recovery to work again.",
        },
        {
          name: "Find the biggest strain",
          text: "Workload, lack of control, conflict, or values. Pick the one that drains you most.",
        },
        {
          name: "Change one thing you control",
          text: "An evening boundary, one task dropped, or a conversation about priorities.",
        },
        {
          name: "Tell someone",
          text: "A friend, family, your manager, or HR. Burnout grows in silence.",
        },
        {
          name: "Get support if it's severe",
          text: "If you're struggling to function, see a doctor or counsellor. Many workplaces offer confidential support.",
        },
      ],
    },
    {
      id: "at-work",
      heading: "Burnout at work: what managers and teams can do",
      lead: "Individual recovery is easier when the team changes too.",
      bullets: [
        "Look at workload and priorities, not only personal resilience.",
        "Give people more control over how they work.",
        "Notice effort.",
        "Run regular anonymous check-ins so problems surface early.",
      ],
      links: [{ href: "/organisations", label: "Anonymous team check-ins with GenMyo for Business" }],
    },
    {
      id: "guided-reflection",
      heading: "How a short reflection can help",
      lead: "A few honest questions can show what's draining you, and one change to try.",
      paragraphs: [
        "The Mirror by GenMyo asks one question at a time and waits. It is not treatment for burnout. It can help you name what's happening and choose a first step.",
        RESEARCH_LINE,
      ],
    },
    {
      id: "when-to-get-help",
      heading: "When to talk to a professional",
      lead: PRO_HELP_LEAD,
      bullets: [
        "You're struggling to get through the working day, or to get out of bed.",
        "It has lasted for weeks, and rest isn't helping.",
        "You feel hopeless, very low, or numb most days.",
        "You have thoughts of harming yourself. Please contact local emergency services or a crisis line now.",
      ],
      links: [{ href: "/crisis", label: "Crisis support resources" }],
    },
  ],
  howToSectionId: "how-to-recover",
  inlineCtaAfter: "how-to-recover",
  starterQuestions: [
    "What has been draining me most these past weeks?",
    "When did I last feel properly rested?",
    "Which part of my work is in my control?",
    "What is one thing I could stop, delegate, or postpone?",
    "Who could I tell how I'm really doing?",
    "What would real rest look like this week?",
  ],
  faqs: [
    {
      q: "What are the signs of burnout?",
      a: "Exhaustion that rest doesn't fix, dreading or feeling detached from work, getting less done despite working hard, irritability, trouble concentrating, and losing interest in things you used to enjoy.",
    },
    {
      q: "How do I know if I'm burnt out or just stressed?",
      a: "Stress feels like too much: urgency and anxiety. Burnout feels like nothing left: exhaustion, detachment, and “what's the point?”",
    },
    {
      q: "Is burnout a medical condition?",
      a: "The World Health Organization describes burnout as an occupational phenomenon, not a medical condition. It can overlap with depression, so see a doctor if it is severe or lasting.",
    },
    {
      q: "How long does it take to recover from burnout?",
      a: "Weeks to months, depending on how long it built and whether the causes change. You need real rest and a change in the strain.",
    },
    {
      q: "Can you recover from burnout without quitting your job?",
      a: "Often, if workload, control, support, or boundaries can change. Talk to your manager or HR. If nothing can change, other options may be worth considering.",
    },
    {
      q: "Can GenMyo help with burnout?",
      a: "The Mirror by GenMyo is a free guided reflection on WhatsApp. It can help you name what's draining you and choose a first step. It is not treatment, therapy, or a crisis service.",
    },
  ],
  related: [
    { href: "/languishing-vs-burnout-vs-depression", label: "Languishing vs burnout vs depression" },
    { href: "/overthinking", label: "How to stop overthinking" },
    { href: "/emotional-check-in-questions", label: "Emotional check-in questions" },
    { href: "/feeling-empty", label: "Why you feel empty" },
    { href: "/stuck-in-a-job", label: "Stuck in a job" },
    { href: "/organisations", label: "GenMyo for Business" },
  ],
  closingHeading: "Name what's draining you. Then take one step.",
};

export const wellnessGuidePages: GuidePageData[] = [
  understandEmotions,
  feelingEmpty,
  checkInQuestions,
  feelingLost,
  selfDiscovery,
  burnout,
];
