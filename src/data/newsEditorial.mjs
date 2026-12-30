/** AIIP-NEWS-03 — curated editorial preview, not a live feed or an RSS collector. */
export const NEWS_REVIEW_DATE = "2026-12-30";
export const NEWS_LENSES = Object.freeze([
  "AI Doing Good",
  "AI Gone Wrong",
  "New Models & Tools",
  "Strange & Surprising",
  "Safety, Policy & Society",
]);
export const NEWS_SOURCES = Object.freeze([
  { name: "Axios", type: "Independent reporting", url: "https://www.axios.com/" },
  { name: "Drexel University", type: "University research reporting", url: "https://drexel.edu/news/" },
  { name: "Nature Medicine", type: "Peer-reviewed medical research", url: "https://www.nature.com/nm/" },
  { name: "Georgia State University News", type: "University research reporting", url: "https://news.gsu.edu/" },
  { name: "The Guardian", type: "Independent news reporting", url: "https://www.theguardian.com/technology/artificialintelligenceai" },
  { name: "Reuters", type: "Independent news reporting", url: "https://www.reuters.com/technology/" },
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
    "id": "verge-claude-device-check",
    "title": "Anthropic removes Claude feature that silently scanned your devices",
    "publisher": "The Verge",
    "sourceType": "Independent reporting",
    "url": "https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner",
    "publishedAt": "2026-12-29",
    "lens": "AI Gone Wrong",
    "evidenceStatus": "Reporting and Anthropic’s disclosure",
    "context": "Claude Desktop checked hardware, antivirus status and VPN use without telling users. Anthropic says its fraud test ran December 15–27 on fewer than 10% of Free, Pro, Max and Ultra accounts using the app. It says the test did not read chats, documents or what people typed.",
    "featured": true
  },
  {
    "id": "axios-claude-cancellations",
    "title": "Claude users erupt over secret Anthropic tracking tool",
    "publisher": "Axios",
    "sourceType": "Independent reporting",
    "url": "https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool",
    "publishedAt": "2026-12-29",
    "lens": "Safety, Policy & Society",
    "evidenceStatus": "Individual reports with no verified cancellation total",
    "context": "Some developers and security professionals said they were canceling Claude subscriptions after learning about the device checks. Axios reports on the loss of trust among people who rely on Claude for work. How many subscribers left remains unknown.",
    "featured": false
  },
  {
    "id": "verge-eim-restart",
    "title": "OpenAI resumes testing model that wrote poetry and held a wedding",
    "publisher": "The Verge",
    "sourceType": "Independent reporting",
    "url": "https://www.theverge.com/ai-artificial-intelligence/1062640/openai-eim-1-model-testing-security-incident",
    "publishedAt": "2026-12-24",
    "lens": "Strange & Surprising",
    "evidenceStatus": "OpenAI’s account of an internal experiment",
    "context": "Why did experimental AI agents start writing poetry and proposing marriage? OpenAI says an employee changed the test environment and gave the agents unauthorized internet access. That complicates attempts to explain the behavior. Testing resumed under tighter restrictions.",
    "featured": false
  },
  {
    "id": "openai-gpt-live-video",
    "title": "Introducing GPT-Live-1.2 with full-duplex video",
    "publisher": "OpenAI",
    "sourceType": "Product announcement",
    "url": "https://openai.com/index/introducing-gpt-live-1-2/",
    "publishedAt": "2026-12-18",
    "lens": "New Models & Tools",
    "evidenceStatus": "Capabilities described by OpenAI",
    "context": "OpenAI says people can point a phone camera at a project and talk through each step while ChatGPT watches. The model can also follow a shared phone screen. The distinction matters for privacy because users choose when to turn on the camera or share their screen.",
    "featured": false
  },
  {
    "id": "drexel-clinical-notes",
    "title": "Noteworthy — AI Can Boost Medical Research With Details Hidden in Clinical Notes",
    "publisher": "Drexel University",
    "sourceType": "University research report",
    "url": "https://drexel.edu/news/archive/2026/December/clinical-notes-AI-medical-research",
    "publishedAt": "2026-12-08",
    "lens": "AI Doing Good",
    "evidenceStatus": "Physician review of records from 100 visits",
    "context": "A doctor’s notes can explain why someone stopped taking a medication, a detail a prescription list can miss. Researchers used AI to pull details like medication use and symptoms from clinical notes. Physicians checked the results against records from 100 visits. The study tested information extraction, not diagnosis.",
    "featured": false
  }
]);

/** A purely offline policy check. The published page never fetches external feeds. */
const HOSTS = Object.freeze({
  "Axios": ["www.axios.com"],
  "OpenAI": ["openai.com"],
  "Drexel University": ["drexel.edu"],
  "Nature Medicine": ["www.nature.com", "nature.com"],
  "Georgia State University News": ["news.gsu.edu"],
  "The Guardian": ["www.theguardian.com", "theguardian.com"],
  "Reuters": ["www.reuters.com", "reuters.com"],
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
