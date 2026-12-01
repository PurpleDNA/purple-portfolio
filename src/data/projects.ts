export interface ProjectDetail {
  id: string;
  name: string;
  organization: string;
  skill: string;
  year: string;
  image: string;
  title: string;
  description: string;
  industry: string;
  technology: string[];
  role: string;
  classifications: string;
  challenges: string[];
  solutions: string[];
  images: string[];
  link?: string;
}

export const projects: ProjectDetail[] = [
  {
    id: "flowix",
    name: "Flowix - ",
    organization: "Open Source",
    skill: "Backend",
    year: "2026",
    image: "/assets/projects/flowix.png",
    title: "Flowix - Rate Limiting Library",
    description:
      "A distributed, atomic rate limiting library for Python, published on PyPI. Every app server pointed at the same Redis shares the same limits, each check runs as a single Lua script so simultaneous requests can't slip past, and timing comes from the Redis server clock. It ships five algorithms, all-or-nothing batch checks, and a drop-in FastAPI dependency.",
    industry: "Developer Tools, Infrastructure",
    technology: ["Python", "Redis", "Lua"],
    role: "Author & Maintainer",
    classifications: "Released",
    challenges: [
      "In-process limiters break as soon as an app runs on more than one server",
      "Read-then-write checks let simultaneous requests race past a limit",
      "Clock drift between app servers skews every time-based window",
      "A request counted against several limits could be charged by some and denied by another",
    ],
    solutions: [
      "Shared state in Redis, so every server enforces the same limits",
      "Each check is one atomic Lua script: token bucket, leaky bucket, fixed window, sliding log and sliding counter",
      "All timing reads the Redis server clock instead of the app's",
      "Batch checks run in one script and one round trip: if any limit denies, none are charged",
      "FastAPI dependency that returns 429 with a Retry-After header, with an opt-in fail-open mode if Redis is down",
    ],
    images: [
      "/assets/flowix/1quick-start.png",
      "/assets/flowix/2algorithms.png",
      "/assets/flowix/3batch.png",
      "/assets/flowix/4fastapi.png",
    ],
    link: "https://pypi.org/project/flowix/",
  },
  {
    id: "centrium-sabertooth",
    name: "Centrium - ",
    organization: "Sabertooth",
    skill: "Frontend",
    year: "2024",
    image: "/assets/projects/centrium.png",
    title: "Centrium - Sabertooth",
    description:
      "A smart contract—powered social media content hub for publishing blogs, articles, and posts focused on Web3 topics, built on the Binance Smart Chain network.",
    industry: "Web3, Social, Blockchain",
    technology: ["React", "Web3js", "Tanstack"],
    role: "Frontend Developer",
    classifications: "Beta",
    challenges: [
      "Scattered Web3 Content",
      "No streamlined way to find instructions for Web3 activities",
      "Complex Platforms with steep learning curves",
    ],
    solutions: [
      "Aggregated Web3 Content in one place",
      "Integrated step-by-step guides for Web3 tasks",
      "Simplified UI/UX for easier onboardings",
    ],
    images: [
      "/assets/centrium/landing.png",
      "/assets/centrium/connect-wallet.png",
      "/assets/centrium/connected.png",
      "/assets/centrium/home.png",
      "/assets/centrium/search.png",
      "/assets/centrium/notifications.png",
      "/assets/centrium/create-modal.png",
      "/assets/centrium/create-post.png",
      "/assets/centrium/create-guide.png",
      "/assets/centrium/profile.png",
      "/assets/centrium/dark-mode.png",
    ],
    link: "https://centrium-w3.vercel.app/",
  },
  {
    id: "top-special-ops",
    name: "TopSpecial Ops - ",
    organization: "Bakery",
    skill: "Fullstack",
    year: "2025",
    image: "/assets/projects/top-special.png",
    title: "TopSpecial Ops - Bakery",
    description:
      "An offline-first business management platform for a bread manufacturing business. It digitizes the tracking of production, sales, customer debts, and operational expenses, and its installable driver app keeps working with no connection on the road, syncing everything back once the device is online.",
    industry: "Food Tech, Logistics",
    technology: ["Next.js", "PostgreSQL", "IndexedDB"],
    role: "Lead Fullstack Developer",
    classifications: "Production",
    challenges: [
      "Drivers sell on the road with patchy or no network, so an online-only app stopped them recording sales",
      "Replaying offline writes risked duplicate sales and payments",
      "Offline sales could clash with admin edits over stock or an already-closed production",
      "Admins had no way to know if cash or unsynced sales were still on a driver's phone",
    ],
    solutions: [
      "Service worker caches the driver app and its build assets so it opens and runs fully offline",
      "Every create goes through an IndexedDB outbox with device-generated ids, so server replays are idempotent",
      "Background Sync (plus an \"online\" fallback) pushes the outbox, then pulls a fresh server snapshot that replaces the local copy",
      "Server-side rejection queue for admin review, and a close-production check showing each driver's last sync and pending count",
    ],
    images: [
      "/assets/top-special/1home.png",
      "/assets/top-special/2recents.png",
      "/assets/top-special/3all-productions.png",
      "/assets/top-special/4all-customers.png",
      "/assets/top-special/5sales.png",
      "/assets/top-special/6customer-dashboard.png",
      "/assets/top-special/7production-dashboard.png",
      "/assets/top-special/8production-dashboard.png",
      "/assets/top-special/9add-customer.png",
      "/assets/top-special/10settings.png",
      "/assets/top-special/11darkmode.png",
    ],
    link: "https://top-business-demo.vercel.app/login",
  },
  {
    id: "glory-house-loans",
    name: "Glory House - ",
    organization: "Cooperative Society",
    skill: "Fullstack",
    year: "2026",
    image: "/assets/projects/project-glory-house.png",
    title: "Glory House - Loan Management",
    description:
      "An internal loan management platform for Glory House Multipurpose Cooperative Society Limited. It handles the full loan lifecycle, from member applications and approvals to interest calculation and repayment tracking, with a full audit trail of who did what and dashboards that show the society's lending health at a glance.",
    industry: "FinTech, Cooperative Finance",
    technology: ["Next.js", "Node.js", "PostgreSQL"],
    role: "Lead Fullstack Developer",
    classifications: "Internal Tool",
    challenges: [
      "Paper-based loan applications and approvals",
      "Error-prone manual interest and repayment calculations",
      "No accountability for changes made to member records",
    ],
    solutions: [
      "Digital loan application and approval workflow",
      "Automated interest computation and repayment schedules",
      "Activity log recording every action and the staff member behind it",
    ],
    images: [
      "/assets/glory-house/gh_dashboard.png",
      "/assets/glory-house/gh_dashboard2.jpg",
      "/assets/glory-house/gh_members-redacted_dot_app.png",
      "/assets/glory-house/gh_loan-application-redacted_dot_app.png",
      "/assets/glory-house/gh_loan-management-redacted_dot_app.png",
      "/assets/glory-house/gh_loan-disbursement-redacted_dot_app.png",
      "/assets/glory-house/gh_interest-redacted_dot_app.png",
      "/assets/glory-house/gh_activity-log.png",
    ],
    link: "",
  },
  {
    id: "purple-combinator",
    name: "Purple Combinator - ",
    organization: "Startup Platform",
    skill: "Fullstack",
    year: "2024",
    image: "/assets/projects/purple-combinator.png",
    title: "Purple Combinator",
    description:
      " A startup directory platform where users can discover, share, and pitch startup ideas, featuring user profiles and a content management system. ",
    industry: "FinTech, VC",
    technology: ["React", "Sanity", "Tailwind"],
    role: "Fullstack Developer",
    classifications: "Production",
    challenges: [
      "Complex user permission levels",
      "Secure document sharing for due diligence",
      "Real-time deal flow updates",
    ],
    solutions: [
      "RBAC implemented via Supabase Auth",
      "Encrypted storage for sensitive files",
      "WebSocket-based notification system",
    ],
    images: [
      "/assets/purple-combinator/login.png",
      "/assets/purple-combinator/hero.png",
      "/assets/purple-combinator/startups.png",
      "/assets/purple-combinator/startup-page.png",
      "/assets/purple-combinator/pitch-details.png",
      "/assets/purple-combinator/profile.png",
      "/assets/purple-combinator/your-profile.png",
    ],
    link: "https://yc-directory-82ol.vercel.app/",
  },
  {
    id: "fpl-pulse",
    name: "FPL Pulse - ",
    organization: "Startup Platform",
    skill: "Frontend",
    year: "2025",
    image: "/assets/projects/fpl-pulse.png",
    title: "FPL Pulse",
    description:
      "Fantasy Premier League (FPL) mini-league tracker. Displays gameweek standings with net points (total points minus transfer costs) for a private league.",
    industry: "Sports Tech, Analytics",
    technology: ["TypeScript", "React", "Tanstack"],
    role: "Frontend Engineer",
    classifications: "Released",
    challenges: [
      "Processing large datasets from FPL API",
      "Visualizing player performance trends",
      "Mobile-first responsive design",
    ],
    solutions: [
      "Optimized data transformations using Web Workers",
      "Custom interactive charts and heatmaps",
      "Grid-based responsive layout",
    ],
    images: [
      "/assets/fpl-pulse/home.png",
      "/assets/fpl-pulse/league.png",
      "/assets/fpl-pulse/gameweek.png",
    ],
    link: "https://fpl-xi.vercel.app/",
  },
  {
    id: "matta4animals",
    name: "Matta4Animals - ",
    organization: "AI Twitter Bot",
    skill: "Automation",
    year: "2026",
    image: "/assets/projects/project-m4animals.png",
    title: "Matta4Animals - AI Twitter Bot",
    description:
      "An autonomous Twitter bot that shares educational content about animal welfare, wildlife, and conservation in Nigerian Pidgin English. It fetches real-time stories from RSS feeds, scores them with Gemini AI, and posts informative tweet threads daily.",
    industry: "AI, Social, Conservation",
    technology: ["Python", "Gemini AI", "Twitter API"],
    role: "Backend Developer",
    classifications: "Production",
    challenges: [
      "Surfacing fresh, high-quality animal stories from noisy RSS feeds",
      "Generating engaging educational content in Nigerian Pidgin English",
      "Avoiding duplicate posts and handling mentions at scale",
    ],
    solutions: [
      "Gemini-powered 7-criteria scoring engine to rank stories",
      "Autonomous thread generation with English scientific framing",
      "30-day post history dedup and a rate-limited auto-reply system",
    ],
    images: [
      "/assets/m4a/m4animals.png",
      "/assets/m4a/m4animals2.png",
      "/assets/m4a/m4animals3.png",
      "/assets/m4a/m4animals4.png",
      "/assets/m4a/m4animals5.png",
    ],
    link: "https://x.com/matta4animals/",
  },
  {
    id: "n8n-lead-generation",
    name: "N8N Lead Generation",
    organization: "",
    skill: "Automation",
    year: "2026",
    image: "/assets/projects/n8n-leads.png",
    title: "N8N Lead Generation",
    description:
      "n8n automation pipeline that scrapes and analyzes private healthcare businesses for website improvement opportunities. Scheduled to run daily, automatically compiling qualified leads into a structured Excel report.",
    industry: "Marketing, Automation",
    technology: ["n8n", "OpenAI", "Zapier"],
    role: "Automation Architect",
    classifications: "Internal Tool",
    challenges: [
      "Lead scoring using AI",
      "Syncing data between disparate tools",
      "Scalability of webhooks",
    ],
    solutions: [
      "LLM-based lead categorization",
      "Centralized n8n workflow engine",
      "Queue-based webhook handling",
    ],
    images: [
      "/assets/projects/n8n-leads.png",
      "/assets/n8n-leads-generator/leads.png",
    ],
    link: "",
  },
];
