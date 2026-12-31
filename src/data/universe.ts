export type UniverseCluster =
  | "Core Systems"
  | "Web & Product"
  | "AI & Data"
  | "Cloud & Infra"
  | "Security & Trust"
  | "Physical & Spatial"
  | "Frontier Tech";

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number; // 0..100 SVG percent
  y: number; // 0..100 SVG percent
  layer: "input" | "core" | "data" | "output";
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface TechDomain {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  cluster: UniverseCluster;
  summary: string;
  explanation: string;
  applications: string[];
  examples: string[];
  learningPath: string[];
  relatedSlugs: string[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  accent: "cyan" | "amber" | "coral";
  orbitRadius: number;
}

export const UNIVERSE_CLUSTERS: UniverseCluster[] = [
  "Core Systems",
  "Web & Product",
  "AI & Data",
  "Cloud & Infra",
  "Security & Trust",
  "Physical & Spatial",
  "Frontier Tech",
];

function makeLinearFlow(
  steps: Array<[string, string, ArchNode["layer"]]>,
  edgeLabels: string[] = []
): { nodes: ArchNode[]; edges: ArchEdge[] } {
  const spacing = steps.length > 1 ? 76 / (steps.length - 1) : 0;
  const nodes: ArchNode[] = steps.map(([label, sublabel, layer], i) => ({
    id: `n${i}`,
    label,
    sublabel,
    x: 12 + i * spacing,
    y: i % 2 === 0 ? 42 : 58,
    layer,
  }));
  const edges: ArchEdge[] = steps.slice(0, -1).map((_, i) => ({
    from: `n${i}`,
    to: `n${i + 1}`,
    label: edgeLabels[i],
  }));
  return { nodes, edges };
}

export const TECH_UNIVERSE: TechDomain[] = [
  {
    slug: "programming-cs",
    code: "TU-01",
    title: "Programming & Computer Science",
    shortTitle: "CS Core",
    cluster: "Core Systems",
    summary: "Algorithms, data structures, compilers, memory models, and computational thinking.",
    explanation:
      "Programming and computer science form the bedrock of all software systems. Rather than memorizing syntax, CS focuses on how information is represented, transformed, stored, and computed efficiently under real time and memory constraints.",
    applications: [
      "Algorithmic problem solving and performance optimization",
      "Language runtimes, compilers, and interpreters",
      "Operating system schedulers and memory management",
      "Developer tools, parsers, and static analyzers",
    ],
    examples: ["C / C++", "Rust", "Python", "TypeScript", "Java", "Data Structures & Algorithms"],
    learningPath: [
      "Master control flow, functions, recursion, and clean modular code",
      "Study arrays, hash maps, trees, graphs, and Big-O complexity",
      "Understand stack vs. heap memory, concurrency, and OS processes",
      "Build small interpreters, CLI tools, or schedulers from scratch",
    ],
    relatedSlugs: ["system-design", "databases", "backend-engineering", "quantum-computing"],
    accent: "cyan",
    orbitRadius: 3.1,
    ...makeLinearFlow(
      [
        ["Source Code", "Human Logic", "input"],
        ["Parser / AST", "Syntax Tree", "core"],
        ["Compiler / VM", "IR & Bytecode", "core"],
        ["CPU & Memory", "Execution", "output"],
      ],
      ["tokenize", "optimize", "execute"]
    ),
  },
  {
    slug: "frontend-engineering",
    code: "TU-02",
    title: "Frontend Engineering",
    shortTitle: "Frontend",
    cluster: "Web & Product",
    summary: "Interactive browser interfaces, state management, accessibility, and rendering performance.",
    explanation:
      "Frontend engineering translates product design and live data into responsive, accessible, 60fps experiences directly inside the browser. It bridges visual craft with DOM mechanics, network caching, and client state architecture.",
    applications: [
      "Single-page and hybrid server-rendered web apps",
      "Design systems and reusable component libraries",
      "Interactive data visualizations and creative WebGL canvases",
      "Accessible, responsive multi-device experiences",
    ],
    examples: ["HTML / CSS / JS", "React", "Next.js", "TypeScript", "Tailwind CSS", "WebGL / Three.js"],
    learningPath: [
      "Semantic HTML, CSS layout (Flexbox/Grid), and responsive accessibility",
      "Modern JavaScript/TypeScript, async fetch, and browser DOM APIs",
      "Component frameworks, state patterns, routing, and caching",
      "Performance profiling, motion choreography, and testing",
    ],
    relatedSlugs: ["ui-ux-product", "full-stack-architecture", "backend-engineering", "ar-vr-xr"],
    accent: "cyan",
    orbitRadius: 3.5,
    ...makeLinearFlow(
      [
        ["User Input", "Events & Nav", "input"],
        ["State Store", "Reactive Data", "core"],
        ["Virtual DOM", "Diff & Layout", "data"],
        ["GPU Paint", "60fps Pixels", "output"],
      ],
      ["dispatch", "reconcile", "composite"]
    ),
  },
  {
    slug: "backend-engineering",
    code: "TU-03",
    title: "Backend Engineering",
    shortTitle: "Backend",
    cluster: "Web & Product",
    summary: "APIs, business logic, authentication, queues, and resilient server workloads.",
    explanation:
      "Backend engineering powers the hidden machinery behind digital products. It enforces security rules, executes domain logic, coordinates databases and queues, and exposes stable API contracts to web, mobile, and machine clients.",
    applications: [
      "REST, GraphQL, and gRPC service APIs",
      "Authentication, authorization, and session handling",
      "Background jobs, webhooks, and event-driven pipelines",
      "Payment, notification, and integration gateways",
    ],
    examples: ["Node.js", "Python (FastAPI)", "Go", "Java Spring", "PostgreSQL", "Redis"],
    learningPath: [
      "Understand HTTP methods, status codes, headers, and REST design",
      "Build authenticated CRUD APIs with input validation and error handling",
      "Introduce caching, queues, rate limiting, and structured logging",
      "Practice testing, observability, and graceful failure recovery",
    ],
    relatedSlugs: ["databases", "full-stack-architecture", "networking-protocols", "system-design"],
    accent: "cyan",
    orbitRadius: 3.7,
    ...makeLinearFlow(
      [
        ["HTTP Request", "Client Payload", "input"],
        ["Auth & Guard", "JWT / RBAC", "core"],
        ["Service Logic", "Domain Rules", "core"],
        ["DB & Queue", "Persist / Emit", "data"],
      ],
      ["verify", "route", "commit"]
    ),
  },
  {
    slug: "full-stack-architecture",
    code: "TU-04",
    title: "Full-Stack Architecture",
    shortTitle: "Full-Stack",
    cluster: "Web & Product",
    summary: "End-to-end coherence across UI, API boundaries, schemas, deployment, and telemetry.",
    explanation:
      "Full-stack architecture connects frontend experiences, server logic, persistence layers, and deployment workflows into one maintainable system. Great full-stack engineering optimizes data boundaries, type safety, and feedback loops.",
    applications: [
      "End-to-end product web applications and SaaS platforms",
      "Server-driven rendering with streaming and edge caching",
      "Shared type contracts and schema validation across layers",
      "Observability from browser click to database query",
    ],
    examples: ["Next.js App Router", "tRPC / OpenAPI", "Prisma / Drizzle", "PostgreSQL", "Vercel / Docker"],
    learningPath: [
      "Build a complete CRUD app from database schema to deployed UI",
      "Learn SSR, SSG, streaming, and cache invalidation strategies",
      "Establish end-to-end validation, auth sessions, and migrations",
      "Monitor errors, latency, and security headers in production",
    ],
    relatedSlugs: ["frontend-engineering", "backend-engineering", "cloud-computing", "devops-platform"],
    accent: "cyan",
    orbitRadius: 3.9,
    ...makeLinearFlow(
      [
        ["Browser UI", "RSC + Client", "input"],
        ["Edge / API", "Typed Contract", "core"],
        ["Business Layer", "Auth & Rules", "core"],
        ["Storage + CDN", "Cache & DB", "output"],
      ],
      ["request", "validate", "persist"]
    ),
  },
  {
    slug: "mobile-development",
    code: "TU-05",
    title: "Mobile Development",
    shortTitle: "Mobile",
    cluster: "Web & Product",
    summary: "Native and cross-platform experiences for phones, wearables, and offline-first workflows.",
    explanation:
      "Mobile engineering designs software for constrained screens, intermittent networks, battery budgets, and rich device sensors. It spans native ecosystems and cross-platform frameworks focused on fluid touch ergonomics.",
    applications: [
      "Consumer apps with gesture-driven navigation",
      "Offline-first field and local-business tools",
      "Push notifications, biometrics, GPS, and camera integration",
      "Wearable companion experiences",
    ],
    examples: ["React Native", "Flutter", "Swift / SwiftUI", "Kotlin / Jetpack Compose", "SQLite"],
    learningPath: [
      "Learn mobile navigation patterns and touch-first UX guidelines",
      "Pick a native or cross-platform framework and build simple lists/forms",
      "Implement offline storage, caching, and network retry logic",
      "Package, profile memory/battery, and understand app store releases",
    ],
    relatedSlugs: ["frontend-engineering", "ui-ux-product", "edge-computing", "iot-embedded"],
    accent: "cyan",
    orbitRadius: 4.1,
    ...makeLinearFlow(
      [
        ["Touch UI", "Native Shell", "input"],
        ["Bridge / Engine", "App Logic", "core"],
        ["Local Store", "Offline Sync", "data"],
        ["Device APIs", "Push / Sensors", "output"],
      ],
      ["gesture", "sync", "hardware"]
    ),
  },
  {
    slug: "ai-generative-ai",
    code: "TU-06",
    title: "AI & Generative AI",
    shortTitle: "GenAI",
    cluster: "AI & Data",
    summary: "Foundation models synthesizing text, code, images, audio, and structured reasoning.",
    explanation:
      "Generative AI shifts software from rigid rule execution toward probabilistic content synthesis and reasoning. Models trained on vast patterns produce language, visuals, audio, and structured outputs guided by prompts and context.",
    applications: [
      "Writing, summarization, and coding copilots",
      "Image, audio, and motion asset generation",
      "Synthetic data creation and design ideation",
      "Adaptive conversational interfaces",
    ],
    examples: ["Transformer Models", "Diffusion Models", "Prompt Engineering", "Structured Outputs", "Evaluation Suites"],
    learningPath: [
      "Understand tokens, probabilities, embeddings, and context windows",
      "Learn prompt structuring, few-shot guidance, and JSON output schemas",
      "Build small API-powered prototypes with strict error handling",
      "Study hallucinations, safety guardrails, and systematic evaluation",
    ],
    relatedSlugs: ["ml-deep-learning", "llms-multimodal", "agentic-ai", "rag-vector-db"],
    accent: "amber",
    orbitRadius: 4.3,
    ...makeLinearFlow(
      [
        ["Prompt + Context", "Instructions", "input"],
        ["Foundation Model", "Latent Space", "core"],
        ["Safety & Guard", "Validation", "data"],
        ["Generated Asset", "Text / Media", "output"],
      ],
      ["encode", "sample", "verify"]
    ),
  },
  {
    slug: "ml-deep-learning",
    code: "TU-07",
    title: "Machine Learning & Deep Learning",
    shortTitle: "ML / DL",
    cluster: "AI & Data",
    summary: "Statistical learning, neural networks, backpropagation, and representation discovery.",
    explanation:
      "Machine learning trains algorithms to discover predictive patterns directly from data rather than hand-coded rules. Deep learning stacks neural layers capable of learning hierarchical representations across vision, audio, and language.",
    applications: [
      "Classification, regression, and anomaly detection",
      "Computer vision for detection and segmentation",
      "Speech recognition and recommendation engines",
      "Time-series forecasting and personalization",
    ],
    examples: ["PyTorch", "scikit-learn", "CNNs", "Transformers", "Gradient Descent", "Loss Functions"],
    learningPath: [
      "Review linear algebra, probability, derivatives, and Python data tools",
      "Train classical ML models (trees, logistic regression, clustering)",
      "Implement simple neural networks and backpropagation in PyTorch",
      "Study regularization, overfitting, metrics, and dataset bias",
    ],
    relatedSlugs: ["data-science", "ai-generative-ai", "llms-multimodal", "mlops-ai-infra"],
    accent: "amber",
    orbitRadius: 4.6,
    ...makeLinearFlow(
      [
        ["Labeled Data", "Features", "input"],
        ["Neural Layers", "Forward Pass", "core"],
        ["Loss Function", "Error Signal", "data"],
        ["Backprop Step", "Weight Update", "output"],
      ],
      ["feed", "score", "adjust"]
    ),
  },
  {
    slug: "llms-multimodal",
    code: "TU-08",
    title: "LLMs & Multimodal Models",
    shortTitle: "LLMs",
    cluster: "AI & Data",
    summary: "Large language models combining text, vision, audio, and tool tokens in unified attention.",
    explanation:
      "Large Language Models predict next tokens using self-attention across long contexts. Multimodal variants project images, video frames, and audio waveforms into shared embedding spaces so one model can reason across senses.",
    applications: [
      "Document understanding combining layout and prose",
      "Codebase reasoning and multi-file synthesis",
      "Voice assistants with real-time audio comprehension",
      "Visual inspection and accessible image descriptions",
    ],
    examples: ["Attention Mechanism", "Vision-Language Models", "Fine-Tuning (LoRA)", "Quantization", "KV Caching"],
    learningPath: [
      "Study tokenization and the Transformer self-attention equation",
      "Experiment with temperature, top-p, system prompts, and multimodal inputs",
      "Compare API inference vs. quantized open-weight local models",
      "Explore parameter-efficient fine-tuning (LoRA) and eval benchmarks",
    ],
    relatedSlugs: ["ai-generative-ai", "rag-vector-db", "agentic-ai", "mlops-ai-infra"],
    accent: "amber",
    orbitRadius: 4.8,
    ...makeLinearFlow(
      [
        ["Text / Vision", "Tokenizers", "input"],
        ["Self-Attention", "Context Mix", "core"],
        ["FFN Layers", "Reasoning", "core"],
        ["Decode Loop", "Next Token", "output"],
      ],
      ["embed", "attend", "sample"]
    ),
  },
  {
    slug: "agentic-ai",
    code: "TU-09",
    title: "Agentic AI & Multi-Agent Orchestration",
    shortTitle: "Agentic AI",
    cluster: "AI & Data",
    summary: "Autonomous goal-directed loops using planning, tools, memory, and multi-agent coordination.",
    explanation:
      "Agentic AI turns passive language models into active problem solvers. An agent iteratively observes its environment, plans next steps, calls structured tools or APIs, inspects results, and collaborates with specialized peer agents to complete complex tasks.",
    applications: [
      "Software engineering assistants that edit, run, and test code",
      "Research orchestrators synthesizing multi-source findings",
      "Workflow automation across tickets, docs, and databases",
      "Role-specialized multi-agent review and verification pipelines",
    ],
    examples: ["Tool Calling", "MCP (Model Context Protocol)", "ReAct Loops", "State Graphs", "Human-in-the-Loop"],
    learningPath: [
      "Start with deterministic tool-calling loops around one LLM",
      "Add structured memory, retry policies, and strict output schemas",
      "Build a two-agent handoff (planner + verifier) with clear stop conditions",
      "Focus heavily on sandboxing, permissions, tracing, and evals",
    ],
    relatedSlugs: ["llms-multimodal", "rag-vector-db", "mlops-ai-infra", "cybersecurity"],
    accent: "amber",
    orbitRadius: 5.0,
    ...makeLinearFlow(
      [
        ["Goal Spec", "User Intent", "input"],
        ["Planner Loop", "Subtask Graph", "core"],
        ["Tool & MCP", "Action / Read", "data"],
        ["Verify & Memory", "Final State", "output"],
      ],
      ["plan", "invoke", "reflect"]
    ),
  },
  {
    slug: "rag-vector-db",
    code: "TU-10",
    title: "RAG & Vector Databases",
    shortTitle: "RAG / Vectors",
    cluster: "AI & Data",
    summary: "Grounding AI responses in private, fresh knowledge via embeddings and semantic retrieval.",
    explanation:
      "Retrieval-Augmented Generation (RAG) pairs LLMs with live external memory. Documents are chunked, turned into dense numerical vectors, indexed for fast similarity search, and injected into prompts to reduce hallucinations and cite sources.",
    applications: [
      "Internal knowledge bases with source citations",
      "Semantic product and documentation search",
      "Personal study assistants grounded in verified notes",
      "Hybrid keyword + vector enterprise retrieval",
    ],
    examples: ["pgvector", "Qdrant", "Pinecone", "Embeddings", "HNSW Indexes", "Rerankers"],
    learningPath: [
      "Understand vector embeddings and cosine similarity math",
      "Build a chunking and indexing pipeline over markdown files",
      "Combine BM25 keyword search with vector search (hybrid retrieval)",
      "Measure retrieval precision, recall, and answer faithfulness",
    ],
    relatedSlugs: ["llms-multimodal", "databases", "agentic-ai", "data-science"],
    accent: "amber",
    orbitRadius: 5.2,
    ...makeLinearFlow(
      [
        ["Documents", "Chunk & Clean", "input"],
        ["Embed Model", "Dense Vectors", "core"],
        ["Vector Index", "Top-K Search", "data"],
        ["Grounded LLM", "Cited Answer", "output"],
      ],
      ["vectorize", "retrieve", "augment"]
    ),
  },
  {
    slug: "data-science",
    code: "TU-11",
    title: "Data Science & Data Engineering",
    shortTitle: "Data Eng",
    cluster: "AI & Data",
    summary: "ETL pipelines, data warehousing, statistical insight, and analytics engineering.",
    explanation:
      "Data engineering constructs reliable highways that collect, validate, transform, and store raw events. Data science analyzes those clean datasets using statistics, experimentation, and visualization to guide human decisions.",
    applications: [
      "Event ingestion and ETL/ELT transformation pipelines",
      "Product analytics, cohort tracking, and A/B testing",
      "Feature stores powering ML training pipelines",
      "Executive dashboards and anomaly alerts",
    ],
    examples: ["Python", "SQL", "dbt", "Apache Airflow", "Pandas / Polars", "DuckDB"],
    learningPath: [
      "Get fluent in SQL joins, window functions, and aggregation",
      "Learn Python data wrangling, cleaning, and exploratory visualization",
      "Understand dimensional modeling (facts, dimensions) and ETL orchestration",
      "Study hypothesis testing, correlation vs. causation, and data quality",
    ],
    relatedSlugs: ["databases", "big-data-distributed", "ml-deep-learning", "cloud-computing"],
    accent: "amber",
    orbitRadius: 5.4,
    ...makeLinearFlow(
      [
        ["Raw Sources", "Logs / Events", "input"],
        ["ETL Pipeline", "Clean & Model", "core"],
        ["Warehouse", "Parquet / SQL", "data"],
        ["BI & Models", "Insights", "output"],
      ],
      ["ingest", "transform", "analyze"]
    ),
  },
  {
    slug: "big-data-distributed",
    code: "TU-12",
    title: "Big Data & Distributed Computing",
    shortTitle: "Big Data",
    cluster: "AI & Data",
    summary: "Sharding, stream processing, and parallel computation across clusters of machines.",
    explanation:
      "When data exceeds one computer's RAM, disk, or CPU, distributed computing splits work across coordinated clusters. It addresses partitioning, fault tolerance, streaming backpressure, and consistency trade-offs.",
    applications: [
      "Real-time clickstream and telemetry ingestion",
      "Large-scale log aggregation and search indexing",
      "Batch training and transformation over petabytes",
      "Distributed fraud detection pipelines",
    ],
    examples: ["Apache Kafka", "Apache Spark", "Flink", "Parquet / Iceberg", "MapReduce"],
    learningPath: [
      "Learn partitioning, replication, and streaming vs. batch trade-offs",
      "Experiment with message brokers and consumer groups",
      "Write simple distributed dataframe jobs on sample large files",
      "Study backpressure, checkpoints, and exactly-once semantics",
    ],
    relatedSlugs: ["system-design", "data-science", "cloud-computing", "databases"],
    accent: "amber",
    orbitRadius: 5.6,
    ...makeLinearFlow(
      [
        ["Event Firehose", "Producers", "input"],
        ["Broker Log", "Kafka Topics", "data"],
        ["Cluster Jobs", "Spark / Flink", "core"],
        ["Data Lake", "Iceberg Tables", "output"],
      ],
      ["stream", "partition", "sink"]
    ),
  },
  {
    slug: "cloud-computing",
    code: "TU-13",
    title: "Cloud Computing",
    shortTitle: "Cloud",
    cluster: "Cloud & Infra",
    summary: "On-demand compute, storage, serverless platforms, networking, and managed services.",
    explanation:
      "Cloud computing abstracts physical data centers into programmable APIs. Teams provision virtual machines, containers, serverless functions, object storage, and global CDNs dynamically based on real demand.",
    applications: [
      "Elastic web and API hosting across global regions",
      "Serverless functions and event-driven automation",
      "Managed relational databases and object storage",
      "Disaster recovery and multi-region failover",
    ],
    examples: ["AWS", "Google Cloud", "Azure", "Cloudflare", "Serverless", "Object Storage (S3)"],
    learningPath: [
      "Understand compute (VM, container, serverless), storage, and IAM basics",
      "Deploy a static frontend plus a managed API and database",
      "Learn VPC networking, DNS records, TLS certificates, and CDNs",
      "Practice cost awareness, least-privilege IAM, and backups",
    ],
    relatedSlugs: ["devops-platform", "networking-protocols", "edge-computing", "full-stack-architecture"],
    accent: "cyan",
    orbitRadius: 5.8,
    ...makeLinearFlow(
      [
        ["Global DNS", "Anycast Edge", "input"],
        ["Load Balancer", "TLS & Route", "core"],
        ["Compute Pool", "VMs / Serverless", "core"],
        ["Managed Data", "DB & S3 Blob", "data"],
      ],
      ["resolve", "distribute", "read/write"]
    ),
  },
  {
    slug: "devops-platform",
    code: "TU-14",
    title: "DevOps, CI/CD & Platform Engineering",
    shortTitle: "DevOps",
    cluster: "Cloud & Infra",
    summary: "Automated builds, containers, infrastructure-as-code, observability, and developer velocity.",
    explanation:
      "DevOps and platform engineering bridge writing code and running it reliably. Through containers, declarative infrastructure, automated tests, and telemetry pipelines, teams ship frequent changes safely.",
    applications: [
      "Continuous integration testing and preview environments",
      "Container orchestration and rolling zero-downtime deploys",
      "Infrastructure as Code (IaC) reproducible environments",
      "Metrics, distributed tracing, and incident alerting",
    ],
    examples: ["GitHub Actions", "Docker", "Kubernetes", "Terraform", "Prometheus", "OpenTelemetry"],
    learningPath: [
      "Master Git workflows, Linux shell basics, and environment variables",
      "Containerize an application with a clean multi-stage Dockerfile",
      "Automate lint, test, and deploy steps in CI pipelines",
      "Explore declarative infra, health checks, and observability dashboards",
    ],
    relatedSlugs: ["cloud-computing", "cybersecurity", "mlops-ai-infra", "full-stack-architecture"],
    accent: "cyan",
    orbitRadius: 6.0,
    ...makeLinearFlow(
      [
        ["Git Commit", "Pull Request", "input"],
        ["CI Pipeline", "Lint & Test", "core"],
        ["Container Reg", "Signed Image", "data"],
        ["Prod Cluster", "Rollout & Trace", "output"],
      ],
      ["trigger", "publish", "deploy"]
    ),
  },
  {
    slug: "cybersecurity",
    code: "TU-15",
    title: "Cybersecurity & Ethical Hacking",
    shortTitle: "Security",
    cluster: "Security & Trust",
    summary: "Threat modeling, cryptography, zero-trust architecture, and defensive auditing.",
    explanation:
      "Cybersecurity protects confidentiality, integrity, and availability of digital systems. Ethical security research proactively uncovers misconfigurations, injection flaws, and trust boundary violations so defenders can harden systems.",
    applications: [
      "Web application security reviews (OWASP Top 10)",
      "Identity protection, MFA, passkeys, and zero-trust access",
      "Encryption in transit (TLS) and at rest",
      "Incident detection, forensics, and penetration testing",
    ],
    examples: ["OWASP", "TLS / PKI", "OAuth 2.0", "SAST / DAST", "WAF", "CTF Labs"],
    learningPath: [
      "Study networking fundamentals, HTTP, cookies, CORS, and auth flows",
      "Learn common vulnerabilities (XSS, SQLi, CSRF, SSRF) and mitigations",
      "Practice legally on sanctioned sandbox labs (e.g. CTFs, WebGoat)",
      "Understand cryptography primitives, threat modeling, and least privilege",
    ],
    relatedSlugs: ["networking-protocols", "blockchain-web3", "backend-engineering", "cloud-computing"],
    accent: "coral",
    orbitRadius: 6.2,
    ...makeLinearFlow(
      [
        ["Attack Surface", "Entry Points", "input"],
        ["Threat Model", "Risk Scoring", "core"],
        ["Defense Stack", "WAF / Auth / TLS", "core"],
        ["Audit & SOC", "Detect & Respond", "output"],
      ],
      ["map", "harden", "monitor"]
    ),
  },
  {
    slug: "blockchain-web3",
    code: "TU-16",
    title: "Blockchain & Web3",
    shortTitle: "Web3",
    cluster: "Security & Trust",
    summary: "Distributed ledgers, consensus protocols, smart contracts, and cryptographic verifiability.",
    explanation:
      "Blockchains replace single central databases with append-only ledgers synchronized across independent peers through consensus rules and cryptographic signatures. Smart contracts encode deterministic logic verifiable by participants.",
    applications: [
      "Programmable settlement and tokenized ownership",
      "Tamper-evident audit logs and supply provenance",
      "Decentralized identity credentials",
      "Zero-knowledge proofs for privacy-preserving verification",
    ],
    examples: ["Ethereum", "Solidity", "Proof of Stake", "Zero-Knowledge Proofs", "Layer 2 Rollups"],
    learningPath: [
      "Learn cryptographic hashes, public-key signatures, and Merkle trees",
      "Understand how distributed consensus prevents double-spending",
      "Write simple smart contracts on local testnets with security audits in mind",
      "Critically evaluate when a decentralized ledger adds real value vs. a normal DB",
    ],
    relatedSlugs: ["cybersecurity", "system-design", "networking-protocols", "databases"],
    accent: "coral",
    orbitRadius: 6.4,
    ...makeLinearFlow(
      [
        ["Signed Tx", "Wallet Key", "input"],
        ["Mempool", "Peer Gossip", "core"],
        ["Consensus", "Block Verify", "core"],
        ["Immutable State", "Ledger Commit", "data"],
      ],
      ["sign", "propagate", "finalize"]
    ),
  },
  {
    slug: "robotics-automation",
    code: "TU-17",
    title: "Robotics & Automation",
    shortTitle: "Robotics",
    cluster: "Physical & Spatial",
    summary: "Perception, kinematics, control loops, and autonomous physical actuation.",
    explanation:
      "Robotics unites mechanical engineering, electronics, computer vision, and control theory so machines can sense real environments, plan safe trajectories, and execute physical actions reliably.",
    applications: [
      "Warehouse logistics and autonomous mobile robots",
      "Precision manufacturing arms and inspection drones",
      "Agricultural monitoring and assistive devices",
      "Physical AI combining VLAs with robotic control",
    ],
    examples: ["ROS 2", "SLAM", "PID Control", "Inverse Kinematics", "Lidar / Depth Cameras"],
    learningPath: [
      "Explore basic electronics, microcontrollers, and feedback control (PID)",
      "Learn coordinate frames, kinematics, and sensor fusion concepts",
      "Simulate robots inside software sandboxes before hardware deployment",
      "Combine computer vision detection with safe motion planning",
    ],
    relatedSlugs: ["iot-embedded", "ml-deep-learning", "edge-computing", "emerging-tech"],
    accent: "amber",
    orbitRadius: 6.6,
    ...makeLinearFlow(
      [
        ["Sensors", "Lidar / IMU", "input"],
        ["Perception", "SLAM & Vision", "core"],
        ["Motion Plan", "Path Control", "core"],
        ["Actuators", "Physical Move", "output"],
      ],
      ["sample", "localize", "command"]
    ),
  },
  {
    slug: "iot-embedded",
    code: "TU-18",
    title: "IoT & Embedded Systems",
    shortTitle: "IoT",
    cluster: "Physical & Spatial",
    summary: "Microcontrollers, firmware, low-power wireless telemetry, and connected hardware.",
    explanation:
      "Embedded systems run deterministic software directly on constrained microcontrollers inside everyday appliances, vehicles, and sensors. IoT connects those nodes securely to local gateways and cloud analytics.",
    applications: [
      "Smart agriculture moisture and climate sensing",
      "Energy monitoring and predictive maintenance",
      "Health wearables and environmental stations",
      "Home and industrial automation",
    ],
    examples: ["ESP32 / Arduino", "STM32", "MQTT", "BLE / LoRaWAN", "Embedded C / Rust"],
    learningPath: [
      "Blink LEDs and read analog/digital sensors on a starter board",
      "Learn serial protocols (I2C, SPI, UART) and interrupt timers",
      "Stream telemetry safely over MQTT with TLS and OTA updates",
      "Optimize battery sleep cycles and hardware security",
    ],
    relatedSlugs: ["robotics-automation", "edge-computing", "networking-protocols", "cybersecurity"],
    accent: "cyan",
    orbitRadius: 6.8,
    ...makeLinearFlow(
      [
        ["Field Sensor", "GPIO / ADC", "input"],
        ["MCU Firmware", "Filter & Pack", "core"],
        ["Wireless Link", "MQTT / LoRa", "data"],
        ["Cloud Twin", "Alerts & UI", "output"],
      ],
      ["read", "transmit", "ingest"]
    ),
  },
  {
    slug: "ar-vr-xr",
    code: "TU-19",
    title: "AR, VR, XR & Spatial Computing",
    shortTitle: "Spatial XR",
    cluster: "Physical & Spatial",
    summary: "3D environments, head/hand tracking, spatial interfaces, and mixed-reality storytelling.",
    explanation:
      "Spatial computing moves software off flat rectangles into three-dimensional rooms. Combining real-time 3D rendering, low-latency sensor tracking, and spatial audio, XR unlocks immersive education, design, and simulation.",
    applications: [
      "Architectural walkthroughs and industrial digital twins",
      "Medical, aviation, and lab training simulations",
      "Interactive museum storytelling and WebXR experiences",
      "Hands-free repair overlays and collaborative workspaces",
    ],
    examples: ["WebXR", "Three.js", "OpenXR", "Unity", "Unreal Engine", "Gaussian Splatting"],
    learningPath: [
      "Learn 3D vectors, matrices, lighting, shaders, and scene graphs",
      "Build browser-based 3D interactions with Three.js / React Three Fiber",
      "Study comfort, frame-rate budgets (90Hz+), and spatial ergonomics",
      "Experiment with hand tracking and anchor persistence in OpenXR",
    ],
    relatedSlugs: ["game-development", "frontend-engineering", "ui-ux-product", "emerging-tech"],
    accent: "cyan",
    orbitRadius: 7.0,
    ...makeLinearFlow(
      [
        ["Head / Hand", "6-DoF Track", "input"],
        ["Spatial Anchor", "World Mesh", "core"],
        ["3D Renderer", "Stereo Shaders", "core"],
        ["Optic Display", "Low-Latency XR", "output"],
      ],
      ["track", "project", "present"]
    ),
  },
  {
    slug: "game-development",
    code: "TU-20",
    title: "Game Development",
    shortTitle: "Game Dev",
    cluster: "Physical & Spatial",
    summary: "Real-time simulation loops, physics engines, shaders, audio, and interactive storytelling.",
    explanation:
      "Game engineering pushes hardware to simulate rich interactive worlds every 16 milliseconds. It blends systems programming, math, art direction, physics, AI behaviors, and netcode into cohesive player experiences.",
    applications: [
      "Entertainment titles across PC, console, mobile, and web",
      "Interactive simulations and serious educational worlds",
      "Real-time visualization and cinematic virtual production",
      "Procedural world generation tools",
    ],
    examples: ["Godot", "Unity", "Unreal Engine", "GLSL / HLSL Shaders", "ECS Architecture", "Physics Engines"],
    learningPath: [
      "Build tiny classic arcade mechanics to internalize the game loop",
      "Learn vector math, collision detection, sprites/3D rigs, and audio cues",
      "Explore shaders, particle systems, and state machines for enemy AI",
      "Profile frame times and ship small playable prototypes",
    ],
    relatedSlugs: ["ar-vr-xr", "programming-cs", "frontend-engineering", "ui-ux-product"],
    accent: "cyan",
    orbitRadius: 7.2,
    ...makeLinearFlow(
      [
        ["Player Input", "Poll Frame", "input"],
        ["Sim & Physics", "Fixed Timestep", "core"],
        ["AI & Audio", "World Rules", "data"],
        ["Shader Pass", "Frame Buffer", "output"],
      ],
      ["step", "update", "render"]
    ),
  },
  {
    slug: "databases",
    code: "TU-21",
    title: "Databases & Database Architecture",
    shortTitle: "Databases",
    cluster: "Core Systems",
    summary: "Relational schemas, B-trees, LSM trees, ACID transactions, indexing, and replication.",
    explanation:
      "Databases persist state safely across crashes and concurrent writers. Understanding storage engines, indexes, query planners, and consistency levels turns mysterious slow apps into predictable high-throughput systems.",
    applications: [
      "Transactional business ledgers and user systems",
      "Document, key-value, graph, and time-series workloads",
      "Full-text and semantic hybrid search engines",
      "Analytics warehouses and OLAP cubes",
    ],
    examples: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "ClickHouse"],
    learningPath: [
      "Master SQL modeling, normalization, foreign keys, and constraints",
      "Inspect query plans (EXPLAIN) and learn B-tree vs. hash indexes",
      "Understand ACID properties, isolation levels, and deadlocks",
      "Study replication, sharding, WAL logs, and backup restoration",
    ],
    relatedSlugs: ["backend-engineering", "system-design", "rag-vector-db", "data-science"],
    accent: "cyan",
    orbitRadius: 7.4,
    ...makeLinearFlow(
      [
        ["SQL / Query", "Client Wire", "input"],
        ["Query Planner", "Cost Optimizer", "core"],
        ["Lock & WAL", "ACID Log", "data"],
        ["Storage Engine", "B-Tree / Disk", "output"],
      ],
      ["parse", "schedule", "flush"]
    ),
  },
  {
    slug: "networking-protocols",
    code: "TU-22",
    title: "Networking & Communication Protocols",
    shortTitle: "Networking",
    cluster: "Core Systems",
    summary: "Packets, DNS, TCP/UDP, TLS, HTTP/3, WebSockets, and global routing mechanics.",
    explanation:
      "Every API call, video stream, and multiplayer frame travels through layered network protocols. Networking describes how independent machines discover addresses, establish encrypted channels, and recover from dropped packets.",
    applications: [
      "High-speed web delivery and global CDN routing",
      "Real-time voice, video, and collaborative cursors (WebRTC)",
      "Secure service meshes and zero-trust tunnels",
      "Low-latency IoT and telemetry links",
    ],
    examples: ["TCP / IP", "DNS", "HTTP/3 (QUIC)", "TLS 1.3", "WebSockets", "WebRTC"],
    learningPath: [
      "Trace a URL request from DNS lookup through TCP/TLS to HTTP response",
      "Inspect real traffic using browser DevTools and packet concepts",
      "Compare REST polling, SSE, WebSockets, and WebRTC",
      "Learn IP addressing, NAT, firewalls, and reverse proxies",
    ],
    relatedSlugs: ["backend-engineering", "cloud-computing", "cybersecurity", "system-design"],
    accent: "cyan",
    orbitRadius: 7.6,
    ...makeLinearFlow(
      [
        ["DNS Lookup", "IP Resolve", "input"],
        ["TCP / QUIC", "Handshake", "core"],
        ["TLS 1.3", "Encrypted Pipe", "core"],
        ["App Layer", "HTTP / WS", "output"],
      ],
      ["connect", "encrypt", "stream"]
    ),
  },
  {
    slug: "system-design",
    code: "TU-23",
    title: "System Design & Distributed Systems",
    shortTitle: "System Design",
    cluster: "Core Systems",
    summary: "Scalability trade-offs, consensus, caching, queues, rate limiting, and fault isolation.",
    explanation:
      "System design orchestrates components under real-world failure, latency, and scale constraints. There are rarely absolute right answers — only disciplined trade-offs across consistency, availability, cost, and simplicity.",
    applications: [
      "High-traffic notification, feed, and chat platforms",
      "Global ticketing, booking, and payment flows",
      "Multi-tenant SaaS isolation and rate-limiting layers",
      "Fault-tolerant job schedulers and search systems",
    ],
    examples: ["CAP Theorem", "Consistent Hashing", "Circuit Breakers", "Idempotency", "CQRS", "Raft"],
    learningPath: [
      "Start with single-server architecture, vertical scaling, and caching",
      "Add load balancers, read replicas, async queues, and object storage",
      "Study failure modes: retries with backoff, thundering herds, splits",
      "Practice diagramming trade-offs clearly before reaching for complexity",
    ],
    relatedSlugs: ["backend-engineering", "databases", "big-data-distributed", "cloud-computing"],
    accent: "cyan",
    orbitRadius: 7.8,
    ...makeLinearFlow(
      [
        ["Edge & RL", "Rate Limit", "input"],
        ["API Gateway", "Route / Shard", "core"],
        ["Async Queue", "Decouple Load", "data"],
        ["Replicated DB", "HA Storage", "output"],
      ],
      ["shield", "buffer", "persist"]
    ),
  },
  {
    slug: "ui-ux-product",
    code: "TU-24",
    title: "UI/UX & Product Engineering",
    shortTitle: "UI/UX Product",
    cluster: "Web & Product",
    summary: "Research, information architecture, interaction craft, typography, and design-to-code systems.",
    explanation:
      "Product engineering unites human empathy with technical precision. It spans user research, flow clarity, visual systems, micro-interactions, and accessibility — ensuring software solves meaningful problems effortlessly.",
    applications: [
      "End-to-end product discovery and clickable prototypes",
      "Tokenized design systems bridging Figma and CSS",
      "Usability testing, accessibility audits, and onboarding clarity",
      "Creative motion choreography and editorial storytelling",
    ],
    examples: ["User Research", "Wireframing", "Prototyping", "Design Tokens", "WCAG Accessibility", "Motion UI"],
    learningPath: [
      "Practice decomposing existing apps for hierarchy, friction, and flow",
      "Sketch low-fidelity wireframes before styling colors or shadows",
      "Master typography scales, spacing rhythm, contrast, and responsive states",
      "Translate design tokens directly into accessible frontend components",
    ],
    relatedSlugs: ["frontend-engineering", "mobile-development", "ar-vr-xr", "full-stack-architecture"],
    accent: "cyan",
    orbitRadius: 8.0,
    ...makeLinearFlow(
      [
        ["Research", "User Context", "input"],
        ["Wireframe", "Info Flow", "core"],
        ["Prototype", "Test & Iterate", "data"],
        ["Design System", "Shipped UI", "output"],
      ],
      ["frame", "validate", "encode"]
    ),
  },
  {
    slug: "quantum-computing",
    code: "TU-25",
    title: "Quantum Computing",
    shortTitle: "Quantum",
    cluster: "Frontier Tech",
    summary: "Qubits, superposition, entanglement, quantum gates, and post-quantum cryptography.",
    explanation:
      "Quantum computing manipulates physical quantum states to explore certain probability spaces fundamentally differently than classical bits. It holds promise for molecular simulation, optimization research, and reshaping cryptography.",
    applications: [
      "Chemistry and materials discovery simulations",
      "Optimization and sampling research algorithms",
      "Post-quantum cryptographic migration planning",
      "Quantum key distribution experiments",
    ],
    examples: ["Qubits", "Quantum Gates", "Grover / Shor", "Qiskit", "Error Correction", "PQC (ML-KEM)"],
    learningPath: [
      "Review complex numbers, vectors, and matrix multiplication",
      "Understand classical bits vs. Bloch sphere qubits and entanglement",
      "Run tiny quantum circuits inside browser or Python simulators",
      "Follow progress in error correction and post-quantum security standards",
    ],
    relatedSlugs: ["programming-cs", "cybersecurity", "emerging-tech", "ml-deep-learning"],
    accent: "amber",
    orbitRadius: 8.2,
    ...makeLinearFlow(
      [
        ["Classical Prep", "Init State", "input"],
        ["Hadamard", "Superposition", "core"],
        ["Entangle", "Gate Circuit", "core"],
        ["Measurement", "Collapse Bit", "output"],
      ],
      ["prepare", "interfere", "readout"]
    ),
  },
  {
    slug: "edge-computing",
    code: "TU-26",
    title: "Edge Computing",
    shortTitle: "Edge",
    cluster: "Cloud & Infra",
    summary: "Running compute, caching, and lightweight AI close to users and physical sensors.",
    explanation:
      "Edge computing pushes logic outward from distant central clouds to regional network PoPs, local gateways, or on-device silicon — slashing latency, lowering bandwidth costs, and maintaining operation even when disconnected.",
    applications: [
      "Global sub-50ms routing, auth checks, and personalization",
      "On-device vision and voice inference without cloud round-trips",
      "Factory and retail local compute resilience",
      "Smart city traffic and environmental processing",
    ],
    examples: ["Edge Workers", "WebAssembly (WASM)", "CDN PoPs", "ONNX Runtime", "Local-First Sync"],
    learningPath: [
      "Compare central cloud latency vs. edge PoP execution",
      "Build lightweight stateless workers with caching headers",
      "Explore WebAssembly and compact quantized models for browsers/devices",
      "Learn eventual consistency patterns for local-first apps",
    ],
    relatedSlugs: ["cloud-computing", "iot-embedded", "mobile-development", "networking-protocols"],
    accent: "cyan",
    orbitRadius: 8.4,
    ...makeLinearFlow(
      [
        ["Local Device", "Instant Input", "input"],
        ["Edge PoP", "WASM / Cache", "core"],
        ["Local AI", "Low Latency", "data"],
        ["Origin Sync", "Async Backup", "output"],
      ],
      ["route", "process", "replicate"]
    ),
  },
  {
    slug: "mlops-ai-infra",
    code: "TU-27",
    title: "MLOps & AI Infrastructure",
    shortTitle: "MLOps",
    cluster: "Cloud & Infra",
    summary: "GPU clusters, model serving, quantization, tracing, drift detection, and eval pipelines.",
    explanation:
      "MLOps industrializes AI systems beyond research notebooks. It manages reproducible datasets, GPU scheduling, low-latency model serving, cost controls, automated evaluations, and production drift monitoring.",
    applications: [
      "High-throughput LLM and vision inference servers",
      "Automated dataset versioning and fine-tuning jobs",
      "Latency, token-cost, and hallucination observability",
      "Safe canary rollouts for updated models and prompts",
    ],
    examples: ["vLLM", "CUDA / GPUs", "MLflow", "Weights & Biases", "Ray", "Eval Harnesses"],
    learningPath: [
      "Version datasets, code, and experiment metrics reproducibly",
      "Package inference behind containerized APIs with health checks",
      "Understand batching, GPU memory limits, quantization, and KV caches",
      "Build automated evaluation suites before deploying model changes",
    ],
    relatedSlugs: ["ml-deep-learning", "devops-platform", "llms-multimodal", "agentic-ai"],
    accent: "amber",
    orbitRadius: 8.6,
    ...makeLinearFlow(
      [
        ["Versioned Data", "Lineage", "input"],
        ["Train Cluster", "GPU Jobs", "core"],
        ["Eval & Reg", "Quality Gate", "data"],
        ["Serving Fleet", "vLLM & Trace", "output"],
      ],
      ["train", "benchmark", "serve"]
    ),
  },
  {
    slug: "emerging-tech",
    code: "TU-28",
    title: "Emerging Technologies",
    shortTitle: "Emerging",
    cluster: "Frontier Tech",
    summary: "Bio-computing, brain-computer interfaces, photonic chips, world models, and new paradigms.",
    explanation:
      "Emerging technologies explore early-stage scientific and engineering breakthroughs before they mature into mainstream toolchains. Studying them sharpens long-term curiosity and helps distinguish real physics from hype cycles.",
    applications: [
      "Brain-computer interfaces for assistive communication",
      "Synthetic biology and AI-accelerated protein design",
      "Neuromorphic and photonic ultra-efficient compute",
      "Spatial world models and digital twins",
    ],
    examples: ["BCI Systems", "Photonic Compute", "World Models", "Bio-AI", "Neuromorphic Chips", "WebAssembly GC"],
    learningPath: [
      "Track primary research papers rather than only viral headlines",
      "Ask what physical bottleneck each new paradigm genuinely solves",
      "Connect emerging ideas back to core CS, physics, and ethics",
      "Experiment with early SDKs and simulators cautiously",
    ],
    relatedSlugs: ["quantum-computing", "robotics-automation", "ar-vr-xr", "ai-generative-ai"],
    accent: "amber",
    orbitRadius: 8.8,
    ...makeLinearFlow(
      [
        ["Lab Discovery", "Physics / Bio", "input"],
        ["Prototype HW", "Early Spec", "core"],
        ["Open Tooling", "Dev Adoption", "data"],
        ["Real Impact", "Applied Scale", "output"],
      ],
      ["prove", "standardize", "deploy"]
    ),
  },
];

export function getDomainBySlug(slug: string): TechDomain | undefined {
  return TECH_UNIVERSE.find((d) => d.slug === slug);
}
