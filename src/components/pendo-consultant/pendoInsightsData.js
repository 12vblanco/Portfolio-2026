// pendoInsightsData.js
// Add new articles here; they render automatically as cards in the PendoInsights
// section and as full pages at /insights/<slug>.
// Each entry supports: slug, tag, title, name, date, read, subtitle, pills,
// meta (title/description for the article page <head>), datePublished,
// dateModified, sections, quote, titleBreak (H1 breaks the line after the
// first colon).
// Each section supports: heading, paragraphs, and optionally
//   figure: key into ARTICLE_FIGURES (see ArticleFigures.jsx)
//   list:   [{ term, text }] definition-style bullets
//   steps:  [{ label, text }] numbered process rows
//   table:  { head: [], rows: [[]] }
//   code:   { title, content } dark code block
//   pull:   short sentence rendered as a large editorial pull quote
//   recommendation: personal note rendered as a "My recommendation" callout,
//           signed off, for sections where the reader has a choice to make
// Set dashboard: true on any entry to render the PendoAnalyticsDashboard at the
// end of its article page.
//
// ORDER: display order comes from `datePublished` (newest first), not from the
// position of an entry in this array, so new articles can be added anywhere.
//
// PUBLISHING: every article has a `published` flag. Drafts (published: false)
// are excluded from the insights cards, the homepage strip, the prerendered
// routes, the sitemap and the slug lookup. To launch a draft: set
// published: true, update date/datePublished/dateModified, then build+deploy.

export const insightsHeader = {
  label: "Pendo Insights",
  title: "From the field",
  subtitle:
    "Real-world notes on Pendo installation, auditing, and getting the most out of product analytics.",
};

export const insightsData = [
  {
    published: true,
    slug: "pendo-installation-audit",
    tag: "Pendo Audit",
    title: "Pendo installation audit: what it covers and what you get",
    name: "Victor Blanco - Pendo consultant",
    date: "April 2026",
    datePublished: "2026-04-01",
    dateModified: "2026-06-12",
    read: "6 min read",
    pills: [
      "Pendo audit",
      "Pendo installation",
      "Event Tracking",
      "SaaS onboarding",
      "Product analytics",
      "Page Tracking",
    ],
    subtitle:
      "Most SaaS teams install Pendo once and consider it done. A structured audit finds if there is something broken, before you build anything on top of it and the data does not add up.",
    meta: {
      title: "Pendo Installation Audit: What It Covers | Victor Blanco",
      description:
        "What a Pendo installation audit covers: snippet health, feature tagging, segmentation and guides, plus the prioritised remediation report you get.",
    },
    quote: {
      text: "Victor did a full audit of our initial Pendo installation and got us up to speed. We are now working on creating guides and a reporting dashboard, and are excited to see the analytics behind the improvements.",
      attribution: "Renee C, The PUSH Agency",
    },
    sections: [
      {
        heading: null,
        paragraphs: [
          "Often, after installation, the assumption is that the data is flowing correctly but sometimes isn't. A Pendo installation audit is the process of finding out exactly what is and isn't working, before you build dashboards, onboarding flows, or business decisions on top of a foundation you've never verified.",
          "The cost of skipping this step is rarely visible straight away. Broken tracking doesn't throw errors. It quietly produces numbers that look plausible and are wrong. Teams then spend months debating product decisions backed by inflated adoption figures or sessions that were never recorded. The audit covers four areas.",
        ],
        figure: "auditAreas",
      },
      {
        heading: "Technical installation health",
        paragraphs: [
          "The snippet needs to be present on every route, firing consistently, and identifying visitors correctly. In React apps, the snippet can end up conditionally rendered meaning entire user segments never load the agent, silently dropping sessions with no alert.",
          "Identity is the other half. Anonymous visitors who should be identified, visitor IDs that change between sessions, and accounts that never get mapped all fragment your data: the same human shows up as three different visitors, and account-level reporting becomes guesswork. The audit verifies the identify calls against how your authentication actually behaves, including edge cases like SSO redirects and embedded views.",
        ],
      },
      {
        heading: "Feature tagging quality",
        paragraphs: [
          "Selectors built on positional references like nth-child, or broad attribute selectors, silently break after frontend updates. The audit reviews every tag for selector stability, data integrity, and naming consistency and flags features recording zero data for investigation.",
          "Naming matters more than teams expect. When tags are named after CSS classes or sprint tickets instead of what users actually do, every report needs a translator. Part of the audit output is a naming convention your whole team can read without asking the person who created the tags.",
        ],
      },
      {
        heading: "Segmentation and metadata",
        paragraphs: [
          "The most critical gap in almost every DIY setup: internal users are not excluded from analytics, inflating every engagement metric the product team reports on. Without clean segments, you can't target guides, filter reports by account type, or build a meaningful onboarding flow.",
          "Segments are only as good as the metadata behind them. The audit checks which visitor and account fields are actually being sent (plan tier, role, signup date, account owner) and which reports and guides depend on fields that are empty or stale. This area is where I find the most issues, by a distance.",
        ],
        figure: "auditIssueBars",
        pull: "Internal users are not excluded from analytics, inflating every engagement metric the product team reports on.",
      },
      {
        heading: "Guide configuration",
        paragraphs: [
          "Common issues include walkthroughs split across separate guides instead of configured as steps, throttling left off so users see the same guide repeatedly, and CTAs limited to dismiss which produces no measurable engagement signal. A guide that annoys users is worse than no guide, and without engagement CTAs you can't even tell which ones are annoying.",
        ],
      },
      {
        heading: "How the audit runs",
        paragraphs: [
          "The whole process takes about a week and needs very little of your team's time: read-only admin access and one call at the end.",
        ],
        steps: [
          {
            label: "Day 1",
            text: "Access and context: read-only Pendo admin, a quick walkthrough of your product, and your top three questions about the data.",
          },
          {
            label: "Days 2–4",
            text: "Full review of the four areas: snippet and identity, every feature and page tag, segments and metadata, and all live guides.",
          },
          {
            label: "Day 5",
            text: "Written report delivered, then a walkthrough call to go through the findings and agree what gets fixed first.",
          },
        ],
      },
      {
        heading: "What you get",
        paragraphs: [
          "The output is a structured report covering every finding, its impact on data reliability, and the exact steps to fix it ordered by priority. Most teams go from uncertainty about their Pendo data to a clear, sequenced remediation plan in under a week. A few examples of what findings look like in practice:",
        ],
        table: {
          tagLast: true,
          head: ["Sample finding", "Why it matters", "Priority"],
          rows: [
            [
              "Internal users included in all dashboards",
              "Every engagement metric inflated; decisions made on noise",
              "P0",
            ],
            [
              "Snippet not loading on two product areas",
              "Sessions silently dropped for entire user journeys",
              "P0",
            ],
            [
              "12 features tagged with positional selectors",
              "Tags will break on the next UI change, creating data gaps",
              "P1",
            ],
            [
              "Onboarding split across six separate guides",
              "No funnel view, so it's impossible to see where users drop off",
              "P2",
            ],
          ],
        },
      },
    ],
  },

  {
    published: true,
    slug: "pendo-click-data-aggregation-api",
    tag: "Pendo Analytics",
    title:
      "What your Pendo click data tells you and how to use the Aggregation API",
    name: "Victor Blanco - Pendo consultant",
    date: "June 2026",
    datePublished: "2026-05-01",
    dateModified: "2026-06-12",
    read: "6 min read",
    pills: [
      "Pendo analytics",
      "Click events",
      "Feature adoption",
      "Product analytics",
      "Reporting dashboard",
      "Pendo API",
    ],
    subtitle:
      "Click events are Pendo's most granular data but raw counts without context are just noise. As well as building dashboards in Pendo and downloading CSV files with all sorts of events and click data, you can also use the integration API key to produce your own customised dashboard with live data.",
    meta: {
      title: "Pendo Click Data & the Aggregation API | Victor Blanco",
      description:
        "How to read Pendo click events and use the Aggregation API to build live dashboards: feature adoption, visitor trends and event logs beyond CSV exports.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "Click events are Pendo's most granular data, and the easiest to misread. Every tagged feature produces a stream of events with a visitor, an account, and a timestamp attached, but a raw count on its own tells you very little. The value comes from how you slice it.",
        ],
      },
      {
        heading: "What click data actually tells you",
        paragraphs: [
          "Sliced by feature, click data shows you which parts of the product carry real usage and which are ignored. Sliced by visitor and account, it separates one power user hammering a button from genuine adoption across a customer. Sliced over time, it shows whether a release, a guide, or an onboarding change actually moved behaviour, not just whether totals went up.",
        ],
        figure: "clicksVsVisitors",
      },
      {
        heading: "Why raw counts mislead",
        paragraphs: [
          "Three things distort raw click counts in almost every Pendo account. Internal users, your own team testing and demoing, can be a third of all events if they aren't segmented out. Power users concentrate volume: a handful of visitors often produce most of a feature's clicks, so a rising total can mean deeper usage by the same few people, not wider adoption. And repeat interactions inflate everything: a user who clicks an export button thirty times in one session is one unit of adoption, not thirty.",
          "The fix is to stop reporting totals and start reporting ratios: unique visitors per feature, the share of accounts that used a feature at least once, and how usage persists week over week. Those are exactly the kinds of questions the Aggregation API answers well.",
        ],
        pull: "A user who clicks an export button thirty times in one session is one unit of adoption, not thirty.",
      },
      {
        heading: "Beyond dashboards and CSV exports",
        paragraphs: [
          "Pendo's built-in dashboards and CSV exports cover the common questions, but they are snapshots: someone has to run the export, and the answer is stale the moment it lands in a spreadsheet. For recurring reporting, like a weekly adoption review, a client-facing usage report, or a wallboard, you want the data to come to you.",
        ],
      },
      {
        heading: "How the Aggregation API works",
        paragraphs: [
          "The Aggregation API gives you query access to the same event data that powers Pendo's own UI. You authenticate with an integration key and send a pipeline: a sequence of stages, similar to a database query, where each stage shapes the output of the previous one: select a source, filter it, group it, sort it.",
        ],
        figure: "apiFlow",
        code: {
          title: "POST /api/v1/aggregation: clicks by feature, last 30 days",
          content: `POST https://app.eu.pendo.io/api/v1/aggregation
x-pendo-integration-key: <your-integration-key>

{ "response": { "mimeType": "application/json" },
  "request": {
    "name": "clicks-by-feature-last-30-days",
    "pipeline": [
      { "source": {
          "featureEvents": null,
          "timeSeries": {
            "period": "dayRange",
            "first": "date_add(now(), -30, \\"days\\")",
            "count": 30 }}},
      { "group": {
          "group": ["featureId"],
          "fields": { "clicks": { "sum": "numEvents" } }}},
      { "sort": ["-clicks"] }]}}`,
        },
        paragraphsAfter: [
          "Reading it top to bottom: the source stage pulls feature click events day by day for the last 30 days, the group stage sums clicks per feature, and the sort stage ranks them. Swap the group key to visitorId or accountId and the same query answers a completely different question. From there the response is plain JSON. Feed it to any charting library and the report updates itself.",
        ],
      },
      {
        heading: "What the query doesn't show",
        paragraphs: [
          "The pipeline above is the easy part. Getting it into production is the rest: the integration key has read access to your entire subscription, so it has to be stored and rotated like any other secret and never shipped to the browser. Large accounts page their responses, so a naive query silently truncates. And a feature ID on its own means nothing until you join it to the visitor and account metadata that says who these people actually are.",
          "Then it has to keep running: a scheduled refresh, somewhere to host it, a chart layer, and an alert for when a pipeline quietly starts returning zero because a tag broke upstream. None of it is especially hard, but it is the difference between a query you ran once and a report a team can trust every week. That part is what I build.",
        ],
      },
      {
        heading: "Metrics worth building",
        paragraphs: [
          "Once the pipeline is in place, these are the reports I build most often for clients. None of them are available as a single number in the standard dashboards:",
        ],
        list: [
          {
            term: "Adoption rate",
            text: "share of active accounts that used a feature at least once in the period. It's the honest version of 'is anyone using this?'",
          },
          {
            term: "Stickiness",
            text: "daily active users over monthly active users, per feature. It separates habits from one-off visits.",
          },
          {
            term: "Time to first use",
            text: "days from signup to first click on a key feature. This is the metric that tells you whether onboarding actually works.",
          },
          {
            term: "Feature share",
            text: "each feature's percentage of total engagement. It shows where your product's gravity really is.",
          },
        ],
      },
      {
        heading: "A working example",
        paragraphs: [
          "The dashboard below is a working example of what this kind of reporting looks like when built directly on the Pendo Aggregation API. It pulls click events by feature, visitor, and account with a daily trend line, feature share breakdown, and a full event log. If you want this built for your product, connected to your live Pendo data, that's a service I offer.",
        ],
      },
    ],
    // Setting dashboard: true renders PendoAnalyticsDashboard at the end of the article page.
    dashboard: true,
  },

  // ──────────────────────────────────────────────────────────────────────────
  // DRAFTS: set published: true (and update the dates) to launch one.
  // ──────────────────────────────────────────────────────────────────────────

  {
    published: true,
    slug: "pendo-mcp-server",
    tag: "Pendo AI",
    title:
      "Pendo MCP: what it reaches, how to connect it, and what it won't fix",
    name: "Victor Blanco - Pendo consultant",
    date: "August 2026",
    datePublished: "2026-08-03",
    dateModified: "2026-08-09",
    read: "9 min read",
    pills: [
      "Pendo MCP",
      "Model Context Protocol",
      "Pendo AI",
      "AI agents",
      "Product analytics",
      "Pendo automation",
      "Claude",
      "ChatGPT",
    ],
    subtitle:
      "Pendo's MCP server puts product data in front of people who never had a Pendo login. It is genuinely useful, but it inherits every weakness in your tagging. Here an introduction to what it reaches, how to connect it to Claude, ChatGPT and other clients, and how I would roll it out.",
    meta: {
      title: "Pendo MCP: Connect It to Claude & ChatGPT | Victor Blanco",
      description:
        "How to connect the Pendo MCP server to Claude, ChatGPT and Cursor: what data it reaches, read-only versus write tools, service accounts and the limits.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "For most of Pendo's life, the answer to “how are they actually using it?” had to come from a few people with a Pendo account. The support agent handling a complaint, the account manager preparing for a renewal, the founder who wants one number before a board meeting had to find someone with access, and wait. Pendo's pitch for its MCP server is that this stops being true, and that any AI tool can become a product expert.",
          "The server is now a remotely hosted gateway between your subscription and any AI client that speaks the Model Context Protocol (MPC). You ask a question in Claude, ChatGPT or Cursor, and the answer comes from your Pendo data, in the tool where you already work, with no dashboard and no export. Pendo has improved reach.",
        ],
        figure: "mcpFlow",
      },
      {
        heading: "What the Pendo MCP server can reach",
        paragraphs: [
          "The catalogue is broader than most people expect. Page and feature usage is the obvious part, but guides, sentiment surveys, session replays, raw customer feedback and Orchestrate journeys are all reachable too. What matters more is that every area carries a ceiling, and the ceilings decide which workflows are viable.",
        ],
        table: {
          tagLast: true,
          head: ["Product area", "What an AI client can reach", "Key limit"],
          rows: [
            [
              "Pages & Features",
              "Ranked usage, time series, funnels and retention curves",
              "367 days",
            ],
            [
              "Visitors & accounts",
              "Metadata fields, segment membership, single-visitor timelines",
              "31-day timeline",
            ],
            [
              "Guides & polls",
              "Views, completions, effectiveness rates and poll responses",
              "Guides Pro",
            ],
            [
              "Listen",
              "Raw feedback, ideas and AI-clustered themes",
              "30 per call",
            ],
            [
              "Session Replay",
              "Replay links, frustration events, console and network logs",
              "50 per query",
            ],
            [
              "Orchestrate",
              "Journey configuration, step graphs and email performance",
              "367 days",
            ],
          ],
        },
      },
      {
        heading: "How to connect Pendo to Claude, ChatGPT and other AI clients",
        paragraphs: [
          "Nothing works until a subscription admin turns it on, under Settings, Subscription settings, AI access. Read-only tools and write tools are separate toggles there, and read-only has to be on first.",
          "After that, connecting is a per-user job, and the experience is not the same across tools. That difference matters more than Pendo lets on, because the client you pick decides whether your non-technical people ever actually use this.",
        ],
        table: {
          head: ["AI client", "How you connect", "Where it fits"],
          rows: [
            [
              "Claude.ai & Desktop",
              "An admin adds Pendo once under Admin settings, Connectors. After that each user connects in one click and signs in with OAuth.",
              "Non-technical teams. The smoothest path, and the one your renewals and support people will actually use.",
            ],
            [
              "Claude Code",
              "One line in the terminal, then OAuth on first run.",
              "Developers, and anything you plan to automate later.",
            ],
            [
              "ChatGPT",
              "Requires Developer mode, then a custom connector with your regional URL and OAuth.",
              "Teams already standardised on ChatGPT, if they can live with the extra setup.",
            ],
            [
              "Cursor & other MCP clients",
              "A short JSON block pointing at your regional endpoint.",
              "Editors and custom agents that already speak MCP.",
            ],
          ],
        },
        code: {
          title: "Connecting Claude Code to the Pendo MCP server",
          content: `# Claude Code, US region
claude mcp add --transport http pendo \\
  https://app.pendo.io/mcp/v0/shttp

# Use the endpoint that matches your Pendo login region
# US1        https://us1.app.pendo.io/mcp/v0/shttp
# EU         https://app.eu.pendo.io/mcp/v0/shttp
# Japan      https://app.jpn.pendo.io/mcp/v0/shttp
# Australia  https://app.au.pendo.io/mcp/v0/shttp

# Any other MCP client
{ "mcpServers": { "Pendo": { "url": "<your-regional-endpoint>" } } }`,
        },
        paragraphsAfter: [
          "Whichever client you use, you are sent through an OAuth prompt and sign in with your normal Pendo credentials. In Claude, every tool starts on “needs approval”, so it asks before each query until you tell it otherwise. When a connection fails it is almost always the URL: people paste their Pendo login address instead of the full /mcp/v0/shttp path, and the client caches the mistake.",
        ],
        recommendation:
          "Turn on read-only tools, connect one client, and live with it for a while before you widen access. Start with Claude if your goal is to get product data to people who never log in. You will learn more from watching which questions your team actually asks than from any meeting about which ones they might. Waiting costs you nothing here.",
      },
      {
        heading: "Pendo MCP or Leo: when to use each",
        paragraphs: [
          "These get confused, and they answer different questions. Leo is Pendo's built-in AI. You use it inside Pendo, it needs no setup, and it hands you curated insights without leaving the product. The MCP server does the opposite: it brings your Pendo data out to the tool you already work in, and lets you sit it next to your CRM, your tickets or your docs.",
          "The rule of thumb is simple. Reach for Leo when you want a quick, curated answer and you are already in Pendo. Reach for the MCP server when the work is happening somewhere else, or when you want product data combined with another source, or when you are building something that runs on a schedule. They are not rivals. One keeps you in Pendo, the other meets you where you left it.",
        ],
        recommendation:
          "If your team lives in Pendo, Leo is the shorter road. If they live in Claude or ChatGPT and keep pinging someone else to pull a Pendo number, that ping is the gap the MCP closes.",
      },
      {
        heading: "Read-only by default, and why to keep it that way",
        paragraphs: [
          "The write tools are deliberately narrow. They cover creating and updating feedback items and ideas, and linking the two together, so the worst case is a cluttered Listen backlog rather than a damaged analytics record. An admin has to opt into them separately.",
          "Everything else is inherited rather than configured. Every request runs as the person who signed in, so nobody can reach data they could not already open in Pendo, and nothing crosses regions.",
        ],
        pull: "Read-only is the default for a reason, and most businesses should leave it that way.",
        recommendation:
          "Leave the write toggle off unless you have a specific, named workflow that needs it. An agent filing feedback and ideas still needs a person who decided they were worth filing, and that judgement is most of what the record is worth.",
      },
      {
        heading: "Automation without a person in the loop: service accounts",
        paragraphs: [
          "Interactive OAuth covers a person asking questions. For anything that runs on its own, a scheduled digest, a churn-risk check, a support bot with live product context, Pendo provides service accounts: a client credentials grant exchanged for a bearer token that lasts sixty minutes and carries no refresh token. You get twenty-five per subscription, and they need the API package.",
          "One warning in Pendo's documentation is worth repeating, because it is easy to get wrong in a hurry. The credential grants access to everything that account can see, so it must never sit behind anything your end users can type into.",
        ],
        recommendation:
          "Use interactive OAuth while you are still learning what this is good for. Treat a service account as something you graduate to, with a named owner, a rotation schedule and a written note of what it may touch. It looks like the quick way to start. It isn't.",
      },
      {
        heading: "The limits nobody mentions",
        paragraphs: [
          "The ceilings are inconsistent, and hitting one rarely produces an error you would notice. You get a shorter answer than you expected, delivered with the same confidence as a complete one.",
        ],
        list: [
          {
            term: "Date windows",
            text: "most usage tools reach back 367 days, but Product Engagement Score stops at 180, agent analytics at 90, and single-visitor timelines and replay searches at 31.",
          },
          {
            term: "Result caps",
            text: "feedback and ideas return thirty items per call, replay searches fifty, developer logs a hundred.",
          },
          {
            term: "No replay content",
            text: "you get links, metadata and the console and network logs, never the recording itself.",
          },
          {
            term: "Pendo's own boundary",
            text: "the documentation recommends the Pendo UI for historical trends and in-depth guide reporting. That is Pendo drawing the line, not me.",
          },
        ],
        recommendation:
          "Use MCP for the fast questions and the Pendo UI for anything historical or board-facing. Before you trust it on a question you cannot answer yourself, ask it five you can. If it gets those wrong, the problem is your data, not the tool.",
      },
      {
        heading: "What the MCP won't fix",
        paragraphs: [
          "None of this checks whether the data underneath is worth querying. An LLM will not tell you your feature tags are broken. It answers the question you asked, fluently, using whatever is there, and it sounds exactly as certain when the numbers are wrong.",
          "So the problems I usually find in an installation audit get amplified rather than exposed. Internal users nobody excluded now inflate the adoption figure a sales rep quotes on a call. A feature tagged with a positional selector that broke three releases ago now reads as a feature nobody wants. Before, a bad number reached one analyst who might have questioned it. Now it reaches everyone at once, in prose that sounds like an answer.",
        ],
        pull: "An LLM will not tell you your feature tags are broken.",
      },
      {
        heading: "Where to start",
        paragraphs: [
          "If you want a sequence: verify the installation first, then enable read-only tools, connect one client, and give the fastest questions to the people who already know your data. Used that way it makes your Pendo team considerably quicker, which is a better outcome than handing the whole company a confident answer nobody checks. If you would rather have the verification done properly first, or the whole thing set up and governed, that is what I do.",
        ],
      },
    ],
  },
  {
    published: true,
    slug: "pendo-aggregation-api-examples",
    tag: "Pendo API",
    title: "Five practical Pendo Aggregation API examples",
    name: "Victor Blanco - Pendo consultant",
    date: "June 2026",
    datePublished: "2026-06-19",
    dateModified: "2026-06-19",
    read: "7 min read",
    pills: [
      "Pendo API",
      "Aggregation API",
      "Product analytics",
      "Custom dashboards",
      "Feature adoption",
      "Pendo reporting",
    ],
    subtitle:
      "The Aggregation API answers questions Pendo's dashboards can't. These five pipelines cover the reports I get asked to build most often, from daily feature usage to guide funnels.",
    meta: {
      title: "Pendo Aggregation API: 5 Practical Examples | Victor Blanco",
      description:
        "Five copy-paste Pendo Aggregation API pipelines: daily active visitors per feature, monthly feature adoption by account, guide completion funnels, and more.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "This is the follow-up to my article on Pendo click data, which covers how the Aggregation API works and when to reach for it. Here I want to be purely practical: five pipelines you can adapt, each answering a question I get asked by real product teams. All of them POST to the same endpoint with your integration key.",
        ],
        figure: "apiFlow",
      },
      {
        heading: "Daily active visitors per feature",
        paragraphs: [
          "The basic shape of feature analytics: who used what, day by day. Group feature events by both feature and day, counting unique visitors rather than raw clicks.",
        ],
        code: {
          title: "Pipeline: daily unique visitors by feature, last 30 days",
          content: `{ "response": { "mimeType": "application/json" },
  "request": {
    "pipeline": [
      { "source": {
          "featureEvents": null,
          "timeSeries": {
            "period": "dayRange",
            "first": "date_add(now(), -30, \\"days\\")",
            "count": 30}}},
      { "group": { "group": ["featureId", "day"],
          "fields": { "visitors": { "count": "visitorId" } }}},
      { "sort": ["day", "-visitors"] }]}}`,
        },
      },
      {
        heading: "Accounts that adopted a feature this month",
        paragraphs: [
          "Adoption questions are account questions in B2B. Swap the grouping key to accountId and filter to one feature, and the result is the list of customers actually using what you shipped.",
        ],
        code: {
          title: "Pipeline: accounts using one feature, current month",
          content: `{ "response": { "mimeType": "application/json" },
  "request": {
    "pipeline": [
      { "source": {
          "featureEvents": { "featureId": "<your-feature-id>" },
          "timeSeries": {
            "period": "dayRange",
            "first": "startOfPeriod(now(), \\"month\\")",
            "count": 31}}},
      { "group": {
          "group": ["accountId"],
          "fields": {
            "events": { "sum": "numEvents" },
            "visitors": { "count": "visitorId" }}}},
      { "sort": ["-events"] }]}}`,
        },
      },
      {
        heading: "Guide completion funnel",
        paragraphs: [
          "Guide analytics in the UI show totals; the API lets you build a proper step funnel. Source guide events for one guide, group by step and event type, and the drop-off between steps falls out of the numbers.",
        ],
        code: {
          title: "Pipeline: guide events by step, last 90 days",
          content: `{ "response": { "mimeType": "application/json" },
  "request": {
    "pipeline": [
      { "source": {
          "guideEvents": { "guideId": "<your-guide-id>" },
          "timeSeries": {
            "period": "dayRange",
            "first": "date_add(now(), -90, \\"days\\")",
            "count": 90}}},
      { "group": {
          "group": ["guideStepId", "type"],
          "fields": { "visitors": { "count": "visitorId" } }}}]}}`,
        },
        pull: "Dashboards answer the questions Pendo thought of. The Aggregation API answers yours.",
      },
      {
        heading: "Two more worth knowing",
        paragraphs: [
          "Stickiness per feature: run the daily-visitors pipeline twice, once over a day and once over thirty, and divide. DAU over MAU per feature separates habit-forming features from occasional ones, and it is not a number any standard dashboard gives you.",
          "Page time by account: swap the source to pageEvents and sum numMinutes grouped by accountId. Where accounts actually spend time is often embarrassingly different from where the roadmap assumes they do.",
        ],
      },
      {
        heading: "What these pipelines leave out",
        paragraphs: [
          "Every example here is the query, not the system around it. In a real deployment the integration key has to be secured and rotated (it can read your whole subscription), responses from large accounts have to be paginated, and raw IDs have to be joined to the visitor and account metadata that makes them readable. Then the whole thing needs scheduling, hosting, a chart layer, and an alert for when a pipeline starts returning zero because a tag broke upstream.",
          "That gap, between a query that runs once and a report a team checks every Monday, is most of the actual work.",
        ],
        pull: "The query is the easy part. The system around it is the job.",
      },
      {
        heading: "Putting it together",
        paragraphs: [
          "Each of these returns plain JSON, which means each can feed a chart, a scheduled report, or a wallboard without anyone exporting a CSV again. The live dashboard on my click data article is built from exactly these building blocks. If you want pipelines like these wired to your own Pendo subscription, that is a service I offer.",
        ],
      },
    ],
  },
  {
    published: false,
    slug: "exclude-internal-users-pendo",
    tag: "Pendo Setup",
    title: "How to exclude internal users from Pendo analytics",
    name: "Victor Blanco - Pendo consultant",
    date: "2026", // set on publish
    datePublished: "2026-07-01", // set on publish
    dateModified: "2026-07-01", // set on publish
    read: "5 min read",
    pills: [
      "Pendo segments",
      "Internal users",
      "Data quality",
      "Product analytics",
      "Pendo setup",
    ],
    subtitle:
      "Your own team is probably the most active user of your product. Until they are excluded from Pendo, every adoption metric, funnel and NPS score you report carries their fingerprints.",
    meta: {
      title: "Exclude Internal Users from Pendo Analytics | Victor Blanco",
      description:
        "Three reliable ways to keep your own team out of Pendo data: exclude lists, email domain segments and metadata flags, plus keeping the segment clean.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "Support reproducing bugs, sales running demos, QA clicking through every flow before a release: internal sessions look exactly like engaged customers to Pendo, except they behave like power users. In smaller products they can account for a third of all events. Nothing else you do in Pendo matters much until this traffic is out of your reports.",
        ],
      },
      {
        heading: "Three ways to identify internal traffic",
        paragraphs: [
          "There is no single switch for this; you combine signals depending on how your authentication works. These are the three approaches I use, often together:",
        ],
        table: {
          head: ["Method", "How it works", "Best for"],
          rows: [
            [
              "Email domain segment",
              "Pass the user's email as visitor metadata, then segment out anyone matching your company domain",
              "Teams whose staff log in with company email",
            ],
            [
              "Metadata flag",
              "Send an isInternal field from your auth system as visitor or account metadata",
              "Products with role data in the backend",
            ],
            [
              "Exclude list",
              "Add specific visitor or account IDs to Pendo's exclude list in subscription settings",
              "Demo accounts, test tenants, contractors",
            ],
          ],
        },
        pull: "If your own team is in the data, every adoption number you report is optimistic by default.",
      },
      {
        heading: "Build the segment once, apply it everywhere",
        paragraphs: [
          "The mistake is treating exclusion as a per-report filter someone has to remember. Make it structural instead:",
        ],
        steps: [
          {
            label: "Step 1",
            text: "Create a saved segment such as 'Customers only' that combines your exclusion rules in one place.",
          },
          {
            label: "Step 2",
            text: "Set it as the default filter on every dashboard the product team looks at, not just the ones you built.",
          },
          {
            label: "Step 3",
            text: "Check guide targeting. Internal users seeing onboarding guides skews completion rates and wastes guide views.",
          },
          {
            label: "Step 4",
            text: "Verify in Data Explorer: compare event counts with and without the segment. The gap is how wrong your numbers have been.",
          },
        ],
      },
      {
        heading: "Keeping it clean over time",
        paragraphs: [
          "Exclusion rules rot quietly. New hires join with personal emails during trials, contractors use client-side accounts, and demo tenants multiply before conferences. A quarterly review of the segment definition takes ten minutes: scan the most active visitors in your data, and question any account whose usage pattern looks like someone testing rather than working.",
          "This is also one of the first things I check in a Pendo audit, because it is the highest-impact fix with the least effort. If you are not sure how much internal traffic is in your data right now, that is usually a sign it has never been measured.",
        ],
      },
    ],
  },

  {
    published: true,
    slug: "pendo-guide-throttling",
    tag: "Pendo Guides",
    title: "Pendo guide throttling: Stop spamming your users",
    titleBreak: true, // article H1 breaks the line after the colon
    name: "Victor Blanco - Pendo consultant",
    date: "December 2026",
    datePublished: "2026-12-20",
    dateModified: "2026-12-20",
    read: "6 min read",
    pills: [
      "Pendo guides",
      "Guide throttling",
      "Guide ordering",
      "User onboarding",
      "In-app messaging",
      "Guide fatigue",
    ],
    subtitle:
      "Guides are the part of Pendo your users actually see, so they're also the easiest part to overdo. Throttling controls how often automatic guides appear, and it's worth setting up properly before your next big launch.",
    meta: {
      title: "Pendo Guide Throttling and Ordering Best Practices | Victor Blanco",
      description:
        "How Pendo guide throttling and ordering work, which guide settings bypass them, the intervals I recommend to clients, and how to measure guide fatigue.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "When a team first gets Pendo guides, they tend to use them a lot. Product adds a walkthrough, marketing adds an announcement, customer success adds a survey. A few months later, users are closing every guide as soon as it appears, including the useful ones.",
          "Throttling is the setting that prevents this. Below is how it works according to Pendo's current documentation, the guide settings that can override it, and the intervals I usually start clients on.",
        ],
      },
      {
        heading: "How throttling works",
        paragraphs: [
          "Throttling sets a minimum amount of time between automatic guides for each visitor. You enter a number and choose minutes, hours or days, and Pendo shows one guide per interval. With \"1 guide every 1 day\", a visitor who has just seen an automatic guide won't see another one until the next day.",
          "The timer starts when the visitor dismisses or completes the previous guide, not when that guide first appears. Only public guides count. If you move the last guide a visitor saw back to Draft or Staged, or delete it, the timer no longer applies and the next guide can show straight away.",
          "It also covers less than people expect. Throttling only applies to overlay guides that activate Automatically. Embedded guides aren't included, and neither are guides that visitors open themselves, such as badge guides, target element guides and guides launched from the Resource Center. It's set per application, so on a multi-app subscription each app has its own order and interval. You'll also need Web SDK 2.8.0 or later, or Mobile SDK 2 or later, so check this on older installs.",
        ],
      },
      {
        heading: "Turning it on",
        paragraphs: [
          "It only takes a minute. You'll need Guide Publisher or admin permissions, and changes apply immediately.",
        ],
        steps: [
          {
            label: "Open Ordering",
            text: "Go to Guides > Guides and open the Ordering tab. On a multi-app subscription, select the application first. You can't throttle across apps.",
          },
          {
            label: "Set the interval",
            text: "Select Off next to Guide Throttling, turn on the toggle, enter a number, choose Minute, Hour or Day, then Save.",
          },
          {
            label: "Share it",
            text: "The header will show your setting, for example 1 guide every 1 day. Make sure every team that publishes guides knows what it is.",
          },
        ],
      },
      {
        heading: "Guide order matters too",
        paragraphs: [
          "The Ordering tab also lists your automatic guides in the order they'll display. Throttling controls when the next guide can appear, and the order controls which guide that is. New automatic guides are added to the bottom of the list, and in most subscriptions I audit nobody has reordered them, so the order is simply the order the guides were created in.",
          "Pendo doesn't follow the list strictly. It checks where the visitor is first: if the next guide is anchored to a page the visitor isn't on, or to an element that isn't on screen, the next eligible guide shows instead. So a sitewide guide lower down the list often appears first, because it's eligible everywhere. Anchoring guides to the page they relate to keeps them in context and in their place in the order.",
        ],
        recommendation:
          "Order guides by priority rather than by which team created them. I put urgent or blocking messages first, then onboarding, then announcements, and research and surveys last. Guide categories (Onboarding, Education, Announcements and so on) help keep this organised as the list grows, and you can filter the Ordering tab by category.",
      },
      {
        heading: "Choosing an interval",
        paragraphs: [
          "The right interval depends on how often people use your application. If they use it every day, you can show fewer guides per session, because they'll be back tomorrow. If they use it once a month, a long interval means most of your guides never get shown. Pendo's documentation suggests basing the setting on your usage data for this reason, and it's why throttling is set per app.",
        ],
        recommendation:
          "For products people use daily, I start with one guide a day. For tools used weekly or less, one every 30 minutes, with only the one or two most urgent guides set to ignore throttling. After that, adjust it based on your guide metrics rather than on launch deadlines.",
      },
      {
        heading: "Settings that bypass throttling",
        paragraphs: [
          "In my experience, problems usually come from individual guide settings that override throttling rather than from the interval itself. Mobile has fewer of these: you can't set a single mobile guide to ignore throttling, and guides set to show when the app launches always take priority, one per session.",
        ],
        table: {
          head: ["Setting", "Effect on throttling", "Use it when"],
          rows: [
            [
              "Ignore guide throttling",
              "Shows the guide as soon as the visitor is eligible, ahead of the numbered list. All guides with this setting display one after another in the same session.",
              "The message is urgent, for example an outage, a security notice or a breaking change.",
            ],
            [
              "Repeat guide display",
              "Shows a dismissed guide again every 1 to 10,000 hours or days. It follows throttling unless Ignore guide throttling is also on.",
              "The visitor needs to take an action, and a segment rule removes them from the guide once they have.",
            ],
            [
              "Snooze Guide button",
              "The first display follows the order and the interval. When the snooze period ends, the guide reappears without waiting for throttling.",
              "Visitors need a \"not now\" option and the guide is worth showing again.",
            ],
            [
              "Automatically plus Target Element",
              "Shows automatically once, then only when the visitor uses the element. Repeat guide display is overridden.",
              "You want to introduce something once, then offer help when the visitor needs it.",
            ],
            [
              "Delay guide display",
              "Waits up to 60 seconds after the visitor becomes eligible before showing an automatic web guide.",
              "Guides appear the moment a page loads and get in the way.",
            ],
          ],
        },
        recommendation:
          "Use Ignore guide throttling on one or two guides per app at most, and anchor each one to a specific page. Guides with this setting all display one after another, so a new user logging in for the first time could see all of them at once. If a guide only gets noticed with Repeat guide display turned on, it's usually better to change the message or the timing. Pendo's documentation gives the same advice.",
      },
      {
        heading: "Reduce the number of automatic guides",
        paragraphs: [
          "Throttling works best with a short list. Before changing the interval, I review every public automatic guide in four areas:",
        ],
        list: [
          {
            term: "Activation",
            text: "does it need to appear automatically? Most feature explanations work just as well as a badge next to the feature or an item in the Resource Center, which visitors open when they need it. Neither counts towards throttling.",
          },
          {
            term: "Location",
            text: "is it anchored to a page? A guide on the page it describes makes sense in context. A sitewide guide can appear while the visitor is doing something unrelated.",
          },
          {
            term: "Segment",
            text: "is it only shown to the people who need it? Targeting visitors who haven't used the feature yet cuts down the number of guides each person sees.",
          },
          {
            term: "Relevance",
            text: "is it still needed? Duplicate guides, expired announcements and guides from old launches all take up space in the order. Turn them off.",
          },
        ],
        pull: "Every guide a user dismisses without reading makes the next one easier to dismiss.",
      },
      {
        heading: "Measure engagement, not views",
        paragraphs: [
          "Guide views can be misleading. An automatic guide keeps appearing until the visitor interacts with it, and each page reload counts as another view, so a guide that people ignore can still have a high view count.",
          "Pendo's Guide effectiveness report, on the Effectiveness tab of the Guides page, gives a better picture. It needs Guides Pro. Engagement rate excludes close, dismiss and snooze actions, so it only counts visitors who actually interacted with the guide. Completion rate shows how many visitors reached the final step of a multi-step guide. Goal adoption shows whether visitors went on to use the Feature, Page or Track Event the guide was promoting.",
          "The Performance tab plots each guide against a weighted benchmark. Guides in the bottom-right quadrant, labelled Potential opportunities, have lots of visitors but below-benchmark results. These are the guides people see most and act on least, so they're the first place to look for fatigue, and small improvements to them make the biggest difference.",
        ],
        recommendation:
          "Set a goal on every automatic guide before publishing it, and check the Performance tab about a month after changing the interval. If engagement on your main guides goes up while total views go down, throttling is doing its job. I also review the guide list in every Pendo audit, because like tags, it tends to grow without anyone owning it.",
      },
    ],
  },

  {
    published: false,
    slug: "pendo-react-installation-checklist",
    tag: "Pendo Setup",
    title: "Pendo installation checklist for React apps",
    name: "Victor Blanco - Pendo consultant",
    date: "2026", // set on publish
    datePublished: "2026-08-15", // set on publish
    dateModified: "2026-08-15", // set on publish
    read: "6 min read",
    pills: [
      "Pendo installation",
      "React",
      "SPA tracking",
      "Pendo snippet",
      "Visitor ID",
      "Pendo setup",
    ],
    subtitle:
      "Single-page apps are where most broken Pendo installations I audit come from. This is the checklist I use when installing Pendo in a React product, and what each item protects you from.",
    meta: {
      title: "Pendo Installation Checklist for React Apps | Victor Blanco",
      description:
        "A checklist for installing Pendo in React and SPA products: snippet placement, visitor identification timing, route tracking, environment keys and checks.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "Pendo's install instructions assume a website. React apps are not websites: routes change without page loads, users authenticate mid-session, components mount and unmount constantly, and development runs everything twice in StrictMode. None of this breaks Pendo loudly. It breaks it quietly, which is worse.",
        ],
        pull: "Most broken Pendo installs in React apps come down to one thing: the snippet living inside a component that does not always render.",
      },
      {
        heading: "Where the snippet goes",
        paragraphs: [
          "The agent snippet belongs in index.html, outside the React tree entirely. The moment it lives inside a component, its loading depends on rendering logic: a layout that does not wrap every route, a conditional that skips it for some user type, a lazy-loaded shell that mounts late. Entire user journeys then never load the agent, and no error tells you so.",
          "Initialise once. If you must initialise from React because identity lives there, do it in a module-level call or a top-level effect with a guard, never in a component that can remount.",
        ],
      },
      {
        heading: "Identify users at the right moment",
        paragraphs: [
          "The standard SPA flow is anonymous first, identified after login. Initialise with a stable anonymous ID, then call pendo.identify with your real user ID and account once authentication resolves. Two rules keep the data sane: visitor IDs must survive a refresh (no random IDs generated per session), and the account ID must come from your backend's tenant model, not from whatever happens to be in the URL.",
        ],
      },
      {
        heading: "The verification checklist",
        paragraphs: [
          "Installation is not done when events appear. It is done when every line below holds:",
        ],
        steps: [
          {
            label: "Check 1",
            text: "The agent loads on every route, including auth pages, settings, and anything behind lazy loading. Watch the network tab while clicking through the whole app.",
          },
          {
            label: "Check 2",
            text: "Visitor ID is identical before and after a refresh, and after logout/login by the same user.",
          },
          {
            label: "Check 3",
            text: "Client-side route changes appear as page views in Pendo. If only the first page of each session registers, the agent is not seeing your router.",
          },
          {
            label: "Check 4",
            text: "Staging and production use separate subscription keys. Test traffic in production data is internal-user pollution you chose to have.",
          },
          {
            label: "Check 5",
            text: "Internal users are excluded by segment before anyone builds a dashboard on the data.",
          },
        ],
      },
      {
        heading: "React-specific pitfalls",
        paragraphs: [
          "StrictMode runs effects twice in development, so an unguarded initialise call double-counts everything locally and trains you to distrust dev data. Server-side rendering needs a window guard around any Pendo call. And environment-based keys belong in your build config, not in a runtime conditional that can pick the wrong subscription silently.",
          "Most of this takes an afternoon to get right and an audit to get wrong-then-right. If your install predates this checklist and nobody has verified it since, you can probably guess which of these checks it fails.",
        ],
      },
    ],
  },

  {
    published: true,
    slug: "pendo-mcp-security-review",
    tag: "Pendo AI",
    title: "The MCP security review: How to get ready for the switch",
    name: "Victor Blanco - Pendo consultant",
    date: "September 2026",
    datePublished: "2026-09-07",
    dateModified: "2026-09-07",
    read: "9 min read",
    pills: [
      "Pendo MCP",
      "MCP security review",
      "Model Context Protocol",
      "AI governance",
      "Health score",
      "Product analytics",
      "Data quality",
    ],
    subtitle:
      "Switching on the Pendo MCP server is a relatively simple process that can be done in under an hour, but getting everything ready can take weeks. Let's review the questions about your Pendo data that nobody asks at the beginning of the process, but everybody should.",
    meta: {
      title: "The MCP Security Review: How To Get Ready | Victor Blanco",
      description:
        "What security, legal and IT really test before approving the Pendo MCP server, why to start read-only, and the one question the review never asks.",
    },
    quote: null,
    sections: [
      {
        heading: null,
        paragraphs: [
          "MCP rollouts can find blocks in predictable places, and it is almost never the technology. Enabling the Pendo MCP server means an admin option change and a user sign-in. An IT team can turn it on in an hour. Getting permission from your organization to do so can take a month and it can even go on for longer.",
          "The usual advice is to treat that review as an obstacle: prepare the documentation, pre-empt the questions, compress the wait. That works, and the preparation is below. But it undersells what is actually happening in those meetings. Security wil ask who can see this data, what it is going to be used for, and what happens when it turns out to be wrong. Nobody asked those questions when the analytics were installed. For most companies the MCP review is the first time anyone has been made to.",
        ],
      },
      {
        heading: "First, describe it accurately",
        paragraphs: [
          "There is a way of explaining MCP, something like this: an API is a door between two systems, while an MCP hands over a map of the whole building, the staff list and the contents of everyone's desk. Although memorable this is slightly wrong in a way that can costs you the approval.",
          "An MCP server is a wrapper over the API surface that was already there, with its operations described well enough that a model can pick between them without a developer writing the request. That is the real advance. What it is not is a wider door. It reaches nothing a developer could not already get from the API, permissions are inherited from the account that signed in, and the protocol itself remembers nothing between calls: the conversation history everyone attributes to MCP lives in the AI client, not the connection.",
          "This matters because the inflated description is the one security hears. Present the connector as a map of the building and you have described unbounded access. Present it as described access to an API they already approved, under each user's existing permissions, and you are having a much smaller conversation.",
        ],
        pull: "The right description of an MCP connection will save you a lot of trouble getting this approved by your organization.",
      },
      {
        heading: "The five questions, and what each is testing",
        paragraphs: [
          "The list barely varies between companies. What varies is whether the requester understands that each question is a proxy for a broader worry, and answers the worry rather than the words.",
        ],
        table: {
          head: ["What they ask", "What it is really testing", "A good answer"],
          rows: [
            [
              "Read access or write access?",
              "Whether an agent can change the state of a system, and who would notice if it did.",
              "Read-only, write tools left off, and a named condition that would justify revisiting it.",
            ],
            [
              "What is the use case?",
              "Whether the request is bounded, or whether you are asking for a platform and calling it a workflow.",
              "One workflow, one owner, one group of users to start.",
            ],
            [
              "Who can see what?",
              "Whether connecting this widens access beyond the permissions people already hold.",
              "It does not. Every request runs as the person who signed in, so nobody reaches data they could not already open in Pendo.",
            ],
            [
              "Where does the data go?",
              "Residency obligations, and which third parties end up processing customer records.",
              "The specific regional endpoint you will use, and the vendor's processing terms.",
            ],
            [
              "What is retained, and is any of it trained on?",
              "This is the question underneath all the others, and the one people guess at.",
              "Your AI client's retention and training settings in writing. Do not paraphrase this one from memory.",
            ],
          ],
        },
        recommendation:
          "Answer these for yourself before you route them to anyone. If you cannot say who can see what without opening three admin panels, the review has not found a security problem. It has found an access problem you already had, and it would have surfaced eventually in a worse setting than a meeting.",
      },
      {
        heading: "Read-only is not a concession",
        paragraphs: [
          "Of the five, this is the one that moves the decision, and it is worth wanting for reasons beyond approval speed. Read access means an agent can pull usage, feedback, guide performance and account data into a conversation. Write access means it can create something. Pendo's write tools are deliberately narrow, covering feedback items and ideas rather than anything that alters the analytics record, but the distinction holds for every connector you will add after this one.",
          "The case for starting read-only is not caution for its own sake. It is that you do not yet know what your team will use this for, and neither do they. A quarter of read-only usage tells you which three workflows actually recur, which is the evidence a write request needs. Asking for both at once means arguing for a capability you cannot yet justify, and slowing down the half you can.",
        ],
        recommendation:
          "Request read-only, run it for a quarter, then ask for write access on the one or two workflows that earned it. A second request backed by three months of usage is a conversation. A first request backed by a hypothesis is a negotiation.",
      },
      {
        heading: "The cost nobody models",
        paragraphs: [
          "One question catches teams out and it does not come from security. Connector usage costs money. Every query pulls records into the model's context, and the shape of that cost surprises people: it scales with the size of the questions, not the number of people asking. A handful of analysts pulling year-long usage tables can consume more than an entire department using chat.",
          "You cannot answer this from a pricing page, but a fortnight of measured usage answers it precisely. Run a small pilot with named people, record the consumption, and put a real number in the request. A measured figure caps a cost that otherwise sounds unbounded, and unbounded is what gets requests deferred rather than refused.",
        ],
      },
      {
        heading:
          "Why the first approval does not automatically make the next one easy",
        paragraphs: [
          "You will hear that the first connector is the hard one and the rest follow within days. It is comforting and it is partly survivor bias: it is told by the people who got through. I have seen teams whose vendor contracts predate half the company spend six weeks on a connector for that same vendor, and others blocked on file storage they had used daily for years.",
          "What actually predicts the second approval is not the first one. It is whether the first review produced a policy: a written category for this class of tool, a standing answer on retention, and a named person who owns the decision. Approval by exhaustion produces none of that, and leaves you starting over. If your company sits under a parent group, or runs shared tenancy across business units, expect the siloing question to reappear every time regardless.",
        ],
        pull: "Nothing about the second request is faster if the first one was approved by exhaustion.",
      },
      {
        heading: "Connect in an order you can verify",
        paragraphs: [
          "Once it is live, the temptation is to connect everything at once, because the appeal was always the combination. Product usage sits in Pendo, contracts and renewal dates in the CRM, notes and lifecycle stage in the success platform, and the truth of the relationship in tickets and call transcripts. Every question worth asking spans at least two of them.",
        ],
        figure: "connectedStack",
        paragraphsAfter: [
          "What decides whether this works is not the connections. It is whether the account identifiers line up. If a Pendo account ID cannot be matched to a CRM account ID without a person making a judgement call, an agent will make that call too, silently, and present the result with the same confidence as a clean join. Connecting a second system before that mapping is verified does not double the value. It doubles the surface on which a wrong answer can be assembled.",
        ],
        recommendation:
          "Connect one system and live with it for a few weeks. Pendo is the sensible first choice, not because it is mine, but because it holds the richest data with the fewest people able to query it, so the value shows up fastest. Add the second only when you can demonstrate the identifiers match.",
      },
      {
        heading: "Habits that keep the answers honest",
        paragraphs: [
          "A few small practices separate teams who get value from this from teams who tried it twice and went back to exporting spreadsheets. Most of them are about verification rather than prompting.",
        ],
        list: [
          {
            term: "Make it cite itself",
            text: "require every figure to arrive with the source and the date range it came from. This is the only practical way to notice an answer that was assembled rather than retrieved.",
          },
          {
            term: "Name the connector explicitly",
            text: "asking for “the Pendo data” rather than trusting the model to reach for it does produce better results. Treat the need for it as a signal too: it usually means too many overlapping tools are loaded at once.",
          },
          {
            term: "Show it the output you want",
            text: "a request for a customer review document with no example produces filler that reads like filler. One good example changes the result more than any amount of instruction.",
          },
          {
            term: "Re-test when the model changes",
            text: "a prompt tuned on one model can quietly degrade on the next. Anything you rely on weekly deserves a scheduled check.",
          },
          {
            term: "Promote what works, discard what does not",
            text: "once a prompt reliably produces what you want, make it a repeatable, versioned step rather than something living in one person's notes.",
          },
        ],
      },
      {
        heading: "The health score is the tempting thing to automate first",
        paragraphs: [
          "Connected data makes one project look irresistible, and it is worth being careful about. Most companies keep customer health in a single CRM field. Ask when it was last updated and where the number came from, and it usually falls apart: months ago, and a CSM's impression after a good call. That is not a score, it is a memory with a decimal point.",
          "The obvious fix is a composite that updates itself, weighting product usage, engagement score, survey sentiment, support volume and contract data. It is better, but it inherits a failure mode worth naming. The weights are still set by human judgement, and once they are inside an automated pipeline that judgement is presented as arithmetic. A number nobody can trace stops being challenged, which is exactly the property that made the stale field dangerous in the first place.",
        ],
        recommendation:
          "Automate the score only after the tagging underneath it has been verified, and keep the weights written down somewhere a person can argue with them. A composite built on broken feature tags is worse than an honest guess, because it arrives with a decimal point and nobody argues with a decimal point.",
      },
      {
        heading: "The question the review never asks",
        paragraphs: [
          "Go back through the five questions and notice what is missing. Security asks who can see the number, where it travels and what is retained. Nobody asks whether the number is correct. That is nobody's job in the review, and it is the assumption everything else rests on.",
          "It matters more here than it did before, because the failure is silent. An agent will answer a question about a feature whose tag broke three releases ago with precisely the confidence it brings to one tagged correctly. Internal users nobody excluded now inflate a figure that gets quoted on a renewal call. Before the connector, a bad number reached one analyst who might have questioned it. After, it reaches everyone at once, in prose that reads like an answer.",
          "So the sequence that works is the unfashionable one. Verify the installation, request read-only access, connect one system, and give the fastest questions to the people who know the data well enough to notice when it is wrong. The review will make you answer who can see your data. It is worth using the same occasion to establish whether it is worth seeing, and that is the part I can help with.",
        ],
      },
    ],
  },
];

/* Newest first, by `datePublished`, so the insights index, the homepage strip
   and the ItemList schema all agree without anyone having to paste a new
   article into the right slot in `insightsData` above. Sorted here rather than
   in each consumer because InsightsStrip takes `.slice(0, 3)` and calls the
   result "latest", which is only true if this list is ordered. */
export const publishedInsights = insightsData
  .filter((item) => item.published)
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished));

// Drafts open in `npm run dev` only, so they can be reviewed before publishing.
export const getInsightBySlug = (slug) =>
  (import.meta.env?.DEV ? insightsData : publishedInsights).find(
    (item) => item.slug === slug,
  );
