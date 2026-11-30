/** AIIP-NEWS-03 — curated editorial preview, not a live feed or an RSS collector. */
export const NEWS_REVIEW_DATE = "2026-11-29";
export const NEWS_LENSES = Object.freeze([
  "AI Doing Good",
  "AI Gone Wrong",
  "New Models & Tools",
  "Strange & Surprising",
  "Safety, Policy & Society",
]);
export const NEWS_SOURCES = Object.freeze([
  { name: "Nature Medicine", type: "Peer-reviewed medical research", url: "https://www.nature.com/nm/" },
  { name: "Georgia State University News", type: "University research reporting", url: "https://news.gsu.edu/" },
  { name: "The Guardian", type: "Independent news reporting", url: "https://www.theguardian.com/technology/artificialintelligenceai" },
  { name: "MIT News", type: "University and research", url: "https://news.mit.edu/topic/artificial-intelligence2" },
  { name: "arXiv", type: "Preprints, not peer reviewed by default", url: "https://arxiv.org/list/cs.AI/recent" },
  { name: "MIT Technology Review", type: "Independent journalism", url: "https://www.technologyreview.com/topic/artificial-intelligence/" },
  { name: "TechCrunch", type: "Independent technology reporting", url: "https://techcrunch.com/category/artificial-intelligence/" },
  { name: "The Verge", type: "Independent reporting", url: "https://www.theverge.com/ai-artificial-intelligence" },
  { name: "OpenAI", type: "First-party announcements", url: "https://openai.com/news/" },
  { name: "Google DeepMind", type: "First-party announcements", url: "https://deepmind.google/blog/" },
  { name: "Anthropic", type: "First-party announcements", url: "https://www.anthropic.com/news" },
]);
export const NEWS_STORIES = Object.freeze([
  {
    id: "nature-medicine-2026-open-scientist",
    title: "An open agentic AI co-scientist for clinical and biomedical discovery",
    publisher: "Nature Medicine",
    sourceType: "Peer-reviewed research article",
    url: "https://www.nature.com/articles/s41591-026-04808-6",
    publishedAt: "2026-11-16",
    lens: "AI Doing Good",
    evidenceStatus: "Peer-reviewed study; results reported by researchers",
    context: "Researchers tested an AI research assistant in five biomedical case studies. It helped generate analyses and leads for human scientists to examine. These results do not show that it improves patient care.",
    featured: true,
  },
  {
    id: "verge-2026-claude-ship",
    title: "Claude AI can review pull requests and ship fixes on its own now",
    publisher: "The Verge",
    sourceType: "Independent technology reporting",
    url: "https://www.theverge.com/ai-artificial-intelligence/1040134/anthropic-claude-ship-ai-pull-requests",
    publishedAt: "2026-11-23",
    lens: "New Models & Tools",
    evidenceStatus: "Reporting with provider-attributed product claims",
    context: "Claude Ship is designed to help software teams review code changes, address failed checks and, if company policy allows, approve routine updates. Those safeguards and capabilities are largely described by its maker, not independently verified here.",
    featured: false,
  },
  {
    id: "gsu-2026-agent-guardrails",
    title: "New Study Reveals AI Guardrails Are Easy to Break",
    publisher: "Georgia State University News",
    sourceType: "University research report",
    url: "https://news.gsu.edu/2026/11/19/new-study-reveals-ai-guardrails-are-easy-to-break/",
    publishedAt: "2026-11-19",
    lens: "Safety, Policy & Society",
    evidenceStatus: "University-reported experimental research",
    context: "Researchers tested AI-agent safeguards in simulated online-harassment scenarios. Their findings show how some protections can fail under particular conditions, not that every deployed AI system can be broken in the same way.",
    featured: false,
  },
  {
    id: "mit-2026-common-neural-code",
    title: "Many languages, one common neural code",
    publisher: "MIT News",
    sourceType: "University research report",
    url: "https://news.mit.edu/2026/many-languages-one-common-neural-code-1123",
    publishedAt: "2026-11-23",
    lens: "Strange & Surprising",
    evidenceStatus: "University report of published neuroscience research",
    context: "Scientists used multilingual AI models to compare brain responses among speakers of 21 languages. The results suggest some shared patterns in how meaning is represented, not that AI and human brains work the same way.",
    featured: false,
  },
  {
    id: "guardian-2026-ai-court-cases",
    title: "Dozens of court cases in England and Wales affected by undisclosed AI use in 2026",
    publisher: "The Guardian",
    sourceType: "Independent investigative reporting",
    url: "https://www.theguardian.com/technology/2026/nov/26/dozens-of-court-cases-in-england-and-wales-affected-by-undisclosed-ai-use-in-2026",
    publishedAt: "2026-11-26",
    lens: "AI Gone Wrong",
    evidenceStatus: "Investigation based on published court judgments",
    context: "An investigation identified at least 25 court cases involving problems such as fabricated legal citations and AI-written statements. These are documented misuses by people, not cases of AI acting independently.",
    featured: false,
  },
]);

/** A purely offline policy check. The published page never fetches external feeds. */
const HOSTS = Object.freeze({
  "Nature Medicine": ["www.nature.com", "nature.com"],
  "Georgia State University News": ["news.gsu.edu"],
  "The Guardian": ["www.theguardian.com", "theguardian.com"],
  "MIT News": ["news.mit.edu"],
  "The Verge": ["www.theverge.com", "theverge.com"],
  "arXiv": ["arxiv.org"],
  "Anthropic": ["www.anthropic.com", "anthropic.com"],
});
export function validateEditorialPreview(stories = NEWS_STORIES) {
  if (!Array.isArray(stories) || !stories.length) throw new Error("no_preview_stories");
  const ids = new Set();
  let featured = 0;
  for (const story of stories) {
    if (!story || typeof story !== "object" || ids.has(story.id)) throw new Error("invalid_or_duplicate_id");
    ids.add(story.id);
    if (!NEWS_LENSES.includes(story.lens)) throw new Error("unknown_lens");
    if (!HOSTS[story.publisher]) throw new Error("publisher_not_reviewed");
    const url = new URL(story.url);
    if (url.protocol !== "https:" || url.username || url.password || url.port || !HOSTS[story.publisher].includes(url.hostname)) throw new Error("unsafe_article_url");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(story.publishedAt) || !Number.isFinite(Date.parse(story.publishedAt + "T00:00:00Z")) || story.publishedAt > NEWS_REVIEW_DATE) throw new Error("invalid_article_date");
    for (const field of ["title", "sourceType", "context", "evidenceStatus"]) {
      if (typeof story[field] !== "string" || !story[field].trim() || /<[^>]*>/.test(story[field])) throw new Error("invalid_preview_text");
    }
    if (story.featured) featured++;
  }
  if (featured !== 1) throw new Error("exactly_one_editorial_example_lead");
  return true;
}
