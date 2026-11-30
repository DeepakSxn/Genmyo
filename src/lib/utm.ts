/**
 * UTM helpers for **external / off-site** campaign URLs only.
 *
 * Hard rule (SEO plan T-13): **no UTMs on internal (same-site) links.**
 * On-site CTAs use clean `/join` or `/quiz` plus `data-cta-location` for GA4.
 *
 * Format for off-site: ?utm_source=&utm_medium=&utm_campaign=
 * See guide/utm_policy.md.
 */

export type UtmParams = {
  source: string;
  medium: string;
  campaign: string;
  content?: string;
};

/** Build a path+query for links that leave the site (bios, ads, email). */
export function withUtm(path: string, utm: UtmParams): string {
  const [base, existing = ""] = path.split("?");
  const params = new URLSearchParams(existing);
  params.set("utm_source", utm.source);
  params.set("utm_medium", utm.medium);
  params.set("utm_campaign", utm.campaign);
  if (utm.content) params.set("utm_content", utm.content);
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

/** Absolute campaign URL for paste into Instagram, LinkedIn, email, etc. */
export function absoluteCampaignUrl(
  path: string,
  utm: UtmParams,
  origin = "https://www.genmyo.ai",
): string {
  const rel = withUtm(path, utm);
  return `${origin.replace(/\/$/, "")}${rel.startsWith("/") ? "" : "/"}${rel}`;
}
