export type WorkflowIcon =
  | "whatsapp"
  | "switch"
  | "db"
  | "ai"
  | "excel"
  | "auth"
  | "dashboard"
  | "server"
  | "audio";

export interface WorkflowNode {
  id: string;
  label: string;
  sub?: string;
  icon: WorkflowIcon;
  /** Virtual canvas coordinates (same space as WorkflowDef.width / height). */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Short business value shown in the tooltip. */
  tip: string;
  /** Router nodes glow pink when active. */
  router?: boolean;
}

export interface WorkflowEdge {
  from: string;
  to: string;
  fromPort?: "bottom" | "right";
  toPort?: "top" | "left";
}

export interface WorkflowStage {
  nodes: string[];
  edges: string[];
}

export interface WorkflowDef {
  width: number;
  height: number;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  stages: WorkflowStage[];
}

export const workflows: Record<string, WorkflowDef> = {
  "botify-agents": {
    width: 440,
    height: 420,
    nodes: [
      {
        id: "wa",
        label: "WhatsApp message",
        sub: "text or voice",
        icon: "whatsapp",
        x: 135,
        y: 8,
        w: 170,
        h: 40,
        tip: "Every customer message lands in one place, day or night.",
      },
      {
        id: "classify",
        label: "Intent classifier",
        sub: "6 intents",
        icon: "switch",
        x: 135,
        y: 74,
        w: 170,
        h: 40,
        router: true,
        tip: "Sorts each message in a split second into the right sales path.",
      },
      {
        id: "inventory",
        label: "Match inventory",
        sub: "live units",
        icon: "db",
        x: 6,
        y: 152,
        w: 136,
        h: 46,
        tip: "Answers only with units that are really available now.",
      },
      {
        id: "ask",
        label: "Ask missing data",
        sub: "name · budget",
        icon: "ai",
        x: 152,
        y: 152,
        w: 136,
        h: 46,
        tip: "Keeps asking until the lead profile is complete.",
      },
      {
        id: "photos",
        label: "Send unit photos",
        sub: "media",
        icon: "whatsapp",
        x: 298,
        y: 152,
        w: 136,
        h: 46,
        tip: "Photos pull the lead's name and number into the chat.",
      },
      {
        id: "reply",
        label: "Reply on WhatsApp",
        sub: "text · voice",
        icon: "audio",
        x: 135,
        y: 248,
        w: 170,
        h: 40,
        tip: "Answers back in seconds, as text or voice.",
      },
      {
        id: "save",
        label: "Save lead + alerts",
        sub: "dashboard",
        icon: "db",
        x: 135,
        y: 326,
        w: 170,
        h: 40,
        tip: "The sales team gets a full lead and an instant alert.",
      },
    ],
    edges: [
      { from: "wa", to: "classify" },
      { from: "classify", to: "inventory" },
      { from: "classify", to: "ask" },
      { from: "classify", to: "photos" },
      { from: "inventory", to: "reply" },
      { from: "ask", to: "reply" },
      { from: "photos", to: "reply" },
      { from: "reply", to: "save" },
    ],
    stages: [
      { nodes: ["wa"], edges: [] },
      { nodes: ["classify"], edges: ["wa>classify"] },
      {
        nodes: ["inventory", "ask", "photos"],
        edges: ["classify>inventory", "classify>ask", "classify>photos"],
      },
      {
        nodes: ["reply"],
        edges: ["inventory>reply", "ask>reply", "photos>reply"],
      },
      { nodes: ["save"], edges: ["reply>save"] },
    ],
  },

  "nileflow-ai": {
    width: 440,
    height: 382,
    nodes: [
      {
        id: "voice",
        label: "Voice note",
        sub: "Arabic dialect",
        icon: "whatsapp",
        x: 135,
        y: 6,
        w: 170,
        h: 40,
        tip: "The pharmacist orders by voice note, in dialect.",
      },
      {
        id: "transcribe",
        label: "Gemini transcribe",
        sub: "medical terms",
        icon: "ai",
        x: 135,
        y: 68,
        w: 170,
        h: 40,
        tip: "Turns Arabic speech with English drug names into clean terms.",
      },
      {
        id: "search",
        label: "Fuzzy stock search",
        sub: "pg_trgm",
        icon: "db",
        x: 140,
        y: 132,
        w: 160,
        h: 42,
        tip: "Finds the item even with typos and dialect spelling.",
      },
      {
        id: "router",
        label: "Query router",
        sub: "item / warehouse",
        icon: "switch",
        x: 135,
        y: 200,
        w: 170,
        h: 40,
        router: true,
        tip: "Sends each request to the right table.",
      },
      {
        id: "reply",
        label: "Reply on WhatsApp",
        sub: "same chat",
        icon: "whatsapp",
        x: 16,
        y: 272,
        w: 150,
        h: 42,
        tip: "The answer lands in the same chat.",
      },
      {
        id: "order",
        label: "Order saved",
        sub: "Supabase",
        icon: "db",
        x: 246,
        y: 272,
        w: 178,
        h: 42,
        tip: "Every order is recorded without typing.",
      },
      {
        id: "excel",
        label: "OneDrive Excel",
        sub: "auto-sync",
        icon: "excel",
        x: 2,
        y: 132,
        w: 124,
        h: 42,
        tip: "Stock updates itself from the sheet the team already uses.",
      },
    ],
    edges: [
      { from: "voice", to: "transcribe" },
      { from: "transcribe", to: "search" },
      { from: "search", to: "router" },
      { from: "router", to: "reply" },
      { from: "router", to: "order" },
      { from: "excel", to: "search", fromPort: "right", toPort: "left" },
    ],
    stages: [
      { nodes: ["voice"], edges: [] },
      { nodes: ["transcribe"], edges: ["voice>transcribe"] },
      { nodes: ["search"], edges: ["transcribe>search"] },
      { nodes: ["router"], edges: ["search>router"] },
      { nodes: ["reply", "order"], edges: ["router>reply", "router>order"] },
      { nodes: ["excel"], edges: ["excel>search"] },
    ],
  },

  "school-management": {
    width: 440,
    height: 332,
    nodes: [
      {
        id: "login",
        label: "Role login",
        sub: "4 guards",
        icon: "auth",
        x: 140,
        y: 6,
        w: 160,
        h: 40,
        tip: "One entry point with a separate login for every role.",
      },
      {
        id: "guard",
        label: "Role router",
        sub: "multi-auth",
        icon: "switch",
        x: 140,
        y: 68,
        w: 160,
        h: 40,
        router: true,
        tip: "Each role opens only its own dashboard, nothing more.",
      },
      {
        id: "admin",
        label: "Admin",
        sub: "dashboard",
        icon: "dashboard",
        x: 6,
        y: 138,
        w: 101,
        h: 42,
        tip: "Sees the whole school in one place.",
      },
      {
        id: "teacher",
        label: "Teacher",
        sub: "dashboard",
        icon: "dashboard",
        x: 115,
        y: 138,
        w: 101,
        h: 42,
        tip: "Attendance, grades and quizzes for their own classes.",
      },
      {
        id: "student",
        label: "Student",
        sub: "dashboard",
        icon: "dashboard",
        x: 224,
        y: 138,
        w: 101,
        h: 42,
        tip: "Exams, fees and lessons in one place.",
      },
      {
        id: "parent",
        label: "Parent",
        sub: "dashboard",
        icon: "dashboard",
        x: 333,
        y: 138,
        w: 101,
        h: 42,
        tip: "Follows the child's progress and fees alone.",
      },
      {
        id: "db",
        label: "Shared database",
        sub: "30+ tables · role-scoped",
        icon: "server",
        x: 110,
        y: 226,
        w: 220,
        h: 42,
        tip: "Every record is tied to the student and to the right role.",
      },
    ],
    edges: [
      { from: "login", to: "guard" },
      { from: "guard", to: "admin" },
      { from: "guard", to: "teacher" },
      { from: "guard", to: "student" },
      { from: "guard", to: "parent" },
      { from: "admin", to: "db" },
      { from: "teacher", to: "db" },
      { from: "student", to: "db" },
      { from: "parent", to: "db" },
    ],
    stages: [
      { nodes: ["login"], edges: [] },
      { nodes: ["guard"], edges: ["login>guard"] },
      {
        nodes: ["admin", "teacher", "student", "parent"],
        edges: ["guard>admin", "guard>teacher", "guard>student", "guard>parent"],
      },
      {
        nodes: ["db"],
        edges: ["admin>db", "teacher>db", "student>db", "parent>db"],
      },
    ],
  },
};
