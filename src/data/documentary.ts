export interface DiagramNodeSpec {
  id: string;
  label: string;
  sublabel?: string;
  x: number; // 0..100
  y: number; // 0..100
  activeSteps: number[]; // step indices where node highlights
}

export interface DiagramEdgeSpec {
  from: string;
  to: string;
  label?: string;
  activeSteps: number[];
}

export interface DocumentaryChapter {
  index: number;
  title: string;
  timestampLabel: string;
  caption: string;
  keyTakeaway: string;
  durationSec: number;
}

export interface DocumentaryEpisode {
  id: string;
  code: string;
  title: string;
  category: "Infrastructure" | "Web" | "AI" | "Security";
  summary: string;
  totalDurationLabel: string;
  nodes: DiagramNodeSpec[];
  edges: DiagramEdgeSpec[];
  chapters: DocumentaryChapter[];
}

export interface PersonalDocumentaryChapter {
  id: string;
  code: string;
  phase: string;
  title: string;
  locationOrContext: string;
  dateLabel: string;
  narration: string;
  signalWord: string;
  routeLink: string;
}

export const DOCUMENTARY_EPISODES: DocumentaryEpisode[] = [
  {
    id: "internet",
    code: "DOC-01",
    title: "How the Internet Works",
    category: "Infrastructure",
    summary: "Packets, DNS discovery, optical fiber backbones, BGP routing, and browser assembly.",
    totalDurationLabel: "00:40",
    nodes: [
      { id: "dev", label: "Browser", sublabel: "Your Device", x: 12, y: 50, activeSteps: [0, 3] },
      { id: "dns", label: "DNS", sublabel: "Phonebook", x: 35, y: 24, activeSteps: [0] },
      { id: "isp", label: "Routers", sublabel: "ISP & BGP", x: 42, y: 62, activeSteps: [1, 2] },
      { id: "fiber", label: "Subsea Fiber", sublabel: "Light Pulses", x: 65, y: 46, activeSteps: [1, 2] },
      { id: "srv", label: "Origin Server", sublabel: "Data Center", x: 88, y: 50, activeSteps: [2, 3] },
    ],
    edges: [
      { from: "dev", to: "dns", label: "domain?", activeSteps: [0] },
      { from: "dev", to: "isp", label: "packets", activeSteps: [1] },
      { from: "isp", to: "fiber", label: "hop", activeSteps: [1, 2] },
      { from: "fiber", to: "srv", label: "deliver", activeSteps: [2] },
      { from: "srv", to: "dev", label: "response", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Address Discovery (DNS)",
        timestampLabel: "00:00",
        caption: "When you type a domain name, DNS resolves that human label into a routable numeric IP address.",
        keyTakeaway: "Names are for humans; IP addresses are for routers.",
        durationSec: 10,
      },
      {
        index: 1,
        title: "Packet Splitting & Routing",
        timestampLabel: "00:10",
        caption: "Messages are sliced into tiny numbered packets that hop across ISP routers via optical fiber.",
        keyTakeaway: "Different packets can even take different routes to bypass congestion.",
        durationSec: 10,
      },
      {
        index: 2,
        title: "Server Handshake & TLS",
        timestampLabel: "00:20",
        caption: "TCP confirms reliable arrival while TLS negotiates encrypted keys directly with the destination server.",
        keyTakeaway: "Encryption prevents eavesdroppers on intermediate hops from reading data.",
        durationSec: 10,
      },
      {
        index: 3,
        title: "Reassembly in Browser",
        timestampLabel: "00:30",
        caption: "Response packets flow back, reassemble in exact sequence, and render as an interactive page.",
        keyTakeaway: "Every webpage is a coordinated symphony across global hardware in milliseconds.",
        durationSec: 10,
      },
    ],
  },
  {
    id: "website-flow",
    code: "DOC-02",
    title: "How a Website Works (Frontend to Backend)",
    category: "Web",
    summary: "Tracing a single click from React UI through API handlers, databases, and back to pixels.",
    totalDurationLabel: "00:40",
    nodes: [
      { id: "ui", label: "Frontend UI", sublabel: "HTML/CSS/JS", x: 14, y: 50, activeSteps: [0, 3] },
      { id: "cdn", label: "Edge / CDN", sublabel: "Static Assets", x: 36, y: 24, activeSteps: [0] },
      { id: "api", label: "Backend API", sublabel: "Server Logic", x: 54, y: 58, activeSteps: [1, 2] },
      { id: "db", label: "Database", sublabel: "Persistent State", x: 84, y: 58, activeSteps: [2] },
    ],
    edges: [
      { from: "ui", to: "cdn", label: "assets", activeSteps: [0] },
      { from: "ui", to: "api", label: "fetch JSON", activeSteps: [1] },
      { from: "api", to: "db", label: "SQL query", activeSteps: [2] },
      { from: "api", to: "ui", label: "200 OK", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Initial Shell Delivery",
        timestampLabel: "00:00",
        caption: "Edge servers deliver HTML, CSS, and JavaScript bundles so the interface appears rapidly.",
        keyTakeaway: "Fast first paint relies on caching and compact assets.",
        durationSec: 10,
      },
      {
        index: 1,
        title: "User Action & Request",
        timestampLabel: "00:10",
        caption: "Clicking a button triggers validation and sends an authenticated HTTP request to the backend.",
        keyTakeaway: "Never trust client input alone — always validate on the server.",
        durationSec: 10,
      },
      {
        index: 2,
        title: "Business Rules & Persistence",
        timestampLabel: "00:20",
        caption: "The server checks permissions, applies business logic, and reads or writes structured rows in the database.",
        keyTakeaway: "Separation of concerns keeps logic secure and maintainable.",
        durationSec: 10,
      },
      {
        index: 3,
        title: "State Update & Re-Render",
        timestampLabel: "00:30",
        caption: "JSON returns to the frontend, updates reactive state, and smoothly updates only the affected DOM nodes.",
        keyTakeaway: "Frontend paints; backend decides; database remembers.",
        durationSec: 10,
      },
    ],
  },
  {
    id: "apis",
    code: "DOC-03",
    title: "How APIs Communicate",
    category: "Web",
    summary: "Contracts, HTTP verbs, headers, auth tokens, payloads, and status codes.",
    totalDurationLabel: "00:32",
    nodes: [
      { id: "cli", label: "Client App", sublabel: "Web / Mobile", x: 14, y: 50, activeSteps: [0, 3] },
      { id: "gw", label: "API Gateway", sublabel: "Rate Limit / Auth", x: 48, y: 34, activeSteps: [1] },
      { id: "svc", label: "Endpoint", sublabel: "Handler", x: 80, y: 50, activeSteps: [2] },
      { id: "res", label: "Response", sublabel: "JSON + Status", x: 48, y: 74, activeSteps: [3] },
    ],
    edges: [
      { from: "cli", to: "gw", label: "POST + Token", activeSteps: [0, 1] },
      { from: "gw", to: "svc", label: "authorized", activeSteps: [1, 2] },
      { from: "svc", to: "res", label: "serialize", activeSteps: [2, 3] },
      { from: "res", to: "cli", label: "201 Created", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Structured Request",
        timestampLabel: "00:00",
        caption: "A client sends a verb (GET, POST, PATCH), a resource URL, headers, and an optional JSON body.",
        keyTakeaway: "An API is a predictable contract between two programs.",
        durationSec: 8,
      },
      {
        index: 1,
        title: "Gateway Verification",
        timestampLabel: "00:08",
        caption: "The gateway enforces rate limits, CORS, and verifies the caller's token before touching core code.",
        keyTakeaway: "Protecting the boundary prevents abuse and overload.",
        durationSec: 8,
      },
      {
        index: 2,
        title: "Handler Execution",
        timestampLabel: "00:16",
        caption: "The matching endpoint parses parameters, runs domain logic, and prepares a structured payload.",
        keyTakeaway: "Clear schemas prevent silent mismatch bugs.",
        durationSec: 8,
      },
      {
        index: 3,
        title: "Status & Response",
        timestampLabel: "00:24",
        caption: "The API replies with a meaningful status code (200, 400, 404, 500) plus machine-readable JSON.",
        keyTakeaway: "Status codes communicate outcome immediately before reading the body.",
        durationSec: 8,
      },
    ],
  },
  {
    id: "databases",
    code: "DOC-04",
    title: "How Databases Store & Retrieve Information",
    category: "Infrastructure",
    summary: "Write-ahead logs, B-tree indexes, query planners, and durable disk pages.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "q", label: "SQL Query", sublabel: "SELECT / INSERT", x: 14, y: 50, activeSteps: [0] },
      { id: "plan", label: "Query Planner", sublabel: "Cost Model", x: 40, y: 32, activeSteps: [1] },
      { id: "idx", label: "B-Tree Index", sublabel: "Fast Lookup", x: 64, y: 26, activeSteps: [1, 2] },
      { id: "wal", label: "WAL Log", sublabel: "Crash Safety", x: 56, y: 74, activeSteps: [2] },
      { id: "disk", label: "Data Pages", sublabel: "SSD Storage", x: 86, y: 52, activeSteps: [3] },
    ],
    edges: [
      { from: "q", to: "plan", label: "parse", activeSteps: [0, 1] },
      { from: "plan", to: "idx", label: "scan key", activeSteps: [1] },
      { from: "plan", to: "wal", label: "append", activeSteps: [2] },
      { from: "idx", to: "disk", label: "page ptr", activeSteps: [3] },
      { from: "wal", to: "disk", label: "checkpoint", activeSteps: [2, 3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Parsing the Query",
        timestampLabel: "00:00",
        caption: "The database checks SQL syntax, verifies table names, and validates column permissions.",
        keyTakeaway: "Declarative SQL says WHAT you want, not HOW to fetch it.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Planning & Index Lookup",
        timestampLabel: "00:09",
        caption: "Instead of scanning millions of rows, the planner walks a sorted B-tree index in logarithmic steps.",
        keyTakeaway: "Indexes trade extra write cost and space for dramatically faster reads.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Write-Ahead Logging",
        timestampLabel: "00:18",
        caption: "Writes hit an append-only log first so power loss never corrupts committed transactions.",
        keyTakeaway: "Durability comes from sequential logs before random disk writes.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Page Retrieval & Return",
        timestampLabel: "00:27",
        caption: "Exact disk pages load into RAM buffers, filter through MVCC snapshots, and stream rows back.",
        keyTakeaway: "Good schema design and indexing beat raw hardware upgrades.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "machine-learning",
    code: "DOC-05",
    title: "How Machine Learning Works",
    category: "AI",
    summary: "Turning raw examples into features, optimizing loss, evaluating generalization, and predicting.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "data", label: "Dataset", sublabel: "Train / Test Split", x: 14, y: 50, activeSteps: [0] },
      { id: "feat", label: "Features", sublabel: "Clean Vectors", x: 38, y: 34, activeSteps: [0, 1] },
      { id: "fit", label: "Training", sublabel: "Minimize Error", x: 62, y: 50, activeSteps: [1, 2] },
      { id: "eval", label: "Evaluation", sublabel: "Unseen Test Set", x: 86, y: 32, activeSteps: [2] },
      { id: "pred", label: "Inference", sublabel: "New Input", x: 84, y: 74, activeSteps: [3] },
    ],
    edges: [
      { from: "data", to: "feat", label: "prepare", activeSteps: [0] },
      { from: "feat", to: "fit", label: "learn", activeSteps: [1] },
      { from: "fit", to: "eval", label: "score", activeSteps: [2] },
      { from: "fit", to: "pred", label: "deploy", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Data & Splitting",
        timestampLabel: "00:00",
        caption: "Raw examples are cleaned, transformed into numbers, and split so test data stays genuinely unseen.",
        keyTakeaway: "Data quality limits every downstream model ceiling.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Finding Patterns",
        timestampLabel: "00:09",
        caption: "The algorithm adjusts internal parameters repeatedly to reduce the gap between guesses and truth.",
        keyTakeaway: "Training is automated trial-and-error guided by math.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Generalization Check",
        timestampLabel: "00:18",
        caption: "Testing on held-out examples reveals whether the model truly learned or merely memorized.",
        keyTakeaway: "High training accuracy with poor test accuracy signals overfitting.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Real-World Inference",
        timestampLabel: "00:27",
        caption: "Deployed models output probabilities and predictions on fresh data while monitoring for drift.",
        keyTakeaway: "Models require ongoing monitoring as the real world shifts.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "neural-networks",
    code: "DOC-06",
    title: "How Neural Networks Learn",
    category: "AI",
    summary: "Forward propagation, error measurement, backpropagation gradients, and weight updates.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "in", label: "Input Layer", sublabel: "Pixels / Values", x: 14, y: 50, activeSteps: [0] },
      { id: "h1", label: "Hidden Layer 1", sublabel: "Simple Edges", x: 38, y: 36, activeSteps: [0, 1] },
      { id: "h2", label: "Hidden Layer 2", sublabel: "Abstractions", x: 62, y: 36, activeSteps: [1] },
      { id: "out", label: "Output", sublabel: "Prediction", x: 86, y: 50, activeSteps: [1, 2] },
      { id: "bp", label: "Backprop", sublabel: "Gradient Signal", x: 50, y: 76, activeSteps: [2, 3] },
    ],
    edges: [
      { from: "in", to: "h1", label: "weights", activeSteps: [0] },
      { from: "h1", to: "h2", label: "activate", activeSteps: [1] },
      { from: "h2", to: "out", label: "scores", activeSteps: [1] },
      { from: "out", to: "bp", label: "loss", activeSteps: [2] },
      { from: "bp", to: "h1", label: "nudge Δw", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Forward Pass",
        timestampLabel: "00:00",
        caption: "Inputs multiply by learned weights, pass through nonlinear activations, and flow forward.",
        keyTakeaway: "Nonlinearity lets stacked layers model complex shapes.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Layered Representation",
        timestampLabel: "00:09",
        caption: "Early neurons detect basic patterns; deeper neurons combine them into abstract concepts.",
        keyTakeaway: "Depth builds hierarchy automatically from examples.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Measuring Loss",
        timestampLabel: "00:18",
        caption: "A loss function calculates exactly how far off the prediction is from the target answer.",
        keyTakeaway: "Without a differentiable loss, learning has no compass.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Backpropagation Update",
        timestampLabel: "00:27",
        caption: "Calculus routes blame backward through every layer, nudging weights slightly downhill.",
        keyTakeaway: "Millions of tiny nudges accumulate into remarkable capability.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "llms",
    code: "DOC-07",
    title: "How LLMs Generate Responses",
    category: "AI",
    summary: "Tokenization, embeddings, self-attention across context, and autoregressive sampling.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "tok", label: "Tokenizer", sublabel: "Text → IDs", x: 14, y: 50, activeSteps: [0] },
      { id: "emb", label: "Embeddings", sublabel: "Vectors", x: 36, y: 34, activeSteps: [0, 1] },
      { id: "att", label: "Self-Attention", sublabel: "Context Links", x: 58, y: 50, activeSteps: [1, 2] },
      { id: "smp", label: "Logits & Sample", sublabel: "Probabilities", x: 84, y: 50, activeSteps: [2, 3] },
    ],
    edges: [
      { from: "tok", to: "emb", label: "lookup", activeSteps: [0] },
      { from: "emb", to: "att", label: "Q / K / V", activeSteps: [1] },
      { from: "att", to: "smp", label: "predict", activeSteps: [2] },
      { from: "smp", to: "tok", label: "append token", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Tokens & Meaning Vectors",
        timestampLabel: "00:00",
        caption: "Prompts split into sub-word tokens mapped into high-dimensional numeric vectors.",
        keyTakeaway: "LLMs operate on numbers representing relationships, not raw letters.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Attention Mechanism",
        timestampLabel: "00:09",
        caption: "Every token weighs which other tokens in the prompt matter most to clarify meaning.",
        keyTakeaway: "Attention resolves pronouns, intent, and long-range structure.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Probability Distribution",
        timestampLabel: "00:18",
        caption: "Final layers score every token in the vocabulary and sample one based on temperature.",
        keyTakeaway: "Lower temperature favors determinism; higher favors creativity.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Autoregressive Loop",
        timestampLabel: "00:27",
        caption: "The chosen token joins the prompt and the cycle repeats until a stop token appears.",
        keyTakeaway: "Fluent responses emerge one predicted token at a time.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "ai-agents",
    code: "DOC-08",
    title: "How AI Agents Work",
    category: "AI",
    summary: "Goal interpretation, planning loops, tool execution, memory retrieval, and verification.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "goal", label: "User Goal", sublabel: "Task Spec", x: 14, y: 50, activeSteps: [0] },
      { id: "plan", label: "Agent Brain", sublabel: "Plan & Decide", x: 44, y: 40, activeSteps: [0, 1, 3] },
      { id: "tool", label: "Tools / APIs", sublabel: "Read & Act", x: 78, y: 28, activeSteps: [1, 2] },
      { id: "mem", label: "Memory", sublabel: "State / Context", x: 78, y: 72, activeSteps: [2] },
    ],
    edges: [
      { from: "goal", to: "plan", label: "intent", activeSteps: [0] },
      { from: "plan", to: "tool", label: "call", activeSteps: [1] },
      { from: "tool", to: "mem", label: "observe", activeSteps: [2] },
      { from: "mem", to: "plan", label: "reflect", activeSteps: [2, 3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Goal Decomposition",
        timestampLabel: "00:00",
        caption: "Instead of answering once, the agent breaks a complex request into concrete sub-steps.",
        keyTakeaway: "Planning separates chatbots from goal-oriented agents.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Structured Tool Calling",
        timestampLabel: "00:09",
        caption: "The agent emits structured parameters to run search, read files, or call sandboxed APIs.",
        keyTakeaway: "Tools extend reasoning into real verifiable actions.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Observation & Memory",
        timestampLabel: "00:18",
        caption: "Real tool outputs return into context, updating working memory with actual facts or errors.",
        keyTakeaway: "Feedback loops allow self-correction instead of guessing.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Verification & Stop",
        timestampLabel: "00:27",
        caption: "Once acceptance criteria pass — or a human boundary triggers — the agent concludes cleanly.",
        keyTakeaway: "Good guardrails matter as much as strong reasoning.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "multi-agent",
    code: "DOC-09",
    title: "How Multiple AI Agents Collaborate",
    category: "AI",
    summary: "Orchestrators, specialized workers, shared artifacts, critique loops, and convergence.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "coord", label: "Orchestrator", sublabel: "Task Router", x: 50, y: 20, activeSteps: [0, 3] },
      { id: "a1", label: "Researcher", sublabel: "Gather Facts", x: 18, y: 60, activeSteps: [1] },
      { id: "a2", label: "Builder", sublabel: "Create Output", x: 50, y: 74, activeSteps: [1, 2] },
      { id: "a3", label: "Verifier", sublabel: "Audit & Test", x: 82, y: 60, activeSteps: [2, 3] },
    ],
    edges: [
      { from: "coord", to: "a1", label: "brief", activeSteps: [0, 1] },
      { from: "a1", to: "a2", label: "findings", activeSteps: [1] },
      { from: "a2", to: "a3", label: "artifact", activeSteps: [2] },
      { from: "a3", to: "coord", label: "sign-off", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Decomposition & Briefs",
        timestampLabel: "00:00",
        caption: "An orchestrator splits independent work slices and assigns focused briefs to specialized roles.",
        keyTakeaway: "Focused context windows reduce noise and confusion.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Parallel Exploration",
        timestampLabel: "00:09",
        caption: "Research and building agents run concurrently using scoped tools and isolated workspaces.",
        keyTakeaway: "Parallelism compresses multi-hour workflows into minutes.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Adversarial Verification",
        timestampLabel: "00:18",
        caption: "A separate verifier agent checks outputs against criteria, catching mistakes its creator missed.",
        keyTakeaway: "Separating author and reviewer improves reliability.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Synthesis & Delivery",
        timestampLabel: "00:27",
        caption: "The orchestrator merges verified work, resolves conflicts, and delivers one coherent result.",
        keyTakeaway: "Clear interfaces keep multi-agent teams predictable.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "cloud-infra",
    code: "DOC-10",
    title: "How Cloud Infrastructure Works",
    category: "Infrastructure",
    summary: "Regions, load balancers, autoscaling containers, object stores, and observability.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "usr", label: "Global Users", sublabel: "Multi-Region", x: 12, y: 50, activeSteps: [0] },
      { id: "edge", label: "CDN / Edge", sublabel: "Nearest PoP", x: 34, y: 34, activeSteps: [0, 1] },
      { id: "lb", label: "Load Balancer", sublabel: "Health Checks", x: 56, y: 50, activeSteps: [1, 2] },
      { id: "pod", label: "Compute Fleet", sublabel: "Auto-Scale", x: 82, y: 34, activeSteps: [2] },
      { id: "obs", label: "Telemetry", sublabel: "Logs & Alerts", x: 82, y: 74, activeSteps: [3] },
    ],
    edges: [
      { from: "usr", to: "edge", label: "HTTPS", activeSteps: [0] },
      { from: "edge", to: "lb", label: "cache miss", activeSteps: [1] },
      { from: "lb", to: "pod", label: "balance", activeSteps: [2] },
      { from: "pod", to: "obs", label: "traces", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Edge Offload",
        timestampLabel: "00:00",
        caption: "Requests land at the nearest regional PoP where cached assets resolve immediately.",
        keyTakeaway: "Distance equals latency — serve static data near the user.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Smart Load Balancing",
        timestampLabel: "00:09",
        caption: "Dynamic traffic routes evenly across healthy servers while skipping degraded instances.",
        keyTakeaway: "Redundancy turns hardware crashes into non-events.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Elastic Scaling",
        timestampLabel: "00:18",
        caption: "Traffic spikes spawn extra containers automatically and shrink back down when quiet.",
        keyTakeaway: "Pay for the capacity actually needed, not peak guesswork.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Continuous Telemetry",
        timestampLabel: "00:27",
        caption: "Metrics, structured logs, and traces pinpoint bottlenecks before users notice outages.",
        keyTakeaway: "You cannot reliably operate what you cannot observe.",
        durationSec: 9,
      },
    ],
  },
  {
    id: "cybersecurity",
    code: "DOC-11",
    title: "How Cybersecurity Protects Systems",
    category: "Security",
    summary: "Defense-in-depth layers: encryption, identity, firewalls, sandboxing, and monitoring.",
    totalDurationLabel: "00:36",
    nodes: [
      { id: "trf", label: "Incoming Traffic", sublabel: "Untrusted Net", x: 12, y: 50, activeSteps: [0] },
      { id: "waf", label: "WAF & TLS", sublabel: "Edge Filter", x: 34, y: 36, activeSteps: [0, 1] },
      { id: "iam", label: "Identity (IAM)", sublabel: "Least Privilege", x: 58, y: 36, activeSteps: [1, 2] },
      { id: "app", label: "Isolated App", sublabel: "Sanitized Input", x: 84, y: 50, activeSteps: [2] },
      { id: "soc", label: "Audit & Alert", sublabel: "Anomaly Watch", x: 58, y: 76, activeSteps: [3] },
    ],
    edges: [
      { from: "trf", to: "waf", label: "inspect", activeSteps: [0] },
      { from: "waf", to: "iam", label: "encrypted", activeSteps: [1] },
      { from: "iam", to: "app", label: "scoped", activeSteps: [2] },
      { from: "app", to: "soc", label: "audit log", activeSteps: [3] },
    ],
    chapters: [
      {
        index: 0,
        title: "Perimeter Inspection",
        timestampLabel: "00:00",
        caption: "Firewalls and TLS strip malformed probes, block bot floods, and encrypt bytes in flight.",
        keyTakeaway: "Never rely on a single wall — layer defenses.",
        durationSec: 9,
      },
      {
        index: 1,
        title: "Zero-Trust Identity",
        timestampLabel: "00:09",
        caption: "Every request proves who it is and receives only the narrowest permission required.",
        keyTakeaway: "Least privilege contains blast radius if a credential leaks.",
        durationSec: 9,
      },
      {
        index: 2,
        title: "Secure Code & Isolation",
        timestampLabel: "00:18",
        caption: "Parameterized queries, output escaping, and sandboxes neutralize injection payloads.",
        keyTakeaway: "Assume all external input is hostile until validated.",
        durationSec: 9,
      },
      {
        index: 3,
        title: "Detection & Response",
        timestampLabel: "00:27",
        caption: "Audit logs highlight unusual spikes so defenders rotate secrets and patch swiftly.",
        keyTakeaway: "Security is a continuous process, never a one-time checklist.",
        durationSec: 9,
      },
    ],
  },
];

export const PERSONAL_DOCUMENTARY_CHAPTERS: PersonalDocumentaryChapter[] = [
  {
    id: "p-01",
    code: "CH-01",
    phase: "EDUCATION // FOUNDATION",
    title: "KLE Society's School, Gadag",
    locationOrContext: "School Education — Gadag",
    dateLabel: "[Verified Years]",
    narration:
      "Every technical path starts with curiosity and discipline. School education in Gadag laid the foundation for learning how things work.",
    signalWord: "ORIGIN",
    routeLink: "/education",
  },
  {
    id: "p-02",
    code: "CH-02",
    phase: "EDUCATION // EXPANSION",
    title: "Columbia Composite PU College",
    locationOrContext: "11th & 12th — Bangalore",
    dateLabel: "[Verified Years]",
    narration:
      "Stepping into Bangalore for pre-university studies brought broader exposure, independence, and a sharper sense of direction.",
    signalWord: "HORIZON",
    routeLink: "/education",
  },
  {
    id: "p-03",
    code: "CH-03",
    phase: "EDUCATION // COMPUTING",
    title: "KLE JT BCA, Gadag",
    locationOrContext: "Bachelor of Computer Applications",
    dateLabel: "[Verified Start Year] — Present",
    narration:
      "Pursuing BCA opened the door to structured computing, software engineering, AI curiosity, and practical digital building.",
    signalWord: "COMPUTE",
    routeLink: "/education",
  },
  {
    id: "p-04",
    code: "CH-04",
    phase: "EXPERIENCE // DESIGN",
    title: "Startup UI/UX Role",
    locationOrContext: "First Year of BCA",
    dateLabel: "[Verified Dates]",
    narration:
      "Working in a UI/UX role for a startup during the very first year of BCA translated theory into real product design workflows and collaboration.",
    signalWord: "DESIGN",
    routeLink: "/experience",
  },
  {
    id: "p-05",
    code: "CH-05",
    phase: "EXPERIENCE // BUILD",
    title: "Websites for Local Businesses",
    locationOrContext: "Practical Development Experience",
    dateLabel: "[Verified Project Dates]",
    narration:
      "Planning, crafting, and implementing websites for local businesses turned technical curiosity into tangible, usable digital tools.",
    signalWord: "BUILD",
    routeLink: "/experience",
  },
  {
    id: "p-06",
    code: "CH-06",
    phase: "VOICE // EMPOWERMENT",
    title: "Her Unfiltered — Guest Speaker",
    locationOrContext: "KLE BCA PCJC for Girls",
    dateLabel: "[Verified Event Date]",
    narration:
      "Standing as a guest speaker for Her Unfiltered centered on women empowerment, honest expression, confidence, and public speaking.",
    signalWord: "VOICE",
    routeLink: "/speaking",
  },
  {
    id: "p-07",
    code: "CH-07",
    phase: "LEADERSHIP // PROGRESSION",
    title: "Rotaractor → ISD → Secretary",
    locationOrContext: "Rotaract Leadership Timeline",
    dateLabel: "[Verified Years]",
    narration:
      "Progressing from Rotaractor to International Service Director and Secretary deepened coordination, communication, and organisational stewardship.",
    signalWord: "LEAD",
    routeLink: "/leadership",
  },
];
