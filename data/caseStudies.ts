import type { CaseStudy } from "../lib/types";

export const caseStudies: Record<string, CaseStudy> = {
  "lifelink-blood-network": {
    slug: "lifelink-blood-network",
    overview: [
      "LifeLink is an academic local demonstration for donor, blood-bank, hospital and platform-administration workflows. Its documented operational path runs from appointment and donation through screening, inventory, emergency request, reservation, dispatch and delivery.",
      "The repository describes a Java 21 / Spring Boot backend with server-side role and organization checks, a React 19 client, MongoDB 7 replica-set storage, authenticated STOMP notifications, audit records and Docker-based local orchestration. The project’s own guidance says allocation suggestions are advisory.",
    ],
    architecture: `React 19 / TypeScript client
  → REST + authenticated WebSocket / STOMP
Spring Boot 4.2 / Java 21 modular monolith
  → domain services + server-side organization scope
MongoDB 7 replica set
  → operational records + audit + transactional outbox
Notification delivery follows the documented workflow`,
    stack: [
      { category: "Backend", items: ["Java 21", "Spring Boot 4.2", "Spring Security", "REST", "Actuator"] },
      { category: "Client", items: ["React 19", "TypeScript", "Vite", "TanStack Query"] },
      { category: "Data and events", items: ["MongoDB 7 replica set", "WebSocket / STOMP", "Transactional outbox"] },
      { category: "Local delivery", items: ["Docker Compose", "Nginx", "GitHub Actions"] },
    ],
    features: [
      "Role-scoped donor, blood-bank, hospital and platform-administration views",
      "Appointments, donation and screening records connected to inventory workflows",
      "Emergency request, advisory allocation, reservation, dispatch and delivery states",
      "Consent-based bounded donor discovery and server-side authorization",
      "Authenticated notifications and audit records",
    ],
    engineeringDecisions: [
      "Sensitive organization and account boundaries are enforced by backend authorization; hiding a client control is not treated as a security boundary.",
      "MongoDB replica-set storage is the documented active local runtime; legacy JPA/PostgreSQL code is retained for migration/test compatibility, not described as the running database.",
      "Operational figures are documented as backend-derived; illustrative landing artwork is not presented as live supply data.",
    ],
    challenges: [
      "Keeping donor, inventory and request transitions auditable across several organizational roles.",
      "Testing persistence and integration behavior with MongoDB/Testcontainers rather than implying that static diagrams prove runtime behavior.",
    ],
    tradeoffs: [
      "Academic local demonstration; not a production deployment or clinically validated transfusion decision system.",
      "Allocation suggestions are advisory. Independent privacy, legal and clinical review and deployment-specific TLS, secrets and monitoring remain outside the evidence stated in the README.",
      "The public README names the author and course, but does not establish whether every component was individual or team work; no solo ownership claim is made here.",
    ],
    lessons: [
      "An authorization boundary should live where the sensitive data operation occurs, not only in the interface.",
      "A workflow becomes easier to reason about when its state transitions and audit evidence are explicit.",
    ],
    status: "academic",
    related: ["loginsight-analyzer", "pharmastock-medicine-stock-management"],
  },
  "cloudresilience-commerce": {
    slug: "cloudresilience-commerce",
    overview: [
      "CloudResilience is a Team 9 Cloud Infrastructure and Services course project at KL University. It combines a React/TypeScript storefront with a Spring Boot modular monolith, PostgreSQL as business-state source of truth, Redis-backed sessions and RabbitMQ delivery.",
      "The repository describes an isolated V15 release candidate alongside a primary local V10 runtime. Payment is simulated; the project does not claim public cloud deployment or measured recovery objectives. Shiva’s documented initial focus is architecture, DevSecOps, CI/CD, disaster recovery and integration, not exclusive ownership of every team feature.",
    ],
    architecture: `React + TypeScript storefront
  → Spring Boot modular monolith
PostgreSQL: authoritative business state + transactional outbox
  → RabbitMQ: asynchronous at-least-once event delivery
Redis: server-managed sessions
Docker Compose: local orchestration (not cloud deployment)
Payment adapter: simulated`,
    stack: [
      { category: "Storefront", items: ["React 19", "TypeScript", "Vite"] },
      { category: "Application", items: ["Java 25", "Spring Boot 4.1", "Spring Security"] },
      { category: "State and events", items: ["PostgreSQL 17", "Flyway", "Redis sessions", "RabbitMQ", "Transactional outbox"] },
      { category: "Verification", items: ["Vitest", "Playwright", "JUnit", "Testcontainers"] },
    ],
    features: [
      "Storefront catalog, search, filtering and server pagination connected to the API",
      "Authenticated account and order workflows documented for the isolated candidate",
      "PostgreSQL transaction and outbox separation for business changes and asynchronous delivery",
      "Ownership checks, request validation, CSRF controls and documented security headers",
      "Local Compose observability and integration-test environment",
    ],
    engineeringDecisions: [
      "PostgreSQL is the authoritative source for business records; Redis stores sessions, not catalog or order state.",
      "A committed outbox record separates database commit from message publication; consumers must tolerate at-least-once delivery.",
      "Payments are explicitly simulated, and Docker Compose is local orchestration rather than proof of a deployed cloud system.",
    ],
    challenges: [
      "Keeping transactional business state consistent while RabbitMQ delivery can be retried or duplicated.",
      "Separating release-candidate database migrations from the primary local runtime instead of implying an unverified migration.",
    ],
    tradeoffs: [
      "Team project; documented focus areas are initial responsibilities, not exclusive ownership or proof that every listed task is complete.",
      "The isolated V15 candidate and primary V10 runtime are distinct. The primary runtime was not migrated in the README’s stated release status.",
      "Payment is simulated, guest checkout is not implemented, deployment is local, and formal recovery objectives are unmeasured.",
      "The repository lists remaining browser/release checks, including complete password-recovery coverage and cross-browser cart journeys.",
    ],
    lessons: [
      "A database commit and a delivered event are separate guarantees; an outbox makes that boundary explicit.",
      "Recovery claims need measured objectives and tested recovery evidence, not merely a set of infrastructure components.",
    ],
    status: "local-demo",
    related: ["llm-quality-monitoring-silent-regression", "pharmastock-medicine-stock-management"],
  },
  "llm-quality-monitoring-silent-regression": {
    slug: "llm-quality-monitoring-silent-regression",
    overview: [
      "LLMQ is a v0.1.0 evaluation application for detecting quality changes that uptime checks cannot see. Its repository describes project-scoped evaluation runs, SSE progress, pairwise comparisons, metric thresholds, in-app alerts and deterministic mock-provider behavior.",
      "The Java statistics module documents exact McNemar tests, paired bootstrap confidence intervals, Wilson score intervals, Holm-Bonferroni correction and power analysis. The README’s benchmark table is tied to its stated local Windows/Docker environment; those results have not been independently rerun for this portfolio.",
    ],
    architecture: `React 19 / TypeScript evaluation workspace
  → Spring Boot 3.3 / Java 21 APIs
  → bounded job execution + SSE progress
  → project-scoped evaluation and comparison records
  → MongoDB 7 replica set
Providers: deterministic mock or configured HTTPS endpoint
Provider keys: server-side envelope encryption`,
    stack: [
      { category: "Backend", items: ["Java 21", "Spring Boot 3.3", "Maven"] },
      { category: "Frontend", items: ["React 19", "TypeScript", "Tailwind CSS", "TanStack Query"] },
      { category: "Data and provider", items: ["MongoDB 7 replica set", "SSE", "OpenAI-compatible provider", "Deterministic MockJudge"] },
      { category: "Verification", items: ["JUnit 5", "jqwik", "Vitest", "Playwright"] },
    ],
    features: [
      "Evaluation runs with live progress events and cancellation support",
      "Paired metric comparisons with confidence intervals and corrected significance tests",
      "Power analysis that labels underpowered samples inconclusive",
      "Per-metric quality gates and in-app alert acknowledgement",
      "Project-scoped access controls and encrypted provider credentials",
    ],
    engineeringDecisions: [
      "A deterministic mock provider offers reproducible runs without requiring a live LLM provider.",
      "The verdict engine distinguishes regression, improvement, pass and inconclusive outcomes; underpowered evidence is not forced into a binary release decision.",
      "Provider endpoints are constrained by the repository’s SSRF guard and credentials are encrypted on the server.",
    ],
    challenges: [
      "Choosing statistical procedures that match paired evaluation data and explain uncertainty rather than presenting a raw score alone.",
      "Making evaluation progress interruptible while keeping execution bounded and project-scoped.",
    ],
    tradeoffs: [
      "Repository release is v0.1.0; public README benchmark values are not independent portfolio measurements.",
      "The provider can be mocked for deterministic tests; configured model results depend on the external provider and its evaluation setup.",
      "In-app alerts exist, but webhook delivery is not implemented.",
      "The public README does not document individual contribution allocation; this page does not claim sole authorship.",
    ],
    lessons: [
      "A release gate should communicate uncertainty and sample sufficiency alongside the estimated change.",
      "A deterministic mock is useful when it makes the evaluation flow reproducible without pretending to be a real model result.",
    ],
    status: "local-demo",
    related: ["cloudresilience-commerce", "loginsight-analyzer"],
  },
  "loginsight-analyzer": {
    slug: "loginsight-analyzer",
    overview: [
      "LogInsight is a DSA-3 academic platform that runs selected string-search, dynamic-programming, graph, flow, approximation, randomized and parallel algorithm paths against a log dataset. The React/TypeScript client can inspect selected execution traces, topology views and replay.",
      "The repository distinguishes its 42-entry catalogue from the smaller reachable and trace-instrumented subsets. Dataset replay and generated simulation are separate; state is in-memory and neither path is external live telemetry.",
    ],
    architecture: `React / TypeScript trace and topology views
  → Spring Boot API
  → Java algorithm catalogue and selected trace emitters
  → in-memory application state
Dataset replay and generated simulation remain separate inputs
No external live telemetry source`,
    stack: [
      { category: "Backend", items: ["Java", "Spring Boot", "JUnit"] },
      { category: "Frontend", items: ["React", "TypeScript", "Vite"] },
      { category: "Transport and visualization", items: ["Server-Sent Events", "Trace replay", "Topology views"] },
    ],
    features: [
      "A source-documented catalogue with separately identified reachable, dispatch and trace-instrumented subsets",
      "Algorithm execution across string, graph, dynamic-programming and other DSA categories",
      "Selected step traces that expose intermediate execution state",
      "Dataset replay distinct from generated simulation",
      "Incident and topology views in the client",
    ],
    engineeringDecisions: [
      "Catalogue size is not presented as the number of UI-reachable engines; the repository pins each count separately.",
      "The trace is generated by the selected execution path, so the UI replays recorded algorithm steps rather than inventing a sequence after the result.",
      "The data boundary is explicit: project-local dataset/simulation, not an external live log service.",
    ],
    challenges: [
      "Keeping algorithm dispatch, UI-reachable entries and trace instrumentation aligned as separate concepts.",
      "Making intermediate states useful to inspect without claiming a live production observability pipeline.",
    ],
    tradeoffs: [
      "Academic course build; state is in-memory and no external live telemetry is ingested.",
      "Repository test counts are documented by the source README and are not rerun by this portfolio.",
      "The public project material does not establish a per-person contribution split; no exclusive ownership claim is made.",
    ],
    lessons: [
      "A catalogue should state what is implemented, reachable, dispatched and instrumented separately.",
      "A trace is valuable when it comes from the actual execution path and can be replayed deterministically.",
    ],
    status: "academic",
    related: ["llm-quality-monitoring-silent-regression", "command-argument-passing-system"],
  },
  "forgesense-industrial-intelligence": {
    slug: "forgesense-industrial-intelligence",
    overview: [
      "ForgeSense is a simulated industrial operations console. Repository documentation describes simulator-generated telemetry moving through Spring Boot services and a FastAPI/scikit-learn inference service into alerts, maintenance workflows and a Three.js factory digital twin.",
      "All telemetry and training samples are synthetic. The repository now uses grouped holdout evaluation to avoid splitting rows from the same generated machine trajectory across training and evaluation; these results do not establish real-plant predictive validity, and the software controls no physical equipment.",
    ],
    architecture: `Repository simulator
  → synthetic telemetry / Kafka stream
  → Spring Boot operations services
  → FastAPI + scikit-learn inference
  → PostgreSQL / Redis-backed state
  → operator views + Three.js digital twin
All input and evaluation data are synthetic`,
    stack: [
      { category: "Operations backend", items: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis"] },
      { category: "Inference", items: ["Python", "FastAPI", "scikit-learn", "labelled heuristic fallback"] },
      { category: "Experience", items: ["React", "TypeScript", "Three.js", "STOMP / WebSocket"] },
      { category: "Local delivery", items: ["Docker Compose", "GitHub Actions"] },
    ],
    features: [
      "Simulator-generated telemetry and machine profiles",
      "Fleet state, anomaly and failure-risk assessments with a labelled heuristic fallback",
      "Alerts, maintenance workflows and scenario injection described in the repository",
      "Three.js digital twin driven by simulated state",
      "Grouped synthetic-data evaluation documented separately from real-world validation",
    ],
    engineeringDecisions: [
      "A simulator provenance boundary is carried through inference and the digital twin; the values are not presented as live plant telemetry.",
      "Model evaluation groups complete machine trajectories to prevent rows from one synthetic trajectory appearing in both train and holdout partitions.",
      "A heuristic fallback is labelled instead of being presented as a trained model output.",
    ],
    challenges: [
      "Connecting telemetry simulation, event transport, backend state, inference and a responsive 3D twin without hiding the data provenance.",
      "Removing invalid row-random-split metrics and making the grouped synthetic holdout the stated evaluation boundary.",
    ],
    tradeoffs: [
      "All telemetry and model training samples are synthetic; metrics do not establish real-world industrial predictive validity.",
      "The digital twin is a visualization and does not control physical equipment.",
      "Repository test counts and held-out synthetic metrics are source-reported and are not rerun in this portfolio.",
      "No per-person contribution split is claimed where the repository does not document one.",
    ],
    lessons: [
      "Synthetic systems are useful engineering demonstrations only when synthetic provenance remains visible at the point of use.",
      "A more careful train/test split can invalidate earlier metrics; withdrawing weak evidence is part of reliable engineering.",
    ],
    status: "academic",
    related: ["cloudresilience-commerce", "pharmastock-medicine-stock-management"],
  },
  "pharmastock-medicine-stock-management": {
    slug: "pharmastock-medicine-stock-management",
    overview: [
      "PharmaStock is a pharmaceutical inventory portal built for a Database Systems & Distributed Backend course at KL University (with Paripalli Navadeep). It centralizes medicine, supplier, batch, purchase and sales data into a dashboard that surfaces low-stock, near-expiry and sales analytics.",
      "The engineering centre of the project is that stock can change from a purchase, a sale, a refund, or an adjustment. Each of those runs inside a MongoDB replica-set transaction, and the rollback path is tested by injecting a failure mid-operation rather than asserted on paper.",
    ],
    architecture: `React/Vite client (17 pages, role-gated)
  │  Bearer JWT
  ▼
Express API — validation, server-side RBAC
  │
  ▼
services → Mongoose → MongoDB replica set
  ├── purchase / sale / refund / adjustment  (transactions)
  ├── FEFO batch allocation on sale
  └── audit log written inside the same transaction
  │
  ▼
analytics · reports · alerts (expiry / low stock)`,
    stack: [
      { category: "Frontend", items: ["React 18", "Vite", "Recharts", "lucide-react", "react-router-dom", "CSS3"] },
      { category: "API", items: ["Node.js", "Express", "JWT auth", "server-side role checks"] },
      { category: "Data", items: ["MongoDB replica set", "Mongoose sessions", "transactions", "FEFO allocation", "audit trail"] },
    ],
    features: [
      "Medicine, supplier, batch and transaction management",
      "Stock movements inside MongoDB replica-set transactions, with a verified rollback path",
      "FEFO sale allocation across batches, with expiry-aware refusal of expired stock",
      "Refunds that return units to the batches they were originally allocated from",
      "Low-stock identification + near-expiry monitoring",
      "Role-based access enforced at the API, not only in the UI",
      "Analytics dashboard (KPIs, sales trend, category donut, stock health)",
      "Common UI kit: search, pagination, filters, empty/loading states, toasts, confirm dialogs",
    ],
    engineeringDecisions: [
      "Direct batch quantity and cost writes are refused over HTTP, so quantity can only change through a ledger operation and the audit trail has a single origin.",
      "A batch cannot be reassigned away from its recorded ledger, which keeps historical allocation explainable after a refund.",
      "Role checks live in the API. Hiding a control in the client is not authorization.",
    ],
    challenges: [
      "Proving a rollback actually rolls back. The suite injects a failure after a batch mutation and asserts that neither the sale nor the inventory change survives, and that no audit row is written.",
      "A suite-parallelism race that was real: an audit-count assertion originally compared counts across the whole database and was disturbed by a sibling suite. It is now scoped to its own request signature.",
    ],
    tradeoffs: [
      "Demo authentication and local storage; it is a course project with no deployment and no production users.",
      "Transactions require a MongoDB replica set, so the project cannot run against a standalone mongod.",
    ],
    lessons: [
      "An audit log is only worth something if it is written in the same transaction as the change it describes.",
      "FEFO is a small rule with a large blast radius; encoding it once in the allocation path is cheaper than checking expiry at every call site.",
    ],
    status: "academic",
    related: ["hospital-bed-management-system"],
  },

  "command-argument-passing-system": {
    slug: "command-argument-passing-system",
    overview: [
      "CAPS is a Linux process execution observatory built for an Operating Systems & System Programming course. An allowlisted command runs through a real C11/POSIX lifecycle — fork, execvp, waitpid — in a compiled engine, and the resulting evidence is recorded so it can be inspected later.",
      "The interesting constraint is that the gateway never touches a shell and never re-implements the engine's lexer. Command and arguments travel as a structured argv array to an absolute path the gateway has already verified, so there is exactly one parser and it is the engine's.",
    ],
    architecture: `browser (React)
  │  POST /api/sessions  {command, args[]}
  ▼
Fastify gateway — allowlist, argv validation, workspace policy
  │  spawn(shell:false)  argv[0] = verified absolute path
  ▼
caps engine (C11/POSIX)
  ├── parser.c      argv + redirection, one lexer for the whole system
  ├── process.c     fork() → execvp() → waitpid()
  └── monitor.c     one JSON object per line on stderr
  │
  ▼  /proc/<pid>/{stat,status,io} sampled by the gateway
SQLite event store ──► validateEventStream (14 invariants) ──► SSE ──► React`,
    stack: [
      { category: "Engine", items: ["C11", "POSIX fork/execvp/waitpid", "sigaction", "openat + O_NOFOLLOW", "Linux /proc"] },
      { category: "Gateway", items: ["Node.js", "TypeScript", "Fastify", "Zod", "node:sqlite"] },
      { category: "Transport", items: ["REST", "Server-Sent Events", "event replay"] },
      { category: "Frontend", items: ["React", "TypeScript", "Vite", "2D graph + 3D Process Space"] },
    ],
    features: [
      "Real process execution through a compiled C engine, not a simulation of one",
      "Structured argv end to end: no shell, no globbing, no interpolation",
      "Process identity from PID plus kernel start time at every layer, so a recycled PID cannot be mistaken for the original child",
      "Every displayed metric classified OBSERVED, DERIVED, or UNAVAILABLE with the reason, so a missing value is never rendered as a zero",
      "Fourteen checked event-stream invariants enforced on replay, export, and the Markdown report",
      "Race-free SSE that replays from a persisted sequence on reconnect",
      "Flight-recorder replay that is reconstruction, not re-execution: it never forks, execs, or writes",
      "Bounded first-party workload laboratory used by the test suite",
    ],
    engineeringDecisions: [
      "Only the C engine parses a command line. The browser and the gateway both call it, because two lexers always eventually disagree about one quoting case, and always in the unsafe direction.",
      "Executable allowlist resolves once to a verified absolute path, so execvp cannot re-resolve a name against PATH behind the gateway's back.",
      "Redirection targets are re-verified at the moment of open with O_NOFOLLOW plus a regular-file check, closing the symlink-swap window between validation and open.",
      "Refusing to kill is treated as the safe failure: an un-killed workload leaks a process, a wrong kill destroys an unrelated one.",
    ],
    challenges: [
      "Making a sampling race impossible to observe — an early version asserted that live kernel counters hold still, which passed on an idle machine and failed under load.",
      "Distinguishing observed from derived from unavailable values so the UI cannot quietly show a fabricated zero.",
      "Keeping the event stream canonical: one store, contiguous sequence, checked invariants, and no path that can publish an event replay would not return.",
    ],
    tradeoffs: [
      "Sampling follows the one child CAPS reported. Its own descendants are not discovered, sampled, or drawn, so it is not a process-tree monitor.",
      "A confined workspace is not a privilege boundary: there are no namespaces, seccomp, or cgroups, and the gateway refuses to bind to a non-loopback address unless remote mode is explicitly enabled with a token.",
      "There is no pixel-diff suite. The browser tests assert behaviour rather than pixels, and the README says so instead of implying visual coverage.",
    ],
    lessons: [
      "Identity is not a PID. Pairing the PID with the kernel start time is what makes signal delivery and telemetry safe against PID reuse.",
      "A measurement you did not take should be UNVAILABLE with a reason, not a zero. That one rule removes most of the ways an observability tool lies.",
      "Tests that depend on host load will fail in CI. Measuring a delta over an interval, or asserting a static bound, is the difference between a check and a coin flip.",
    ],
    status: "academic",
    related: ["forgesense-industrial-intelligence", "loginsight-analyzer"],
  },

  "hospital-bed-management-system": {
    slug: "hospital-bed-management-system",
    overview: [
      "A course project for tracking bed availability and occupancy through an Express API backed by MySQL. The repository contains two clients: a vanilla HTML/CSS/JavaScript dashboard and a React interface with bed cards and filtering.",
      "The scope is a focused CRUD workflow for bed records. It is presented as an academic build, not a deployed hospital system or a source of live clinical data.",
    ],
    architecture: `HTML/CSS/JavaScript dashboard ─┐
                               ├─ REST API (Express) ─ MySQL
React bed dashboard ──────────┘

Recorded resource operations: GET / POST / PUT / DELETE /api/beds`,
    stack: [
      { category: "API", items: ["Node.js", "Express", "REST"] },
      { category: "Data", items: ["MySQL", "Indexed bed records"] },
      { category: "Clients", items: ["Vanilla HTML/CSS/JavaScript", "React"] },
    ],
    features: [
      "Bed records are exposed through a small REST CRUD API.",
      "A vanilla browser dashboard and a separate React client present bed availability.",
      "The React client includes bed cards and filtering.",
    ],
    engineeringDecisions: [
      "Keep bed state in a MySQL-backed API so both clients use the same resource source.",
      "Retain two deliberately different client implementations as part of the coursework scope.",
    ],
    challenges: [
      "Keeping the API resource shape consistent across the vanilla and React clients.",
      "Making the academic CRUD scope explicit so the page does not imply integration with a real hospital workflow.",
    ],
    tradeoffs: [
      "This is an academic project; no live hospital integration, deployment, or clinical use is claimed.",
      "The project summary documents bed availability and occupancy CRUD, not clinical scheduling or patient data workflows.",
    ],
    lessons: [
      "Two clients make API consistency visible: the resource contract has to remain understandable outside one UI implementation.",
      "A clear scope statement matters when a project domain has real-world safety implications.",
    ],
    status: "academic",
    related: ["pharmastock-medicine-stock-management"],
  },

  "dsa2-java-projects": {
    slug: "dsa2-java-projects",
    overview: [
      "A set of three Java console exercises covering AVL insertion, a warehouse price-range scan over ArrayList data, and Prim's minimum spanning tree over an adjacency matrix.",
      "Each exercise isolates a data-structure or graph problem so its input, algorithm, and output can be inspected without presenting the coursework repository as one product application.",
    ],
    stack: [
      { category: "Language", items: ["Java"] },
      { category: "Structures", items: ["AVL tree", "ArrayList", "Adjacency matrix"] },
      { category: "Algorithms", items: ["AVL insertion", "Range scan", "Prim's MST"] },
    ],
    features: [
      "AVL insertion with balancing rotations.",
      "A warehouse price-range scan over ArrayList data.",
      "Prim's minimum spanning tree using an adjacency matrix.",
    ],
    engineeringDecisions: [
      "Use an AVL tree to practice maintaining balance during insertion.",
      "Keep the warehouse range exercise explicit as an ArrayList scan.",
      "Represent the graph with an adjacency matrix for the Prim exercise.",
    ],
    challenges: [
      "AVL rotations must preserve both search ordering and the tree's balance after insertion.",
      "The three exercises use different data representations, so each should be evaluated against its own problem rather than a shared application architecture.",
    ],
    tradeoffs: [
      "These are academic console exercises, not a deployed warehouse or graph product.",
      "The warehouse range operation is documented as an ArrayList scan; no indexed range-query performance is claimed.",
    ],
    lessons: [
      "Choosing a representation makes an algorithm's cost and constraints visible.",
      "A small, independently runnable exercise makes intermediate algorithm behavior easier to reason about.",
    ],
    status: "academic",
    related: ["loginsight-analyzer"],
  },

  "fwd-coursework": {
    slug: "fwd-coursework",
    overview: [
      "A coursework repository of focused frontend labs and Java exercises from the Frontend Web Development track.",
      "The work is intentionally presented as a collection of learning exercises, not as a single deployed product or commercial application.",
    ],
    stack: [
      { category: "Web", items: ["HTML", "CSS", "JavaScript"] },
      { category: "Programming", items: ["Java"] },
      { category: "Context", items: ["Coursework labs"] },
    ],
    features: [
      "Small frontend labs covering HTML, CSS, and JavaScript.",
      "Java exercises retained alongside the coursework progression.",
      "Repository scope is traceable as separate learning work rather than one inflated product claim.",
    ],
    engineeringDecisions: [
      "Keep individual labs small and focused so each exercise reflects a specific learning step.",
      "Present the repository as coursework rather than implying a unified production application.",
    ],
    challenges: [
      "A collection of exercises needs clear framing so readers can distinguish coursework from finished product work.",
    ],
    tradeoffs: [
      "This is a coursework repository; no production deployment or user adoption is claimed.",
      "The portfolio summarizes the documented languages and learning scope without assigning unsupported outcomes to individual labs.",
    ],
    lessons: [
      "Small exercises make progress inspectable when their scope is described honestly.",
      "A learning archive should communicate what was practiced without implying that every exercise is a complete product.",
    ],
    status: "academic",
    related: ["dsa2-java-projects"],
  },
};
