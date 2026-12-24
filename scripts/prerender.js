import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = "https://www.genmyo.ai";

/** Route → primary source files used for sitemap lastmod (git commit date). */
const ROUTE_SOURCES = {
  "/": ["src/pages/Index.tsx"],
  "/landing": ["src/pages/Landing.tsx"],
  "/linktree": ["src/pages/Linktree.tsx"],
  "/stories": ["src/pages/Stories.tsx"],
  "/founders-story": ["src/pages/FoundersStory.tsx"],
  "/quiz": ["src/pages/Quiz.tsx"],
  "/philosophy": ["src/pages/Philosophy.tsx"],
  "/how-it-works": ["src/pages/HowItWorks.tsx"],
  "/inner-wellness": ["src/pages/InnerWellness.tsx"],
  "/offerings": ["src/pages/Offerings.tsx"],
  "/organisations": ["src/pages/ForBusiness.tsx"],
  "/for-good": ["src/pages/ForGood.tsx"],
  "/alternatives/rosebud": ["src/pages/RosebudAlternative.tsx"],
  "/alternatives/stoic": ["src/pages/StoicAlternative.tsx"],
  "/join": ["src/pages/Join.tsx"],
  "/team": ["src/pages/Team.tsx"],
  "/terms": ["src/pages/Terms.tsx"],
  "/partners": ["src/pages/Partners.tsx"],
  "/blog": ["src/pages/Blog.tsx"],
  "/100-conversations": ["src/pages/ConversationsReport.tsx"],
  "/privacy": ["src/pages/Privacy.tsx"],
  "/crisis": ["src/pages/CrisisSupport.tsx"],
  "/faq": ["src/pages/FAQ.tsx"],
  "/emotional-check-in": ["src/pages/EmotionalCheckIn.tsx"],
  "/feeling-disconnected": ["src/pages/FeelingDisconnected.tsx"],
  "/guides": ["src/pages/HubPage.tsx", "src/data/hubPages.ts"],
  "/self-reflection-questions": ["src/pages/HubPage.tsx", "src/data/hubPages.ts"],
  "/alternatives": ["src/pages/HubPage.tsx", "src/data/hubPages.ts"],
  "/overthinking": ["src/pages/GuidePage.tsx", "src/data/guidePages.ts"],
  "/understand-your-emotions": ["src/pages/GuidePage.tsx", "src/data/guidePagesWellness.ts"],
  "/feeling-empty": ["src/pages/GuidePage.tsx", "src/data/guidePagesWellness.ts"],
  "/emotional-check-in-questions": ["src/pages/GuidePage.tsx", "src/data/guidePagesWellness.ts"],
  "/feeling-lost-in-life": ["src/pages/GuidePage.tsx", "src/data/guidePagesWellness.ts"],
  "/self-discovery": ["src/pages/GuidePage.tsx", "src/data/guidePagesWellness.ts"],
  "/burnout": ["src/pages/GuidePage.tsx", "src/data/guidePagesWellness.ts"],
  "/how-to-start-journaling": ["src/pages/GuidePage.tsx", "src/data/guidePages.ts"],
  "/whatsapp-journaling": ["src/pages/GuidePage.tsx", "src/data/guidePages.ts"],
};

function gitFileLastmod(relPath) {
  try {
    const out = execSync(`git log -1 --format=%cs -- "${relPath}"`, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function sourcesForRoute(route) {
  if (ROUTE_SOURCES[route]) return ROUTE_SOURCES[route];
  if (route.startsWith("/blog/")) {
    return ["src/pages/Blog.tsx", "src/pages/BlogPost.tsx"];
  }
  if (route.startsWith("/reflection-questions/")) {
    return ["src/pages/ReflectionQuestions.tsx", "src/data/reflectionQuestions.ts"];
  }
  if (
    route.startsWith("/feeling-") ||
    route.startsWith("/stuck-") ||
    route.startsWith("/guided-") ||
    route.startsWith("/philosophy-") ||
    route.startsWith("/ai-journaling") ||
    route.startsWith("/is-ai-journaling") ||
    route.startsWith("/free-ai-journaling") ||
    ["/self-awareness", "/inner-alignment", "/quiet-wellness", "/languishing-vs-burnout-vs-depression", "/just-do-something-doesnt-work", "/knowing-what-you-want"].includes(route)
  ) {
    return ["src/pages/ClusterArticle.tsx", "src/data/clusterContent.ts"];
  }
  return ["src/App.tsx"];
}

function lastmodForRoute(route, fallback) {
  const dates = sourcesForRoute(route)
    .map(gitFileLastmod)
    .filter(Boolean)
    .sort();
  return dates.length ? dates[dates.length - 1] : fallback;
}

// Routes to pre-render (also drives sitemap + llms.txt generation)
const routes = [
  "/",
  "/landing",
  "/linktree",
  "/stories",
  "/founders-story",
  "/quiz",
  "/philosophy",
  "/how-it-works",
  "/inner-wellness",
  "/offerings",
  "/organisations",
  "/for-good",
  "/alternatives/rosebud",
  "/alternatives/stoic",
  "/join",
  "/team",
  "/terms",
  "/partners",
  "/blog",
  "/blog/the-conversation-after-the-workshop",
  "/blog/what-a-hundred-honest-conversations-taught-us",
  "/blog/89-percent-wanted-a-better-question",
  "/blog/74-percent-felt-less-tension-after-one-question",
  "/blog/career-alignment-was-the-top-dilemma",
  "/100-conversations",
  "/reflection-questions/feeling-stuck-at-work",
  "/reflection-questions/before-a-big-decision",
  "/reflection-questions/after-a-breakup",
  "/reflection-questions/cant-sleep",
  "/reflection-questions/feeling-behind",
  "/reflection-questions/before-a-career-change",
  "/reflection-questions/feeling-numb",
  "/reflection-questions/sunday-night",
  "/reflection-questions/overwhelmed",
  "/reflection-questions/after-rejection",
  "/privacy",
  "/crisis",
  "/faq",

  // Hubs (plan P4-1)
  "/guides",
  "/self-reflection-questions",
  "/alternatives",

  // Demand-led guides (plan P5)
  "/overthinking",
  "/understand-your-emotions",
  "/feeling-empty",
  "/emotional-check-in-questions",
  "/feeling-lost-in-life",
  "/self-discovery",
  "/burnout",
  "/how-to-start-journaling",
  "/whatsapp-journaling",

  // Cluster 1
  "/ai-journaling-vs-therapy",
  "/is-ai-journaling-private",
  "/free-ai-journaling",
  "/emotional-check-in",
  "/feeling-disconnected",
  "/self-awareness",
  "/inner-alignment",
  "/quiet-wellness",

  // Cluster 2
  "/feeling-stuck",
  "/feeling-stuck-in-life",
  "/feeling-stuck-but-busy",
  "/feeling-stuck-in-your-20s",
  "/stuck-in-a-job",
  "/languishing-vs-burnout-vs-depression",
  "/just-do-something-doesnt-work",
  "/knowing-what-you-want",

  // Cluster 3
  "/guided-reflection",
  "/guided-reflection-end-of-day",
  "/guided-reflection-morning",
  "/guided-reflection-overwhelm",
  "/guided-reflection-clarity",
  "/guided-reflection-decision-making",
  "/guided-reflection-weekly-review",
  "/guided-reflection-career",

  // Cluster 4
  "/philosophy-streaks",
  "/philosophy-self-optimisation-critique",
  "/philosophy-inner-alignment",
  "/philosophy-no-morning-routine",
  "/philosophy-why-wellness-got-loud",
  "/philosophy-growth-at-your-own-pace",
];

/** Routes that must stay reachable but should not be indexed or listed in sitemap. */
// /burnout: health-adjacent guide awaiting qualified review (needsReview in guidePagesWellness.ts). Remove after sign-off.
const NOINDEX_ROUTES = new Set(["/crisis", "/linktree", "/burnout", "/landing"]);

function stripTemplateSeoTags(html) {
  // Remove homepage template tags so Helmet's per-route tags are the only ones.
  // (Previously only <title> was stripped, leaving duplicate description / OG / Twitter / canonical.)
  return html
    .replace(/<title>[^]*?<\/title>/gi, "")
    .replace(/<meta\s+name=["']description["'][^>]*>/gi, "")
    .replace(/<meta\s+name=["']robots["'][^>]*>/gi, "")
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "");
}

function sitemapPriority(route) {
  if (route === "/") return "1.0";
  if (["/join", "/how-it-works", "/inner-wellness", "/offerings", "/quiz", "/organisations"].includes(route)) return "0.9";
  if (["/guides", "/self-reflection-questions", "/alternatives"].includes(route)) return "0.85";
  if (["/overthinking", "/how-to-start-journaling", "/whatsapp-journaling", "/understand-your-emotions", "/feeling-empty", "/emotional-check-in-questions", "/feeling-lost-in-life", "/self-discovery", "/burnout"].includes(route)) return "0.85";
  if (route.startsWith("/blog/") || route.startsWith("/reflection-questions/")) return "0.7";
  if (
    route.startsWith("/feeling-") ||
    route.startsWith("/guided-") ||
    route.startsWith("/philosophy-") ||
    route.startsWith("/alternatives/") ||
    ["/emotional-check-in", "/self-awareness", "/inner-alignment", "/quiet-wellness"].includes(route)
  ) {
    return "0.75";
  }
  return "0.8";
}

function sitemapChangefreq(route) {
  if (route === "/" || route === "/blog" || route === "/organisations") return "weekly";
  return "monthly";
}

function writeSitemap(distDir, fallbackLastmod) {
  const indexed = routes.filter((route) => !NOINDEX_ROUTES.has(route));
  const urls = indexed
    .map((route) => {
      const loc = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
      const lastmod = lastmodForRoute(route, fallbackLastmod);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${sitemapChangefreq(route)}</changefreq>
    <priority>${sitemapPriority(route)}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  fs.writeFileSync(path.join(distDir, "sitemap.xml"), xml, "utf8");
  const distinctLastmods = new Set(
    indexed.map((route) => lastmodForRoute(route, fallbackLastmod)),
  );
  console.log(
    `Saved: ${path.join(distDir, "sitemap.xml")} (${indexed.length} URLs, ${distinctLastmods.size} distinct lastmod values)`,
  );
}

function writeLlmsTxt(distDir, lastmod) {
  const indexed = routes.filter((route) => !NOINDEX_ROUTES.has(route));
  const core = [
    "/",
    "/how-it-works",
    "/inner-wellness",
    "/offerings",
    "/quiz",
    "/join",
    "/stories",
    "/founders-story",
    "/philosophy",
    "/100-conversations",
    "/blog",
    "/team",
    "/partners",
    "/organisations",
    "/for-good",
    "/faq",
    "/guides",
    "/self-reflection-questions",
    "/alternatives",
    "/privacy",
    "/terms",
  ];

  const label = (route) => {
    const labels = {
      "/": "Home",
      "/how-it-works": "How it works",
      "/inner-wellness": "Inner Wellness",
      "/offerings": "Offerings",
      "/quiz": "Inner weather quiz",
      "/join": "Join / register",
      "/stories": "Stories",
      "/founders-story": "Founders' story",
      "/philosophy": "Philosophy",
      "/100-conversations": "100 conversations report",
      "/blog": "Blog",
      "/team": "Team",
      "/partners": "Partners",
      "/organisations": "Organisations",
      "/for-good": "For good",
      "/faq": "FAQ",
      "/privacy": "Privacy",
      "/terms": "Terms",
      "/emotional-check-in": "Emotional check-in",
      "/feeling-disconnected": "Feeling disconnected",
      "/self-awareness": "Self-awareness",
      "/inner-alignment": "Inner alignment",
      "/quiet-wellness": "Quiet wellness",
      "/feeling-stuck": "Feeling stuck",
      "/guided-reflection": "Guided reflection hub",
      "/ai-journaling-vs-therapy": "AI journaling vs therapy",
      "/is-ai-journaling-private": "Is AI journaling private",
      "/free-ai-journaling": "Free AI journaling",
      "/alternatives/rosebud": "Rosebud alternative",
      "/alternatives/stoic": "Stoic alternative",
      "/guides": "All guides (hub)",
      "/self-reflection-questions": "Self-reflection questions (hub)",
      "/alternatives": "Journaling app comparisons (hub)",
      "/overthinking": "How to stop overthinking",
      "/understand-your-emotions": "How to understand your emotions",
      "/feeling-empty": "Why you feel empty when life is good",
      "/emotional-check-in-questions": "Emotional check-in questions for adults",
      "/feeling-lost-in-life": "Feeling lost in life",
      "/self-discovery": "Self-discovery questions and steps",
      "/burnout": "Signs of burnout",
      "/how-to-start-journaling": "How to start journaling",
      "/whatsapp-journaling": "WhatsApp journaling",
    };
    return labels[route] || route.replace(/^\//, "");
  };

  const line = (route) =>
    route === "/"
      ? `- **${label(route)}:** ${SITE_URL}/`
      : `- **${label(route)}:** ${SITE_URL}${route}`;

  const highIntent = indexed.filter((r) =>
    [
      "/overthinking",
      "/understand-your-emotions",
      "/feeling-empty",
      "/emotional-check-in-questions",
      "/feeling-lost-in-life",
      "/self-discovery",
      "/how-to-start-journaling",
      "/whatsapp-journaling",
      "/emotional-check-in",
      "/feeling-disconnected",
      "/self-awareness",
      "/inner-alignment",
      "/quiet-wellness",
      "/feeling-stuck",
      "/guided-reflection",
      "/ai-journaling-vs-therapy",
      "/is-ai-journaling-private",
      "/free-ai-journaling",
    ].includes(r)
  );
  const reflectionQs = indexed.filter((r) => r.startsWith("/reflection-questions/"));
  const comparisons = indexed.filter((r) => r.startsWith("/alternatives/"));

  const llms = `# GenMyo

> GenMyo is an inner wellness platform delivered entirely through WhatsApp. Its core experience, The Mirror Project by GenMyo, is a guided reflection - a few honest questions, asked slowly, that help you reconnect with yourself and see what's actually going on. Not therapy. Not another app. No advice. GenMyo is not therapy, not a diagnostic tool, and not a crisis service.

## Organization
- **Name:** GenMyo
- **Alternate names:** GenMyō; The Mirror Project by GenMyo
- **Website:** ${SITE_URL}/
- **Founder:** Rajit Punshi - ${SITE_URL}/founders-story
- **Category:** Inner wellness (guided reflection on WhatsApp)
- **Core product:** The Mirror Project by GenMyo
- **Contact:** hello@genmyo.ai
- **Social:** https://www.linkedin.com/company/genmyo · https://www.instagram.com/genmyoai/ · https://x.com/GenmyoAI

## Start here (canonical pages)
${core.filter((r) => indexed.includes(r)).map(line).join("\n")}

## Inner wellness guides (high-intent)
${highIntent.map(line).join("\n")}

## Reflection questions by situation
${reflectionQs.map((r) => `- ${SITE_URL}${r}`).join("\n")}

## Comparisons
${comparisons.map(line).join("\n")}

## Discovery
- **Sitemap:** ${SITE_URL}/sitemap.xml
- **Full page index for LLMs:** ${SITE_URL}/llms-full.txt
- **Last updated:** ${lastmod}
`;

  const full = `# GenMyo - full site index for LLMs
# Summary: ${SITE_URL}/llms.txt
# Sitemap: ${SITE_URL}/sitemap.xml
# Last updated: ${lastmod}

## Entity (verbatim)
GenMyo is an inner wellness platform delivered entirely through WhatsApp. Its core experience, The Mirror Project by GenMyo, is a guided reflection - a few honest questions, asked slowly, that help you reconnect with yourself and see what's actually going on. Not therapy. Not another app. No advice. GenMyo is not therapy, not a diagnostic tool, and not a crisis service.

## All public URLs

${indexed
  .map((route) => (route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`))
  .join("\n")}
`;

  fs.writeFileSync(path.join(distDir, "llms.txt"), llms, "utf8");
  fs.writeFileSync(path.join(distDir, "llms-full.txt"), full, "utf8");
  console.log(`Saved: ${path.join(distDir, "llms.txt")}`);
  console.log(`Saved: ${path.join(distDir, "llms-full.txt")}`);
}

function renderRoute(render, template, route) {
  const helmetContext = {};
  const appHtml = render(route, helmetContext);
  const { helmet } = helmetContext;

  let html = stripTemplateSeoTags(template);

  if (helmet) {
    const helmetTags = [
      helmet.title?.toString(),
      helmet.meta?.toString(),
      helmet.link?.toString(),
      helmet.script?.toString(),
    ]
      .filter(Boolean)
      .join("\n");

    html = html.replace("</head>", `${helmetTags}\n</head>`);

    // Apply <html lang> (and other html attributes) set via Helmet.
    const htmlAttrs = helmet.htmlAttributes?.toString();
    if (htmlAttrs) {
      html = html.replace(/<html[^>]*>/i, `<html ${htmlAttrs}>`);
    }
  }

  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

async function run() {
  const serverEntryPath = path.resolve(__dirname, "../dist/server/entry-server.js");
  const templatePath = path.resolve(__dirname, "../dist/index.html");
  const distDir = path.resolve(__dirname, "../dist");

  if (!fs.existsSync(serverEntryPath)) {
    console.error(`Server build not found at ${serverEntryPath}. Make sure to build the server first.`);
    process.exit(1);
  }

  if (!fs.existsSync(templatePath)) {
    console.error(`Template not found at ${templatePath}. Make sure to build the client first.`);
    process.exit(1);
  }

  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const template = fs.readFileSync(templatePath, "utf8");
  const lastmod = new Date().toISOString().slice(0, 10);

  console.log("Starting prerendering...");

  for (const route of routes) {
    console.log(`Prerendering route: ${route}`);
    const html = renderRoute(render, template, route);

    let filePath;
    if (route === "/") {
      filePath = path.join(distDir, "index.html");
    } else {
      const fileDir = path.join(distDir, route.replace(/^\//, ""));
      fs.mkdirSync(fileDir, { recursive: true });
      filePath = path.join(fileDir, "index.html");
    }

    fs.writeFileSync(filePath, html, "utf8");
    console.log(`Saved: ${filePath}`);
  }

  // Real 404 document for unknown URLs (Vercel serves this with status 404 when the SPA catch-all is removed)
  console.log("Prerendering 404.html");
  const notFoundHtml = renderRoute(render, template, "/__not_found__");
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");
  console.log(`Saved: ${path.join(distDir, "404.html")}`);

  writeSitemap(distDir, lastmod);
  writeLlmsTxt(distDir, lastmod);

  console.log("Prerendering completed successfully!");
}

run().catch((err) => {
  console.error("Error during prerendering:", err);
  process.exit(1);
});
