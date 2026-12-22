export const SITUATIONS = [
  { label: "My future", sub: "Work, studies, money and direction", q: "What would success look like on your own terms?", view: "You can be ambitious without measuring your life against someone else's.", to: "mirror" },
  { label: "My relationships", sub: "Love, friendships, family and belonging", q: "What would you like someone to understand about you?", view: "Sometimes connection begins with naming what we need.", to: "human" },
  { label: "My wellbeing", sub: "Balance, emotions and life changes", q: "What would taking care of yourself look like today?", view: "Even a small pause can make room for a choice.", to: "practice" },
  { label: "Myself", sub: "Identity, confidence and discovery", q: "When do you feel most like yourself?", view: "Notice the moments when you feel less need to prove anything.", to: "mirror" },
  { label: "My possibilities", sub: "Purpose, happiness and growth", q: "What possibility would you love to explore?", view: "Growth can begin with curiosity, not dissatisfaction.", to: "cards" },
] as const;

export type OfferingId = "mirror" | "cards" | "practice" | "human";

export const OFFERINGS: { id: OfferingId; tone: string; name: string; line: string; cta: string }[] = [
  { id: "mirror", tone: "mirror", name: "The Mirror", line: "Your 24x7 AI agent. Start here.", cta: "Try a Mirror reflection" },
  { id: "cards", tone: "cards", name: "Daily Reflection Card", line: "A small card after you sign up", cta: "Open a daily reflection" },
  { id: "practice", tone: "practice", name: "Guided Practices", line: "Make a little space for yourself", cta: "Try a moment to breathe" },
  { id: "human", tone: "guides", name: "Human Connections", line: "Hear from the voice of experience", cta: "Explore human support" },
];

export const PURPOSE_LINES = [
  "Happiness is our purpose.",
  "Inner Wellness is the pathway and your journey.",
  "GenMyo is your guide.",
] as const;

export const FOR_YOU_ITEMS = [
  {
    title: "Your 24x7 Mirror",
    detail: "An AI agent you can talk to at any hour. This is where you start.",
  },
  {
    title: "Daily Reflection Card",
    detail: "A small card that comes to you once you sign up, if you choose it.",
  },
  {
    title: "Mindfulness practices",
    detail: "Audio and video practices, and breathing, to meet your mood or need.",
  },
  {
    title: "Your Life Journey's Journal",
    detail: "The moments you keep, gathered as your own record.",
  },
  {
    title: "My GenMyo dashboard",
    detail: "Monitor and manage all of this in one place. And so much more.",
  },
] as const;

export const ASK_MIRROR = [
  "Mindfulness practice (audio, video, breathing) to meet your mood or need, 24x7",
  "Our mindfulness guides or mentors",
  "Reflections on the key issues you are grappling with",
  "Your My GenMyo dashboard, and so much more",
] as const;

export const START_PATH = [
  {
    title: "Start with The Mirror",
    detail: "Your 24x7 AI agent. Engage whenever you want. Ask, reflect, and continue at your pace.",
  },
  {
    title: "Daily Reflection Cards",
    detail: "Once you sign up, you can switch Daily Reflection Cards on. They arrive on WhatsApp only if you choose them.",
  },
  {
    title: "Guided Practices",
    detail: "A practice can come on a card, or from The Mirror, based on your mood or when you ask for it, 24x7.",
  },
  {
    title: "Human Connections",
    detail: "A guide or mentor is available when you want a person, or when The Mirror proposes one. Sessions are optional and paid separately.",
  },
  {
    title: "My GenMyo dashboard",
    detail: "Everything above is reflected there, so you can monitor and manage your journey.",
  },
] as const;

export const THREADS = {
  overthinking: {
    chip: "I keep overthinking",
    reflect: "It sounds like your mind keeps circling something.",
    ask: "That sounds tiring. What does your mind keep coming back to?",
    replies: ["Something I said", "A decision I haven't made"],
    follow: "When it replays, what are you hoping you'll figure out?",
  },
  stuck: {
    chip: "I feel stuck",
    reflect: "It sounds like things feel stuck at the moment.",
    ask: "Stuck can mean a few things. Where do you feel it most?",
    replies: ["Work or studies", "Life in general"],
    follow: "If nothing had to be decided today, what would you be curious about?",
  },
  pressure: {
    chip: "Everything is a lot right now",
    reflect: "It sounds like there's a lot on you right now.",
    ask: "I hear you. What is taking up the most room?",
    replies: ["Too much to do", "What others expect"],
    follow: "Which part of that is really yours to carry?",
  },
  unsure: {
    chip: "I'm not sure",
    reflect: "That's a fine place to start.",
    ask: "How has today been, in a few words?",
    replies: ["Flat", "Up and down"],
    follow: "Was there one moment today you would like to look at again?",
  },
} as const;

export type ThreadKey = keyof typeof THREADS;

export const GUIDES = [
  {
    name: "Mindfulness guide",
    does: "Meditation, breathing, sleep, anxiety and stress.",
    tagline: "Meditation, breathing, sleep, anxiety and stress.",
  },
  {
    name: "Mentor",
    does: "Life coaches and career mentors.",
    tagline: "Life coaches and career mentors.",
  },
];

export const WEEK_ONE = {
  week: 1,
  title: "One small thing, done well",
  sub: "just one, done properly",
  reflection: "What is one small thing you could do well today, just for the quiet good of doing it right?",
};

export const REFLECTIONS = [
  { theme: "Possibility", thought: "You don't have to have it all figured out.", q: "What expectation could you let go of today?", act: "Take one small step without needing to know the entire path." },
  { theme: "Connection", thought: "Being heard can change how we see ourselves.", q: "Who makes you feel comfortable being yourself?", act: "Make space for a conversation without rushing." },
  { theme: "Self-worth", thought: "Your worth is not a measure of your productivity.", q: "When do you feel most yourself, beyond achievement?", act: "Make time for something you enjoy simply because you enjoy it." },
  { theme: "Presence", thought: "Life is happening in the ordinary moments, too.", q: "What small moment would you like to notice today?", act: "Give that moment your full attention." },
];

export const BREATHE_STEPS: [string, string, number][] = [
  ["Breathe in", "Slowly, through your nose.", 4],
  ["Hold gently", "Skip the hold if it's uncomfortable.", 4],
  ["Breathe out", "Let your shoulders drop.", 4],
  ["Rest", "Nothing to do.", 4],
];

export const BREATHE_SEQUENCE = Array.from({ length: 4 }, (_, round) =>
  BREATHE_STEPS.map((step) => ({ phase: step[0], cue: step[1], secs: step[2], round: round + 1 }))
).flat();

export const STAGES: { name: string; verb: string; text: string; offering: OfferingId | null }[] = [
  { name: "Seeker", verb: "Reflect", text: "Pause and check in with yourself.", offering: "mirror" },
  {
    name: "Aware",
    verb: "Understand",
    text: "Mirror chats, one-to-one sessions with human mentors and mindfulness guides, and community discussions and chats.",
    offering: null,
  },
  {
    name: "Practising",
    verb: "Reset and act",
    text: "Establish your GenMyo routine: Mirror chats, Reflection Cards, mindfulness practices and content, sessions with human mentors and guides, and community discussions and sessions.",
    offering: null,
  },
  {
    name: "Growing",
    verb: "Grow",
    text: "Through regular practice, and by seeking to learn more through Mirror and human chats.",
    offering: null,
  },
  {
    name: "Contributing",
    verb: "Contribute",
    text: "Become a mentor or guide yourself, and the voice of experience, through GenMyo.",
    offering: null,
  },
];

export const BEGIN_AIMS = ["A busy, crowded mind", "Feeling disconnected", "Unsure of the next step"];
export const TOWARDS_AIMS = ["A calmer, clearer mind", "More presence in your relationships", "A stronger sense of purpose with Agency"];

export const FAQS: { q: string; a: string; crisis?: boolean; faq?: boolean }[] = [
  { q: "Where do I start?", a: "Start with The Mirror, your 24x7 AI agent. You can engage whenever you want. After you sign up, Daily Reflection Cards can come to you if you switch them on." },
  { q: "Is The Mirror a person?", a: "No. The Mirror is AI. Mentors, guides, coaches and counsellors are real people." },
  { q: "Is it really there at any hour?", a: "The Mirror is available 24x7. Guided Practices can come from a card or from The Mirror, based on your mood or when you ask. Guides and mentors are people: ask at any hour, meet at a time you agree." },
  { q: "What is My GenMyo, and how do I open it?", a: "It is your dashboard. It keeps the moments you save, your journal, and your preferences, so you can monitor and manage the journey. Ask The Mirror on WhatsApp for “My GenMyo”. There is no password and no separate app.", faq: true },
  { q: "Do I need to download an app?", a: "No. GenMyo is on WhatsApp. Tap “Begin my journey”, complete the short steps and say hello." },
  { q: "What is free?", a: "It is free to begin, and you can explore the samples without registering. Professional human sessions are paid separately." },
  { q: "Is this therapy or a crisis service?", a: "No. GenMyo is not therapy, a diagnosis or an emergency service.", crisis: true },
];
