export interface OsRoute {
  path: string;
  code: string;
  label: string;
  shortLabel: string;
  description: string;
  shortcut?: string;
  category: "core" | "dossier" | "knowledge" | "media";
}

export const OS_ROUTES: OsRoute[] = [
  {
    path: "/",
    code: "00",
    label: "Command Centre",
    shortLabel: "CORE",
    description: "Main digital identity hub, orbital telemetry core, and system launcher.",
    shortcut: "Alt+1",
    category: "core",
  },
  {
    path: "/experience",
    code: "01",
    label: "Experience Dossier",
    shortLabel: "EXPERIENCE",
    description: "Early UI/UX startup role and practical website development for local businesses.",
    shortcut: "Alt+2",
    category: "dossier",
  },
  {
    path: "/speaking",
    code: "02",
    label: "Her Unfiltered",
    shortLabel: "SPEAKING",
    description: "Guest speaking engagement at KLE BCA PCJC for girls focused on women empowerment.",
    shortcut: "Alt+3",
    category: "dossier",
  },
  {
    path: "/leadership",
    code: "03",
    label: "Rotaract Leadership",
    shortLabel: "LEADERSHIP",
    description: "Role progression from Rotaractor to International Service Director to Secretary.",
    shortcut: "Alt+4",
    category: "dossier",
  },
  {
    path: "/education",
    code: "04",
    label: "Education Matrix",
    shortLabel: "EDUCATION",
    description: "Academic progression across Gadag and Bangalore up to BCA at KLE JT BCA.",
    shortcut: "Alt+5",
    category: "dossier",
  },
  {
    path: "/universe",
    code: "05",
    label: "Technology Universe",
    shortLabel: "UNIVERSE",
    description: "Dual system: personal technical profile and 28-domain global technology knowledge map.",
    shortcut: "Alt+6",
    category: "knowledge",
  },
  {
    path: "/documentary",
    code: "06",
    label: "Documentary Studio",
    shortLabel: "DOCS",
    description: "Interactive animated explainers for 11 engineering concepts and personal timeline.",
    shortcut: "Alt+7",
    category: "media",
  },
  {
    path: "/terminal",
    code: "07",
    label: "System Terminal",
    shortLabel: "CLI",
    description: "Full-screen interactive command-line shell with real working OS commands.",
    shortcut: "`",
    category: "core",
  },
  {
    path: "/connect",
    code: "08",
    label: "Connect & Socials",
    shortLabel: "CONNECT",
    description: "Verified social presence, live GitHub repositories, and server-verified contact form.",
    shortcut: "Alt+8",
    category: "core",
  },
];
