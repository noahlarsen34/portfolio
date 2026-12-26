export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  role: string;
  timeline: string;
  type: string;
  color: string;
  accent: string;
  liveUrl?: string;
  demoNote?: string;
  tags: string[];
  problem: string[];
  solution: string[];
  implementation: string[];
  decisions: { title: string; body: string }[];
  outcomes: string[];
  metrics?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "lia-management-platform", number: "01", title: "Latinos in Action Management Platform", shortTitle: "LIA Management Platform",
    subtitle: "One system for the people, programs, and workflows behind a national nonprofit.",
    summary: "I developed and deployed a centralized platform that helps Latinos in Action manage schools, teachers, students, reporting, and day-to-day administrative work.",
    role: "Lead IT Developer", timeline: "Apr 2026 — Present", type: "Professional work", color: "#14231c", accent: "#d6eab4",
    liveUrl: "https://lia-portal-demo.vercel.app/",
    demoNote: "This limited demo covers four admin pages and showcases selected features. The live portal is private to protect the personal information of teachers, students, contacts, and staff.",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    problem: ["Information was spread across disconnected tools and manual processes, making routine administrative work slow and difficult to scale.", "The organization needed a secure system that could serve different user roles without exposing sensitive student, teacher, or school data."],
    solution: ["I built a role-based management platform with searchable records, interactive dashboards, reporting, CSV exports, and workflow automation.", "I worked directly with project leadership each week to demonstrate progress, establish deadlines, and translate organizational priorities into technical requirements."],
    implementation: ["Next.js and TypeScript provide the application foundation and reusable interface patterns.", "Supabase and PostgreSQL support authentication, relational data, and secure access policies.", "Vercel provides a reliable deployment workflow for frequent production releases."],
    decisions: [{ title: "Designing around roles", body: "I organized permissions around the real responsibilities of teachers, administrators, and students instead of treating access as an afterthought." }, { title: "Shipping with stakeholders", body: "Weekly demonstrations made prioritization concrete and helped me validate workflows before investing in deeper implementation." }],
    outcomes: ["Supports 200+ teachers", "Manages 4,000+ student accounts", "Used across 400 schools", "Estimated 200+ teacher-hours saved weekly", "Presented to 100+ educators"],
    metrics: [{ value: "4,000+", label: "student accounts supported" }, { value: "400", label: "schools represented" }, { value: "200+", label: "teacher-hours saved weekly" }],
  },
  {
    slug: "gala-registration", number: "02", title: "Automated Gala Registration System", shortTitle: "Gala Registration",
    subtitle: "A calmer, faster event entrance built on automation.",
    summary: "I built an automated registration and check-in workflow for nonprofit fundraising events, connecting payment, confirmation, ticketing, and on-site operations.",
    role: "Developer & Event Operations Lead", timeline: "2026", type: "Professional work", color: "#211b2c", accent: "#efc4ff", liveUrl: "https://script.google.com/a/macros/latinosinaction.org/s/AKfycbz3CYJquS3e0z56JKpSFu6zWBvvW_cCcaK7Ly06UVI-o70fMkF07MLL-lINIuYSjRKd/exec?page=scanner",
    tags: ["Google Apps Script", "JavaScript", "Google Sheets", "Jotform", "Stripe", "QR codes"],
    problem: ["Registration data, payment status, table assignments, and event check-in needed to work as one dependable process.", "The system also had to be simple enough for volunteers to operate confidently during a high-pressure live event."],
    solution: ["I automated confirmation emails and individualized QR-code tickets after registration.", "At the event, the check-in workflow validated tickets, prevented duplicate scans, surfaced table assignments, and kept attendee status synchronized."],
    implementation: ["Google Apps Script coordinated data and automated messages around a shared operational sheet.", "Jotform and Stripe handled registration and payment collection.", "QR-code integrations turned each registration into a fast, verifiable check-in record."],
    decisions: [{ title: "Optimize for the check-in line", body: "I designed the operator experience around the few facts a volunteer needed in the moment: validity, scan status, attendee, and table." }, { title: "Plan for human operations", body: "I trained and managed registration volunteers and handled technical issues in real time, treating process design as part of the product." }],
    outcomes: ["Automated confirmations", "Individual QR tickets", "Duplicate-scan prevention", "Integrated table assignments", "Volunteer training and live support"],
  },
  {
    slug: "srca-intex", number: "03", title: "SRCA — KPMG-Sponsored INTEX", shortTitle: "SRCA INTEX Platform",
    subtitle: "Field data, organizational operations, and public impact in one system.",
    summary: "My team built an integrated web and mobile solution for a nonprofit in the Solomon Islands. I owned the AWS infrastructure and helped deliver essential product features.",
    role: "Developer & AWS Infrastructure Lead", timeline: "Nov 2026", type: "Team consulting project", color: "#10243d", accent: "#b8d9ff", liveUrl: "https://srca.4-10.is404.net/",
    tags: ["Node.js", "Express", "EJS", "PostgreSQL", "AWS", "Knex.js", "GitHub"],
    problem: ["SRCA needed a way to collect project information in areas with unreliable connectivity, manage that information internally, and communicate impact publicly.", "The solution had to serve field workers, staff, donors, partners, and the public through distinct workflows."],
    solution: ["We delivered a public website, staff-facing CRM, and offline-first progressive web application for field data collection.", "I configured the AWS environment and supported development across the application, database, and deployment layers."],
    implementation: ["A Node.js and Express modular monolith served application logic and server-rendered EJS interfaces.", "PostgreSQL on Amazon RDS stored normalized operational data.", "Elastic Beanstalk, EC2, a load balancer, private database subnets, Secrets Manager, CloudWatch, IAM, and ACM formed the AWS deployment."],
    decisions: [{ title: "Infrastructure for real constraints", body: "I deployed in AWS’s Sydney region and separated public application resources from a private RDS database." }, { title: "Offline first", body: "The field workflow was designed to capture entries, photos, GPS data, and consent without continuous connectivity, then synchronize later." }],
    outcomes: ["Built in an intensive one-week sprint", "Presented to KPMG representatives", "Normalized relational database", "Staff CRM and reporting", "Offline-capable field workflow"],
  },
  {
    slug: "youtube-creator-review", number: "04", title: "YouTube Creator Review Platform", shortTitle: "Rate My YouTube Creator",
    subtitle: "Helping people make more informed choices about the creators they watch.",
    summary: "I helped take a product from user research and a design sprint through requirements, roadmap, and three weeks of Scrum development.",
    role: "Developer · Product Owner · Scrum Master", timeline: "Fall 2026", type: "Product management project", color: "#243225", accent: "#c9f0ce", liveUrl: "https://rate-my-ytcreator.vercel.app/",
    tags: ["Vite", "React", "Supabase", "PostgreSQL", "YouTube API", "Google OAuth", "Figma"],
    problem: ["Viewers lacked a structured way to evaluate whether creators were credible, appropriate, and aligned with their interests.", "Our team needed to test the idea with users before committing to a development roadmap."],
    solution: ["We designed a platform where users can discover creators, review content across several dimensions, identify misinformation concerns, and import YouTube subscriptions.", "I rotated through developer, Product Owner, and Scrum Master responsibilities across the project."],
    implementation: ["Vite and React powered the client application deployed through Vercel.", "Supabase provided PostgreSQL data storage and authentication, with Google OAuth for sign-in.", "The YouTube API supplied creator data and subscription-import functionality."],
    decisions: [{ title: "Research before backlog", body: "We used a five-day design sprint and prototype interviews to turn assumptions into clearer requirements." }, { title: "From findings to delivery", body: "I helped translate research into product requirements, user stories, acceptance criteria, roadmaps, and sprint priorities." }],
    outcomes: ["Five-day design sprint", "Prototype user interviews", "Product requirements and roadmap", "Three weeks of Scrum development", "Rotating team leadership roles"],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
