/* ============ EDIT THIS FILE TO CHANGE SITE TEXT ============
   Your videos live in src/videos.js. Edit the text below, then run:  node build.mjs
   and commit + push (the generated site is in public/).
   Written guides: add a block to POSTS. "video" is the YouTube video ID from
   src/videos.js, and that video's page will link to the guide.
   Guide body supports: ## headings, - bullet lists, ``` code blocks, `inline code`,
   **bold**, and [links](https://example.com). Date format: "December 18, 2026". */
const SITE = {
  name: "Tech With TJ",
  url: "https://tech-with-tj.techwithtj.workers.dev",   // CHANGE to your custom domain (no trailing slash) when you get one; used for sitemap + share links
  tagline: "PC builds, homelab gear, desk setups, and honest reviews of the tools I actually use.",
  channelUrl: "https://www.youtube.com/@tech_with_tj",
  email: "techwithtj1@gmail.com"
};

/* ---- SPONSORSHIP PAGE: everything on the Sponsorship page lives here ---- */
const SPONSOR = {
  pitch: "Reach people who build, secure, and buy the tech. My audience watches to learn, then acts on what they see.",
  responseTime: "Replies within 24h",
  stats: { subscribers: "409", avgViews: "7.9K", engagement: "51%" },   // real: YouTube Studio via vidIQ, 28 days to Dec 19, 2026
  integrations: [],   // add past sponsors here: { brand, title, format, result, label }. Empty = shows a "first sponsor" card.
  audience: {   // real: YouTube Studio via vidIQ, 28 days to Dec 19, 2026 (share of viewers / of country-attributed views)
    "Age":           [ ["25–34",55.6], ["35–44",35.5], ["45–54",8.9] ],
    "Top countries": [ ["United States",86], ["United Kingdom",5], ["Germany",3], ["Canada",2], ["Other",4] ]
  },
  formats: [   // add rate: "From $X" to any format to show a price
    { name: "Dedicated Deep-Dive Video", length: "8–15 min", rate: "",
      points: ["Full video built around your product", "Hands-on walkthrough with honest takeaways", "Pinned link + description CTA"] },
    { name: "60–90s Mid-Roll Integration", length: "60–90 sec", rate: "",
      points: ["Native read inside a relevant video", "Demo footage of your product", "Pinned link + description CTA"] },
    { name: "YouTube Short + Cross-Post", length: "up to 60 sec", rate: "",
      points: ["Vertical Short on the channel", "Cross-posted to other platforms", "Fast turnaround"] }
  ]
};

/* Optional written guides. Your videos come from videos.js; add a post here only when
   you want a written walkthrough. Set "video" to a video ID from videos.js and that
   video's page links to the guide. Example block (copy, uncomment, edit):
  {
    slug: "my-guide", title: "My guide", date: "December 18, 2026", video: "VIDEO_ID",
    tags: ["Homelab"], summary: "One-line summary.",
    body: `## Heading\nText, - bullets, \`code\`, **bold**, [links](https://example.com)`
  },
*/
const POSTS = [];
/* ============ END EDIT SECTION ============ */