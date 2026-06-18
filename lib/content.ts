// Single source of truth for site content.
// Every fact here is sourced verbatim from Design.md §6 ("Real Content").
// Do not fabricate URLs, dates, employers, or metrics beyond this file.

export const profile = {
  name: "Isaiah Solomon",
  nick: "Sai",
  monogram: "IS",
  role: "Finance student · two-time founder · stablecoin & fintech (SDR @ Jeeves)",
  location: "Jacksonville, FL",
  email: "saisolomon45@gmail.com",
  phone: "407-999-6117",
  linkedin: "https://www.linkedin.com/in/isaiah-solomon-745b77246",
  github: "https://github.com/saisolomon",
  // Hero
  oneLiner:
    "I'm Isaiah Solomon — a finance student and two-time founder on the Stablecoin Sales Team at Jeeves, focused on stablecoins, cross-border payments, and the AI tools reshaping how business gets done.",
  portraitTag: { name: "Jeeves", label: "Stablecoin Sales" },
};

export const nav = [
  { label: "About", href: "#about", index: "01" },
  { label: "Focus", href: "#focus", index: "02" },
  { label: "Work", href: "#work", index: "03" },
  { label: "Research", href: "#research", index: "04" },
  { label: "Education", href: "#education", index: "05" },
];

export const stats = [
  { value: "2", label: "Companies founded", note: "Midas Touch · Sovereign Luxury" },
  { value: "$6K", label: "Wholesale assignment fees", note: "2 deals closed" },
  { value: "25%", label: "Lead-to-opportunity conversion", note: "Jeeves SDR pipeline" },
  { value: "Dec 2026", label: "B.S. Finance, UNF", note: "Expected graduation" },
];

export const focus = [
  {
    index: "01",
    title: "Fintech & Stablecoins",
    body: "SDR on Jeeves' Stablecoin Sales Team — driving volume to Jeeves Instant Pay, with research on stablecoins, crypto, and the rails moving money across borders.",
    skills: [
      "Stablecoins",
      "Cross-border payments",
      "Crypto research",
      "Jeeves Instant Pay",
    ],
  },
  {
    index: "02",
    title: "Sales & Business Development",
    body: "Pipeline generation end to end — researching leads, running outreach, booking demos, and keeping a clean CRM that converts.",
    skills: [
      "CRM (HubSpot, Amplemarket)",
      "Lead generation",
      "Sales Navigator",
      "Copywriting",
    ],
  },
  {
    index: "03",
    title: "AI & Building",
    body: "An obsessive AI builder — shipping AI agents and vibe coding products with Claude Code and Cursor.",
    skills: ["AI agents", "Claude Code", "Cursor", "Product"],
  },
];

export const experience = [
  {
    role: "Sales Development Representative Intern",
    company: "Jeeves",
    descriptor: "Global fintech platform serving 5,000+ clients across 20+ countries",
    place: "Remote",
    period: "Jan 2026 — Apr 2026",
    metric: "25%",
    metricLabel: "lead-to-opportunity conversion",
    points: [
      "Researched 100+ leads weekly via CRM databases and LinkedIn Sales Navigator, achieving a 25% lead-to-opportunity conversion rate.",
      "Scheduled 5+ product demos for corporate-card and cross-border-payment solutions targeting venture-backed startups and SMBs.",
      "Maintained a CRM of 500+ prospect records at 95% data accuracy; improved email response rates by 20%.",
      "Member of the Stablecoin Sales Team driving volume to Jeeves' new stablecoin product, Jeeves Instant Pay.",
    ],
  },
  {
    role: "Founder",
    company: "Midas Touch Real Estate Group",
    descriptor: null,
    place: "Jacksonville, FL",
    period: "2023 — 2025",
    metric: "$6K",
    metricLabel: "in wholesale assignment fees",
    points: [
      "Founded a real-estate wholesaling business; made 500+ cold calls and executed 2 wholesales for $6,000 in assignment fees.",
      "Built and managed a CRM of 1,000+ contacts with automated follow-up, improving lead engagement by 30%.",
      "Supervised a Virtual Assistant for lead qualification and analyzed Jacksonville market trends.",
    ],
  },
  {
    role: "Real Estate Intern",
    company: "Prime Realty Commercial Real Estate",
    descriptor: null,
    place: "Jacksonville, FL",
    period: "2024",
    metric: "10+",
    metricLabel: "commercial properties analyzed",
    points: [
      "Conducted financial analysis on 10+ commercial properties (cap rates, valuations) to identify investment opportunities.",
      "Developed market reports on demographic trends, vacancy rates, and rental projections for Jacksonville submarkets.",
    ],
  },
  {
    role: "Founder",
    company: "Sovereign Luxury International",
    descriptor: null,
    place: "Jacksonville, FL",
    period: "2022 — 2023",
    metric: "$7.5K",
    metricLabel: "in luxury-goods revenue",
    points: [
      "Established a luxury watch & jewelry sales business, generating $7,500 in revenue (Rolex, Omega, and other high-end timepieces).",
      "Conducted market research on authentication, pricing trends, and secondary-market valuations.",
      "Built a client base through networking and referrals.",
    ],
  },
];

export const research = [
  {
    tag: "Stablecoins",
    title: "The new dollar rails",
    body: "How stablecoins are becoming a settlement layer for real business — and what products like Jeeves Instant Pay signal about the shift away from legacy banking rails.",
    writing: "Jeeves Instant Pay and stablecoin settlement",
  },
  {
    tag: "Crypto markets",
    title: "Market structure & liquidity",
    body: "Reading structure, liquidity, and volatility across digital-asset markets — and tracing where value actually accrues as the space matures.",
    writing: "Where value accrues in crypto markets",
  },
  {
    tag: "Payments & fintech",
    title: "Cross-border money movement",
    body: "The infrastructure beneath modern finance — corporate cards, cross-border payments, and the global rails that move money between businesses.",
    writing: "Corporate cards and global money movement",
  },
];

export const education = [
  {
    credential: "B.S. Finance",
    org: "University of North Florida",
    meta: "Graduating December 2026 · Financial & Investment Club",
  },
  {
    credential: "Florida Real Estate License",
    org: "Department of Business & Professional Regulation (DBPR)",
    meta: "Licensed 2025",
  },
];
