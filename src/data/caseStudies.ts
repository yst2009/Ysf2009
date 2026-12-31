export interface CaseStudyImpact {
  dimension: "Quality" | "Time" | "Cost";
  metric?: string;
  text: string;
}

export interface CaseStudyProblem {
  text: string;
  /** Node ids in the SYSTEM workflow diagram that solve this problem. */
  nodes: string[];
  /** Index of the matching IMPACT card. */
  impact: number;
}

export interface CaseStudyChallenge {
  challenge: string;
  fix: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  tagline: string;
  role: string;
  period: string;
  problem: CaseStudyProblem[];
  pipeline: string[];
  impact: CaseStudyImpact[];
  challenges: CaseStudyChallenge[];
  stack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "botify-agents",
    index: "01",
    title: "Botify Agents",
    tagline: "AI WhatsApp sales platform for real estate brokerages",
    role: "Founder / Architect",
    period: "03/2026 – Present",
    problem: [
      {
        text: "Customer data is scattered across chats",
        nodes: ["ask", "save"],
        impact: 0,
      },
      {
        text: "Leads wait hours for the first reply",
        nodes: ["wa", "reply"],
        impact: 1,
      },
      {
        text: "Sales agents are busy on calls",
        nodes: ["wa", "classify", "reply"],
        impact: 2,
      },
    ],
    pipeline: [
      "WhatsApp message · text or voice",
      "Intent classifier · 6 intents",
      "Match live inventory",
      "Ask for missing data",
      "Reply · text / voice / unit photos",
      "Save lead → dashboard + alerts",
    ],
    impact: [
      {
        dimension: "Quality",
        text: "Every lead gets a full profile. The bot keeps asking until the data is complete.",
      },
      {
        dimension: "Time",
        metric: "9s / 15s / 12s",
        text: "First reply for text / voice / photos. Active 24/7.",
      },
      {
        dimension: "Cost",
        text: "No lead left unanswered. One multi-tenant system serves every client.",
      },
    ],
    challenges: [
      {
        challenge:
          "Webhook timeouts and duplicate replies during sudden traffic bursts on Meta Cloud API.",
        fix: "Decoupled ingestion from execution: a fast receiver returns 200 OK immediately and pushes payloads into a Redis queue. An asynchronous sequential processor runs per user, with an automated error-handling layer that alerts staff, clients, and owners on failure.",
      },
      {
        challenge:
          "Risk of WhatsApp number restrictions from misconfigured webhooks or uncontrolled messaging.",
        fix: "Built a Meta-compliant onboarding and rate-limiting layer. It configures business numbers safely, enforces outbound pacing, and stabilizes webhooks so any client number goes live without triggering bans.",
      },
      {
        challenge:
          "AI losing context or sending wrong property photos when users switch between listings.",
        fix: "Added stateful media-entity tracking tied to each conversation session. Follow-up requests loop and fetch the exact matching images and text for that unit.",
      },
      {
        challenge:
          "High latency and LLM token waste from re-processing historical voice notes.",
        fix: "Designed dual audio/text storage: the original audio is saved for playback in the chat panel, and a cleaned transcript is saved next to it as lightweight context for the LLM.",
      },
      {
        challenge:
          "Inaccurate recommendations when letting an LLM search inventory directly.",
        fix: "Offloaded property matching to a database-level fuzzy and weighted scoring engine inside PostgreSQL (PL/pgSQL + pg_trgm). It handles location similarity, payment modes, missing data, and diagnostic fallbacks before the AI layer ranks the final options.",
      },
    ],
    stack: [
      "n8n",
      "Supabase",
      "PostgreSQL",
      "Redis",
      "WhatsApp Cloud API",
      "Gemini",
      "React",
    ],
  },
  {
    id: "nileflow-ai",
    index: "02",
    title: "NileFlow AI",
    tagline: "Voice-driven ordering and stock sync for pharma distribution",
    role: "Freelance Backend & Automation Engineer",
    period: "09/2026",
    problem: [
      {
        text: "Voice notes in Arabic dialect with English medical terms",
        nodes: ["voice", "transcribe", "search"],
        impact: 0,
      },
      {
        text: "Stock lives in a shared Excel file",
        nodes: ["excel", "search"],
        impact: 1,
      },
      {
        text: "Orders matched to stock by hand",
        nodes: ["search", "router", "reply", "order"],
        impact: 2,
      },
    ],
    pipeline: [
      "Arabic voice note on WhatsApp",
      "Transcribe + extract medical terms",
      "Fuzzy stock search · pg_trgm",
      "Order saved in Supabase",
      "OneDrive Excel → auto-sync stock",
    ],
    impact: [
      {
        dimension: "Quality",
        text: "Understands Arabic dialect plus English medical terms, and tolerates spelling errors.",
      },
      {
        dimension: "Time",
        metric: "5s / 10s",
        text: "Text / voice order lookup. Stock is always current.",
      },
      {
        dimension: "Cost",
        text: "No manual order entry. Fewer wrong orders.",
      },
    ],
    challenges: [
      {
        challenge:
          "Mixed Arabic dialect voice notes with several English drug and item names in one message.",
        fix: "Tuned a structured multimodal extraction pipeline (Gemini) to transcribe noisy audio and parse multiple items, quantities, and request intents into a single structured payload.",
      },
      {
        challenge:
          "Spelling variations and workflow latency from running search loops inside low-code tools.",
        fix: "Moved normalization and matching into PostgreSQL (PL/pgSQL + pg_trgm) for reliable fuzzy medical term lookup without heavy LLM loops.",
      },
      {
        challenge: "Manual inventory updates in a shared Excel sheet.",
        fix: "Connected database order writes to OneDrive Excel through the Microsoft Graph API for automated real-time stock synchronization.",
      },
    ],
    stack: [
      "PostgreSQL",
      "PL/pgSQL",
      "Supabase",
      "pg_trgm",
      "Microsoft Graph",
      "Gemini",
    ],
  },
  {
    id: "school-management",
    index: "03",
    title: "School Management",
    tagline: "Multi-role school ERP with a separate dashboard per role",
    role: "Backend Engineer",
    period: "10/2025 – 11/2025",
    problem: [
      {
        text: "Each role needs its own view of the data",
        nodes: ["login", "guard", "admin", "teacher", "student", "parent"],
        impact: 0,
      },
      {
        text: "Parents call the school to follow up",
        nodes: ["parent", "student"],
        impact: 1,
      },
      {
        text: "Attendance, grades and fees live on paper and spreadsheets",
        nodes: ["db", "admin", "teacher"],
        impact: 2,
      },
    ],
    pipeline: [
      "Admin dashboard",
      "Teacher dashboard",
      "Student dashboard",
      "Parent dashboard",
      "Shared database · 30+ tables · role-scoped access",
    ],
    impact: [
      {
        dimension: "Quality",
        text: "Each role sees only its own data. Every record is tied to the student.",
      },
      {
        dimension: "Time",
        text: "Teacher enters attendance and grades once. Parents check progress themselves.",
      },
      {
        dimension: "Cost",
        text: "Overdue fees are visible early. Fewer admin hours per month.",
      },
    ],
    challenges: [
      {
        challenge:
          "Four distinct roles (Admin, Teacher, Student, Parent) need isolated views and permissions without duplicating data.",
        fix: "Built a multi-dashboard architecture (Laravel, Livewire, MySQL) over one normalized schema of 30+ tables. Teachers record attendance and grades once, and updates appear immediately in every portal.",
      },
    ],
    stack: ["Laravel", "Livewire", "MySQL", "Multi-Auth", "AR / EN"],
  },
];
