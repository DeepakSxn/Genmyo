# GenMyo UTM policy

**Hard rules:**
1. Every owned link lands on `/join` or `/quiz` (or a content page that CTAs there). Never bare `wa.me`.
2. **No UTMs on internal (same-site) links.** Use clean paths + `data-cta-location` for GA4. *(T-13)*
3. UTMs are for **off-site** surfaces only: Instagram bio, LinkedIn, email, ads, partners.

## On-site (no UTM)

```
/join
/quiz
/join?from=quiz
/join?context=<slug>   ← short encoded slug only (P1-5)
```

Attribute with `data-cta-location` values such as `nav`, `hero`, `footer`, `content`, `linktree`.

## Off-site format

```
https://www.genmyo.ai/join?utm_source=<channel>&utm_medium=<type>&utm_campaign=<name>[&utm_content=<slot>]
```

| Channel | `utm_source` | `utm_medium` | `utm_campaign` |
|---|---|---|---|
| WhatsApp referral | `whatsapp` | `referral` | `mirror_referral` |
| WhatsApp status / broadcast | `whatsapp` | `social` | `<campaign>` |
| Founder outreach | `founder` | `direct_message` | `<founder_name>` |
| Community partner | `community` | `partner` | `<community_name>` |
| Creator | `instagram` / `linkedin` | `creator` | `<creator_handle>` |
| Meta ads | `facebook` / `instagram` | `paid_social` | `<angle>` |
| Guide / coach partner | `partner` | `referral` | `<partner_name>` |
| B2B outreach | `linkedin` | `outreach` | `b2b_pilot` |
| Hiring / investor | `linkedin` / `wellfound` | `referral` | `hiring` / `investor` |
| Product Hunt | `producthunt` | `referral` | `launch` |
| Linktree **bio URL** (paste outside the site) | `linktree` | `social` | `primary_join` |

## Examples (off-site only)

- Instagram bio: `https://www.genmyo.ai/quiz?utm_source=instagram&utm_medium=social&utm_campaign=bio`
- Hiring LinkedIn: `https://www.genmyo.ai/?utm_source=linkedin&utm_medium=referral&utm_campaign=hiring`

Helper: `absoluteCampaignUrl()` in `src/lib/utm.ts`.
