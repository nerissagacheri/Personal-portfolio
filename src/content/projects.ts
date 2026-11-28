/**
 * Project facts were checked against local repositories (package.json, READMEs,
 * specs and git history) and live sites in November 2026.
 * Keep `status` and `myPart` honest when updating.
 */
export type Status = "Live" | "In development" | "Built, not deployed";

export type Project = {
  slug: string;
  name: string;
  line: string;
  kind: string;
  status: Status;
  featured?: boolean;
  period: string;
  context: string;
  problem: string;
  solution: string;
  myPart: string[];
  stack: string[];
  decisions: { title: string; body: string }[];
  challenges: string[];
  links: { label: string; href: string }[];
  image?: { src: string; alt: string; width: number; height: number };
};

const shot = (file: string, alt: string) => ({
  src: `/images/work/${file}.webp`,
  alt,
  width: 1440,
  height: 900,
});

export const projects: Project[] = [
  {
    slug: "allset",
    name: "AllSet",
    line: "Event ticketing and event-day operations, designed around the moment money moves.",
    kind: "Multi-tenant platform",
    status: "In development",
    featured: true,
    period: "Since October 2026",
    context: "Team project. I am the primary contributor by commit history.",
    problem:
      "An event is a deadline that cannot move. Tickets must never oversell, a mobile-money confirmation can arrive twice or arrive late, and the network at the gate may disappear exactly when the queue is longest.",
    solution:
      "A multi-tenant platform where organisers sell tickets, buyers pay with M-Pesa, and event crews check people in, including offline. A modular monolith with separate workers, PostgreSQL as the single source of truth, and a transactional outbox between a database commit and anything that happens because of it. Payments currently run against the Daraja sandbox and a local simulator.",
    myPart: [
      "Order placement with atomic seat holds, payment confirmation, the outbox relay and ticket signing",
      "The one-page event creation and approval flow",
      "The organiser dashboard and the API behind its overview, search and notifications",
      "The crew app: shifts, device sign-in, scanning, offline queue and conflict review",
      "Brand system, public content pages and motion design",
    ],
    stack: [
      "TypeScript",
      "Next.js 16",
      "Fastify 5",
      "PostgreSQL 17",
      "Drizzle",
      "PgBouncer",
      "Redis + BullMQ",
      "Turborepo",
      "Vitest + Playwright",
    ],
    decisions: [
      {
        title: "Write the intention, then act on it",
        body: "The transaction that changes an order sends no email and makes no payment call. The change and an outbox row commit together; a relay picks the row up afterwards. If the process dies in between, the intention is still on disk.",
      },
      {
        title: "Every status change has a guard",
        body: "Updates only apply from an allowed previous state. A second confirmation for the same payment matches no row, so it does nothing.",
      },
      {
        title: "Tenant isolation twice",
        body: "The application scopes each transaction to an organisation, and PostgreSQL row-level security stands behind it as a second line of defence.",
      },
      {
        title: "Signed tickets",
        body: "QR credentials are signed with Ed25519, so a scanner can check that AllSet issued a ticket using only a public key. Whether it still admits someone is a separate question, answered by ticket status.",
      },
    ],
    challenges: [
      "Offline scanners cannot guarantee that a ticket is not admitted twice at two gates. The design says so openly and sends conflicts to a supervisor.",
      "A slow mobile-money confirmation must not collide with a reservation expiring.",
      "Real handset payments still need provider configuration before they can be verified end to end.",
    ],
    links: [],
    image: shot("allset", "AllSet home page: a dark red concert stage with the headline All set for the weekend"),
  },
  {
    slug: "gsef",
    name: "Global Somali Entrepreneurship Forum",
    line: "The public face of an international summit, hosted in Nairobi.",
    kind: "Summit platform",
    status: "Live",
    featured: true,
    period: "2026",
    context: "Team project.",
    problem:
      "A forum connecting entrepreneurs, investors, policymakers and development partners needs one credible place to explain itself and to bring people into the summit.",
    solution:
      "A web platform presenting the forum, its sectors, leadership and the 2026 summit, with paths to register or partner.",
    myPart: ["Frontend refurbishment and deployment, on a collaborative team"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    decisions: [
      {
        title: "Two doors, early",
        body: "Attending and partnering are different intentions, so the first screen offers each its own way in.",
      },
    ],
    challenges: ["Fitting a large amount of programme information into a structure a first-time visitor can scan."],
    links: [{ label: "Visit gsef.co.ke", href: "https://gsef.co.ke" }],
    image: shot("gsef", "GSEF home page with the headline Empowering Somali Entrepreneurs"),
  },
  {
    slug: "mnara-school",
    name: "Mnara School",
    line: "Admissions and school life for a Nairobi school.",
    kind: "School website",
    status: "Live",
    featured: true,
    period: "July to October 2026",
    context: "Team project.",
    problem:
      "Parents choosing a school want curriculum, fees, admissions and daily life answered clearly, mostly from a phone.",
    solution:
      "A content-led site covering the Cambridge and AlBaseer Islamic curricula, admissions, fee structure and school life.",
    myPart: [
      "Content and page development",
      "Search optimisation: titles, descriptions and structured data",
      "Correcting domain and campus information",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    decisions: [
      {
        title: "Findability is a feature",
        body: "Structured data and honest page descriptions were treated as part of the product, because a school site that cannot be found does not help anyone.",
      },
    ],
    challenges: ["Keeping claims accurate as the school's information changed."],
    links: [{ label: "Visit mnara.sc.ke", href: "https://mnara.sc.ke" }],
    image: shot("mnara", "Mnara School website"),
  },
  {
    slug: "moonlight-schools",
    name: "Moonlight Schools",
    line: "A school website for families in Mogadishu.",
    kind: "School website",
    status: "Live",
    period: "August to October 2026",
    context: "Team project. I wrote most of the commit history.",
    problem: "Families need to understand a school and apply to it without friction.",
    solution: "Academics, admissions, student life and application forms that send.",
    myPart: ["Admissions and academics pages", "Application forms and their email fallback", "Brand details and navigation"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    decisions: [
      {
        title: "A form needs a second route",
        body: "When automatic sending is not available, the application form offers a clear email option instead of failing silently.",
      },
    ],
    challenges: ["Making every form actually deliver, and removing anything that only looked like it worked."],
    links: [{ label: "Visit moonlightschools.education", href: "https://moonlightschools.education" }],
    image: shot("moonlight", "Moonlight Schools website"),
  },
  {
    slug: "trade-bureau-de-change",
    name: "TradeBureauDeChange",
    line: "Rates, conversion and reservations for a Nairobi forex bureau.",
    kind: "Financial services website",
    status: "Live",
    period: "August 2026",
    context: "Team project. I wrote most of the commit history.",
    problem:
      "Someone about to exchange money wants today's rate, a quick conversion and a branch, and needs to trust what they see.",
    solution: "Exchange rates, a currency converter, currency reservation and branch information.",
    myPart: ["Page redesigns against approved mock-ups", "Converter and rates interface fixes", "Mobile layout, contrast and dead-link cleanup"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "Zod"],
    decisions: [
      {
        title: "Numbers must agree",
        body: "Conflicting trust statistics across pages were reconciled, because on a money site an inconsistency reads as a warning.",
      },
    ],
    challenges: ["Clipped amounts and weak contrast in the converter, where legibility matters most."],
    links: [{ label: "Visit the site", href: "https://tradebureaudechange.co.ke" }],
    image: shot("bureau", "TradeBureauDeChange website"),
  },
  {
    slug: "fountain-of-hope",
    name: "Fountain of Hope",
    line: "Telling a woman-led NGO's maternal health work in Garissa.",
    kind: "Non-profit website",
    status: "Live",
    period: "September to November 2026",
    context: "Team project. I wrote most of the commit history.",
    problem:
      "Work on maternal health, girls' education and violence prevention in pastoralist communities deserves to be understood as stories, and to be findable.",
    solution: "A site organised by topic, with contact and support pages, accessibility work and search fundamentals.",
    myPart: ["Story and topic pages", "Contact and support pages", "SEO and accessibility passes"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Nodemailer"],
    decisions: [
      {
        title: "One story, topic by topic",
        body: "Visitors can enter through the subject they care about instead of reading one long institutional page.",
      },
    ],
    challenges: ["Writing structure for sensitive subjects so that it stays clear and respectful."],
    links: [{ label: "Visit fountainofhope.or.ke", href: "https://fountainofhope.or.ke" }],
    image: shot("fountain", "Fountain of Hope website about maternal health in Garissa, Kenya"),
  },
  {
    slug: "safaristack",
    name: "SafariStack Solutions",
    line: "The website of a Nairobi software company I build with.",
    kind: "Company website",
    status: "Live",
    period: "September to November 2026",
    context: "Team project. I wrote most of the commit history of the current site.",
    problem: "A software company has to explain services, work and training to very different visitors.",
    solution: "Services, portfolio, blog, school and contact sections with a dark mode.",
    myPart: ["Service and portfolio pages", "Blog, contact and map", "Dark mode and imagery"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    decisions: [{ title: "Depth per service", body: "Each service has room to explain why it matters, not only what it is." }],
    challenges: ["Keeping a growing site consistent while several people contribute."],
    links: [{ label: "Visit the site", href: "https://safaristacksolutions.co.ke" }],
    image: shot("safaristack", "SafariStack Solutions website with the headline Stuck? We're your stack"),
  },
  {
    slug: "jenga-erp",
    name: "SafariStack Jenga ERP",
    line: "Point of sale and business management for many kinds of shop.",
    kind: "Multi-tenant SaaS",
    status: "Live",
    period: "2026",
    context: "A team product led by others. My contribution is focused and listed below.",
    problem:
      "Retailers, restaurants, supermarkets, garages and dealerships each need sales, stock and accounts, in different shapes.",
    solution: "A shared multi-tenant ERP and POS that adapts to the business type.",
    myPart: ["Public website interface: branding, navigation, contact, pricing and sign-in pages"],
    stack: ["Next.js 16", "React 19", "PostgreSQL", "Drizzle", "Tailwind CSS"],
    decisions: [
      {
        title: "One product, several trades",
        body: "Working inside it showed me how much architecture it takes for one codebase to serve businesses that operate very differently.",
      },
    ],
    challenges: ["Contributing carefully to a large codebase that already has its own conventions."],
    links: [{ label: "Visit Jenga ERP", href: "https://jenga.safaristacksolutions.co.ke" }],
    image: shot("jenga", "SafariStack Jenga ERP landing page"),
  },
  {
    slug: "newbreed-pay",
    name: "Newbreed Pay",
    line: "Registrations and collections where a screenshot is never proof of payment.",
    kind: "Payments and registration",
    status: "In development",
    featured: true,
    period: "Since November 2026",
    context: "Solo build.",
    problem:
      "Organisations often collect money by message and screenshot, which is slow to reconcile and easy to get wrong.",
    solution:
      "A Kenya-first platform for campaigns, orders and registrations, built in phases from a written specification, with exact money handling and an audit trail.",
    myPart: ["Everything: specification-led design, data model, services, interface and tests"],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma 7", "Zod", "Vitest", "Docker"],
    decisions: [
      { title: "The database holds the rules", body: "Critical invariants are enforced with PostgreSQL constraints and triggers, not only in application code." },
      { title: "Money is integers", body: "Amounts are stored in minor units. Extra decimal precision is rejected rather than rounded." },
      { title: "Authority on the server", body: "Prices are computed and snapshotted server-side, and permissions live in services rather than in buttons." },
    ],
    challenges: [
      "Making payment verification depend on the provider, never on browser state or an uploaded image.",
      "Auditing denied actions as carefully as successful ones.",
    ],
    links: [],
  },
  {
    slug: "retailflow",
    name: "RetailFlow",
    line: "A back office for a small Kenyan shop that keeps working offline.",
    kind: "Business system",
    status: "Built, not deployed",
    featured: true,
    period: "Mid 2026",
    context: "Personal product build.",
    problem:
      "Small shops track sales, credit, stock and expenses on paper, often with unreliable connectivity and very little time per entry.",
    solution:
      "A mobile-first, offline-capable system with a Django REST backend and a React frontend. Every change is recorded as a business event.",
    myPart: ["Product definition, architecture notes, backend and frontend"],
    stack: ["Python", "Django REST Framework", "PostgreSQL", "React", "TypeScript", "JWT"],
    decisions: [
      { title: "Events as the backbone", body: "Each mutation goes through one path: validate, execute atomically, then apply effects." },
      { title: "Three taps", body: "Primary actions are designed to be reachable within three taps, with large touch targets." },
      { title: "Offline queue", body: "The client generates identifiers so queued work can be replayed safely once the network returns." },
    ],
    challenges: ["Reconciling offline work with server truth without creating duplicates."],
    links: [],
  },
  {
    slug: "laundry-system",
    name: "Easywash Laundry System",
    line: "Counter sales and order tracking for a laundry business.",
    kind: "Point of sale",
    status: "In development",
    period: "Since July 2026",
    context: "Started as a team project; I rebuilt the web application in Next.js.",
    problem: "A laundry counter needs orders, garments, payments and branches to stay in step through a busy day.",
    solution: "A POS and operations system covering orders, customers, inventory, branches and mobile-money records.",
    myPart: ["Moving the project to Next.js", "Frontend and application structure"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "TanStack Query", "Dexie"],
    decisions: [{ title: "Local first at the counter", body: "Client-side storage is included so that the counter is not hostage to the connection." }],
    challenges: ["Migrating an existing application without losing behaviour."],
    links: [{ label: "Code on GitHub", href: "https://github.com/nerissagacheri/Laundry-system" }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
