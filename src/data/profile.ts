export type ProficiencyStage =
  | "Learning"
  | "Practising"
  | "Building"
  | "Experienced";

export interface PersonalSkillItem {
  name: string;
  domain: string;
  stage: ProficiencyStage;
  note: string;
  verified: boolean;
}

export interface ExperienceWorkflowStep {
  phase: string;
  title: string;
  summary: string;
  status: "core" | "placeholder";
}

export interface LocalWebProjectSlot {
  id: string;
  businessName: string;
  category: string;
  statusLabel: string;
  summary: string;
  stackPlaceholders: string[];
  deliverables: string[];
  liveUrlPlaceholder: string;
  screenshotLabel: string;
}

export interface LeadershipRole {
  order: string;
  role: string;
  shortTitle: string;
  yearLabel: string;
  isCurrentCandidate?: boolean;
  focusLine: string;
  responsibilities: string[];
  growthAreas: string[];
  photoSlotLabel: string;
  isPlaceholder: boolean;
}

export interface EducationMilestone {
  order: string;
  institution: string;
  location: string;
  stage: string;
  dateLabel: string;
  description: string;
  highlights: string[];
  code: string;
}

export const IDENTITY = {
  brand: "SWATI GRH3",
  handle: "swati.grh3",
  tagline: "Learning how things work. Building what could work better.",
  summary:
    "An emerging technologist, curious builder, and creative mind exploring software engineering, AI systems, product design, and creative technology.",
  currentEducation: "BCA Student at KLE JT BCA, Gadag",
  location: "Gadag, Karnataka, India",
  interests: [
    "Software Engineering",
    "Full-Stack Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Agentic Systems",
    "Emerging Technologies",
    "Product Design",
    "Entrepreneurship",
    "Creative Technology",
  ],
  integrityNotice:
    "Zero fabricated data policy: unverified dates, company names, metrics, photos, and project deliverables are explicitly marked as editable placeholders.",
};

export const UIUX_EXPERIENCE = {
  roleTitle: "UI/UX Design Role",
  context: "Early Professional Experience — Startup (1st Year of BCA)",
  companyPlaceholder: "[Company / Startup Name — To Be Added]",
  datePlaceholder: "[Start Month / Year] — [End Month / Year]",
  projectPlaceholder: "[Product / Project Name & Scope — To Be Added]",
  deliverablesPlaceholder: [
    "[Verified Deliverable 01 — e.g. user flow / wireframe set]",
    "[Verified Deliverable 02 — e.g. interactive prototype link]",
    "[Verified Deliverable 03 — e.g. UI screen kit / design notes]",
  ],
  toolsNote:
    "[Tools Used — Add only confirmed tools used during this role, e.g. Figma / Pen & Paper / FigJam]",
  summary:
    "During the first year of BCA, I worked in a UI/UX role for a startup — gaining early exposure to turning ideas into structured user experiences and collaborating within a real product workflow.",
  workflow: [
    {
      phase: "01",
      title: "User Research",
      summary:
        "Exploring user needs, problem framing, and context before jumping into screen layouts. [Add specific research methods used]",
      status: "placeholder",
    },
    {
      phase: "02",
      title: "Wireframing",
      summary:
        "Structuring information architecture, user flows, and low-fidelity layout blueprints. [Add wireframe count or screens if verified]",
      status: "placeholder",
    },
    {
      phase: "03",
      title: "Prototyping",
      summary:
        "Connecting screens into clickable walkthroughs to test flow logic and interaction clarity. [Attach real prototype link]",
      status: "placeholder",
    },
    {
      phase: "04",
      title: "Interface Design",
      summary:
        "Crafting visual hierarchy, typography, spacing, and reusable interface elements. [Attach actual screenshots]",
      status: "placeholder",
    },
    {
      phase: "05",
      title: "Collaboration",
      summary:
        "Working alongside startup stakeholders to iterate on feedback and align design intent with product goals. [Add team context]",
      status: "placeholder",
    },
  ] satisfies ExperienceWorkflowStep[],
};

export const LOCAL_WEB_DEV = {
  title: "Website Development for Local Businesses",
  context: "Practical Development Experience",
  summary:
    "Hands-on experience building websites for local businesses — translating real-world business needs into accessible, working web experiences.",
  capabilitiesNote:
    "Toggle or confirm each phase below based on what was actually part of each individual client build.",
  phases: [
    {
      id: "planning",
      label: "Website Planning",
      detail: "Clarifying business goals, target audience, page structure, and content flow.",
    },
    {
      id: "interface",
      label: "Interface Development",
      detail: "Building clean page sections, navigation, and brand-aligned visual components.",
    },
    {
      id: "responsive",
      label: "Responsive Design",
      detail: "Adapting layouts cleanly across mobile phones, tablets, and desktop screens.",
    },
    {
      id: "frontend",
      label: "Frontend Implementation",
      detail: "Writing interactive UI code, forms, states, and client-side behavior.",
    },
    {
      id: "backend",
      label: "Backend Integration",
      detail: "Connecting server routes, databases, or third-party services where required.",
    },
    {
      id: "deployment",
      label: "Deployment",
      detail: "Publishing builds to hosting environments, domains, and verifying live access.",
    },
  ],
  projectSlots: [
    {
      id: "slot-01",
      businessName: "[Local Business Name — Slot 01]",
      category: "[Industry / Business Type]",
      statusLabel: "AWAITING VERIFIED DETAILS",
      summary:
        "Reserved slot for a real local business website. Replace with actual scope, problem solved, and confirmed features only.",
      stackPlaceholders: ["[Frontend Stack]", "[Styling / UI]", "[Hosting / Backend if used]"],
      deliverables: ["[Confirm: Planning]", "[Confirm: Responsive UI]", "[Confirm: Deployment]"],
      liveUrlPlaceholder: "[Verified Live URL]",
      screenshotLabel: "DROP REAL SCREENSHOT // 16:9",
    },
    {
      id: "slot-02",
      businessName: "[Local Business Name — Slot 02]",
      category: "[Industry / Business Type]",
      statusLabel: "AWAITING VERIFIED DETAILS",
      summary:
        "Reserved slot for an additional local business website. Add real screenshots, business name, and exact technologies used.",
      stackPlaceholders: ["[Frontend Stack]", "[Backend if applicable]", "[Deployment Platform]"],
      deliverables: ["[Confirm: Interface Dev]", "[Confirm: Frontend]", "[Confirm: Live Handover]"],
      liveUrlPlaceholder: "[Verified Live URL]",
      screenshotLabel: "DROP REAL SCREENSHOT // 16:9",
    },
  ] satisfies LocalWebProjectSlot[],
};

export const HER_UNFILTERED = {
  eventTitle: "Her Unfiltered",
  role: "Guest Speaker",
  venue: "KLE BCA PCJC for Girls",
  theme: "Women Empowerment & Conversations Relevant to Girls and Women",
  classification: "Independent Speaking Engagement (Not a Rotaract Project)",
  datePlaceholder: "[Verified Event Date]",
  audiencePlaceholder: "[Audience Size — Add only if verified]",
  quotePlaceholder: "[Add an authentic quote or key takeaway from your talk]",
  summary:
    "Invited as a guest speaker at KLE BCA PCJC for girls for 'Her Unfiltered' — a dedicated space focused on women empowerment and honest conversations relevant to girls and women.",
  pillars: [
    {
      code: "SPK-01",
      title: "Communication",
      detail:
        "Translating personal perspective and meaningful ideas clearly in front of a live audience.",
    },
    {
      code: "SPK-02",
      title: "Confidence",
      detail:
        "Stepping onto the platform to speak authentically without filtering out real questions and experiences.",
    },
    {
      code: "SPK-03",
      title: "Expression",
      detail:
        "Creating room for honest dialogue around topics that matter deeply to young women.",
    },
    {
      code: "SPK-04",
      title: "Empowerment",
      detail:
        "Encouraging agency, self-belief, and supportive community dialogue among peers.",
    },
    {
      code: "SPK-05",
      title: "Public Speaking",
      detail:
        "Structuring a live session, holding audience attention, and engaging thoughtfully with listeners.",
    },
  ],
  mediaSlots: [
    "Stage / Speaking Photograph — [Replace with actual photo]",
    "Event Poster / Invitation — [Replace with actual asset]",
    "Audience / Group Frame — [Replace with actual photo]",
  ],
};

export const ROTARACT_TIMELINE: LeadershipRole[] = [
  {
    order: "01",
    role: "Rotaractor",
    shortTitle: "ROTARACTOR",
    yearLabel: "[Verified Year]",
    focusLine: "Foundation — Stepping into community, coordination, and collaborative service.",
    responsibilities: [
      "[Add verified responsibilities held as a Rotaractor]",
      "[Add confirmed meetings, participation, or team coordination notes]",
    ],
    growthAreas: [
      "Teamwork & Active Participation",
      "Cross-Member Coordination",
      "Foundational Organisational Habits",
    ],
    photoSlotLabel: "PHOTO SLOT 01 — ROTARACTOR",
    isPlaceholder: true,
  },
  {
    order: "02",
    role: "International Service Director (ISD)",
    shortTitle: "ISD",
    yearLabel: "[Verified Year]",
    focusLine: "Direction — Expanding perspective, coordination scope, and cross-club communication.",
    responsibilities: [
      "[Add verified responsibilities as International Service Director]",
      "[Add confirmed initiatives or coordination details only if verified]",
    ],
    growthAreas: [
      "Director-Level Leadership",
      "Structured Communication",
      "Cross-Team Planning & Alignment",
    ],
    photoSlotLabel: "PHOTO SLOT 02 — ISD",
    isPlaceholder: true,
  },
  {
    order: "03",
    role: "Secretary",
    shortTitle: "SECRETARY",
    yearLabel: "[Verified Year / Current Role]",
    isCurrentCandidate: true,
    focusLine: "Stewardship — Organisational clarity, operational documentation, and leadership support.",
    responsibilities: [
      "[Add verified Secretary duties — e.g. documentation, agendas, coordination]",
      "[Add confirmed administrative and communication responsibilities]",
    ],
    growthAreas: [
      "Executive Communication",
      "Organisational Governance",
      "Documentation & Follow-Through",
    ],
    photoSlotLabel: "PHOTO SLOT 03 — SECRETARY",
    isPlaceholder: true,
  },
];

export const EDUCATION_TIMELINE: EducationMilestone[] = [
  {
    order: "01",
    code: "EDU-SCH",
    institution: "KLE Society's School",
    location: "Gadag, Karnataka",
    stage: "School Education",
    dateLabel: "[Verified Years]",
    description:
      "Foundational school education in Gadag — building core academic discipline, curiosity, and early communication habits.",
    highlights: [
      "Location: Gadag",
      "Stage: School Education",
      "[Add verified stream/board/milestones if desired]",
    ],
  },
  {
    order: "02",
    code: "EDU-PUC",
    institution: "Columbia Composite PU College",
    location: "Bangalore, Karnataka",
    stage: "Pre-University (11th & 12th)",
    dateLabel: "[Verified Years]",
    description:
      "Pre-university studies in Bangalore across 11th and 12th grade — expanding perspective in a new city environment before returning to technology studies.",
    highlights: [
      "Location: Bangalore",
      "Stage: 11th and 12th",
      "[Add verified stream/combination — e.g. Science / Commerce]",
    ],
  },
  {
    order: "03",
    code: "EDU-BCA",
    institution: "KLE JT BCA",
    location: "Gadag, Karnataka",
    stage: "Bachelor of Computer Applications (BCA)",
    dateLabel: "[Verified Start Year] — Present",
    description:
      "Current undergraduate degree focused on computing, programming, software development, and emerging technology exploration — alongside early UI/UX work, local web builds, speaking, and Rotaract leadership.",
    highlights: [
      "Status: Current Education",
      "Degree: Bachelor of Computer Applications",
      "1st Year Milestone: Early Startup UI/UX Role",
    ],
  },
];

/**
 * MY TECHNICAL PROFILE
 * Strictly separated from the Global Technology Universe.
 * Only reflects technologies grounded in SWATI's confirmed context or clearly marked
 * as awaiting confirmation so zero proficiency is ever fabricated.
 */
export const MY_TECHNICAL_PROFILE: PersonalSkillItem[] = [
  {
    name: "UI/UX Design Workflow",
    domain: "Product & Interface",
    stage: "Practising",
    note: "Applied during 1st-year BCA startup UI/UX role (research, wireframing, prototyping, interface design).",
    verified: true,
  },
  {
    name: "Responsive Web Development",
    domain: "Frontend & Web",
    stage: "Building",
    note: "Applied while building practical websites for local businesses.",
    verified: true,
  },
  {
    name: "Frontend Implementation",
    domain: "Frontend & Web",
    stage: "Building",
    note: "Building interactive web interfaces and layouts. [Confirm exact frameworks/languages]",
    verified: true,
  },
  {
    name: "Website Planning & Structure",
    domain: "Product & Web",
    stage: "Practising",
    note: "Translating local business needs into structured web pages and user flows.",
    verified: true,
  },
  {
    name: "Programming & CS Foundations",
    domain: "Computer Science",
    stage: "Learning",
    note: "Ongoing BCA coursework at KLE JT BCA, Gadag. [Add specific languages you have practised]",
    verified: true,
  },
  {
    name: "Full-Stack Architecture",
    domain: "Software Engineering",
    stage: "Learning",
    note: "Active area of curiosity and exploration alongside local website work.",
    verified: true,
  },
  {
    name: "AI, ML & Agentic Systems",
    domain: "Emerging Tech",
    stage: "Learning",
    note: "Core personal interest area — exploring concepts without overclaiming production mastery.",
    verified: true,
  },
  {
    name: "Public Speaking & Communication",
    domain: "Leadership & Expression",
    stage: "Experienced",
    note: "Demonstrated as Guest Speaker at Her Unfiltered (KLE BCA PCJC for girls) and Rotaract roles.",
    verified: true,
  },
  {
    name: "[Add Confirmed Language / Tool]",
    domain: "Editable Slot",
    stage: "Learning",
    note: "Add exact programming languages, databases, or design tools (e.g. Figma, HTML/CSS, JS, Python, Git) only once confirmed.",
    verified: false,
  },
];
