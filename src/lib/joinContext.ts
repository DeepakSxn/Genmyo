/**
 * Short, crawl-safe `?context=` slugs for /join (T-12).
 * Never put free-text or apostrophe-heavy phrases in the URL.
 */

const JOIN_CONTEXT_BY_SLUG: Record<string, string> = {
  "feeling-disconnected": "I've been feeling disconnected from myself",
  "feeling-stuck-at-work": "I want to reflect on feeling stuck at work",
  "before-a-big-decision": "I want to reflect on a big decision",
  "after-a-breakup": "I want to reflect after a breakup",
  "cant-sleep": "I want to reflect on not being able to sleep",
  "feeling-behind": "I want to reflect on feeling behind",
  "before-a-career-change": "I want to reflect before a career change",
  "feeling-numb": "I want to reflect on feeling numb",
  "sunday-night": "I want to reflect on Sunday-night feelings",
  "overwhelmed": "I want to reflect on feeling overwhelmed",
  "after-rejection": "I want to reflect after rejection",
  // Prompt-generator scenarios
  career: "I'd like to reflect on my career path",
  overwhelm: "I'd like to reflect on task overwhelm",
  decision: "I'd like to reflect on a hard decision",
  meh: "I'd like to reflect on feeling stagnant",
  // Guide pages (plan P5)
  overthinking: "I keep overthinking something and want to see it clearly",
  "start-journaling": "I'd like to start journaling with guided questions",
  "whatsapp-journaling": "I'd like to try journaling on WhatsApp",
  "self-reflection-questions": "I'd like to be asked a few honest self-reflection questions",
  emotions: "I'd like help naming what I'm feeling",
  "feeling-empty": "I've been feeling empty even though things are okay",
  "emotional-check-in": "I'd like a quick emotional check-in",
  "feeling-lost": "I've been feeling lost and want to find a next step",
  "self-discovery": "I'd like to understand myself better",
  burnout: "I think I'm running on empty and want to reflect on it",
};

/** Build an internal /join path with a short context slug (no free text). */
export function joinWithContext(slug: string): string {
  return `/join?context=${encodeURIComponent(slug)}`;
}

/** Resolve a URL context param to prefill text on the join form. */
export function resolveJoinContext(raw: string | null): string {
  if (!raw) return "";
  const slug = raw.trim();
  if (JOIN_CONTEXT_BY_SLUG[slug]) return JOIN_CONTEXT_BY_SLUG[slug];
  // Legacy free-text URLs: keep as-is so old links still prefills.
  return slug;
}
