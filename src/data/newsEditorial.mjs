/** AIIP-NEWS-03 — curated editorial preview, not a live feed or an RSS collector. */
export const NEWS_REVIEW_DATE = "2026-12-06";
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
    "id": "mit-2026-pregnancy-complications",
    "title": "Could AI be used to predict pregnancy complications?",
    "publisher": "MIT News",
    "sourceType": "University research report",
    "url": "https://news.mit.edu/2026/could-ai-be-used-predict-pregnancy-complications-1203",
    "publishedAt": "2026-12-03",
    "lens": "AI Doing Good",
    "evidenceStatus": "University report of published medical research",
    "context": "Researchers trained AI models using data from more than 400,000 pregnancies to investigate whether routine medical measurements could help predict complications earlier. The findings suggest potential benefits for identifying certain pregnancy risks, although the technology is not yet ready for clinical deployment.",
    "featured": true
  },
  {
    "id": "reuters-2026-amazon-ergo",
    "title": "Amazon unveils new open-weight AI model, faster chip at annual conference",
    "publisher": "Reuters",
    "sourceType": "Independent technology reporting",
    "url": "https://www.reuters.com/business/retail-consumer/amazon-unveils-new-open-weight-ai-model-faster-chip-annual-conference-2026-12-01/",
    "publishedAt": "2026-12-01",
    "lens": "New Models & Tools",
    "evidenceStatus": "Reporting with provider-attributed capabilities",
    "context": "Amazon introduced Ergo, an AI model designed for software engineering and complex agentic workflows. Its downloadable model weights allow organizations to customize and host it on their own infrastructure, expanding alternatives to proprietary AI services. Performance claims remain subject to independent evaluation.",
    "featured": false
  },
  {
    "id": "anthropic-2026-joint-cryptography",
    "title": "Joint statement from Anthropic and OpenAI on recent advances in cryptography",
    "publisher": "Anthropic",
    "sourceType": "Joint first-party disclosure",
    "url": "https://www.anthropic.com/news/joint-statement-cryptography",
    "publishedAt": "2026-12-05",
    "lens": "Safety, Policy & Society",
    "evidenceStatus": "Joint company disclosure; government advisory corroborates concern",
    "context": "Anthropic and OpenAI reported discovering weaknesses in existing cryptographic systems while testing unreleased AI models. The findings contributed to a government call to accelerate post-quantum encryption adoption. Both companies say the findings do not affect NIST's post-quantum standards and do not pose an immediate threat to the public.",
    "featured": false
  },
  {
    "id": "mit-2026-workspace-robot-memory",
    "title": "A new form of memory helps robots learn complex skills",
    "publisher": "MIT News",
    "sourceType": "University research report",
    "url": "https://news.mit.edu/2026/new-form-memory-helps-robots-learn-complex-skills-1201",
    "publishedAt": "2026-12-01",
    "lens": "Strange & Surprising",
    "evidenceStatus": "University-reported robotics experiments; conference research",
    "context": "Researchers at MIT and Carnegie Mellon developed a technique that teaches robots to retain important details about previous actions and their surroundings. By transferring complex reasoning into smaller models, robots can respond more quickly without repeatedly consulting larger AI systems. The approach was demonstrated in controlled robotic tasks.",
    "featured": false
  },
  {
    "id": "verge-2026-doordash-ai-breach",
    "title": "DoorDash systems were hacked using ‘automated AI tools’",
    "publisher": "The Verge",
    "sourceType": "Independent technology reporting",
    "url": "https://www.theverge.com/tech/1050304/doordash-november-cyberattack-ai-tools-data-breach",
    "publishedAt": "2026-12-04",
    "lens": "AI Gone Wrong",
    "evidenceStatus": "Independent reporting supported by company incident disclosure",
    "context": "DoorDash disclosed that unauthorized actors used automated AI tools during a November cyberattack that exposed user information, including contact details and delivery addresses. The company says passwords and payment card information were not accessed. The incident illustrates how people can use AI to assist cybercrime.",
    "featured": false
  }
]);

/** A purely offline policy check. The published page never fetches external feeds. */
const HOSTS = Object.freeze({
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
