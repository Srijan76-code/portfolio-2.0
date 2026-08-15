import { CaseStudyProps } from "../_components/CaseStudyLayout";

export const nextflowData: CaseStudyProps = {
  hero: {
    title: "NextFlow",
    description: "A drag-and-drop visual workflow builder for chaining Large Language Models and processing media files into reliable, parallel execution graphs.",
    category: "Workflow Engine",
    year: "2024",
    role: "Full-Stack Engineer",
    githubLink: "https://github.com/Srijan76-code/nextflow-main",
    liveLink: "https://nextflow-main.vercel.app/",
  },
  problem: (
    <>
      <p className="mb-4">
        As generative AI workflows become more complex, chaining multiple models (e.g., text-to-image followed by image-to-video) via basic scripts leads to brittle execution, timeout failures, and lost state.
      </p>
      <p>
        Users needed a visual way to build these pipelines, while the underlying system required a robust engine to execute them as dependency graphs, handle API timeouts, and persist the state of every individual node.
      </p>
    </>
  ),
  howItWorks: {
    mermaid: `
flowchart LR
    Canvas[Visual Canvas] --> Compile[Compile to DAG]
    Compile --> Orchestrator[Execution Orchestrator]
    Orchestrator --> N1[Node 1]
    Orchestrator --> N2[Node 2]
    N1 --> N3[Dependent Node]
    N2 --> N3
    N3 --> Output[Result & State]
    `,
  },
  architecture: {
    mermaid: `
flowchart TB
    U[Client UI]
    API[Next.js API]
    DB[(PostgreSQL)]
    TDEV[Trigger.dev Serverless]
    LLM[AI Providers]

    U -->|Save Graph| API
    U -->|Initiate Run| API
    API -->|Write Run State| DB
    API -->|Dispatch Job| TDEV
    TDEV -->|Query Graph State| DB
    TDEV -->|Call Models| LLM
    TDEV -->|Update Node Status| DB
    `,
  },
  engineeringProblems: [
    {
      title: "Workflow Execution & State Persistence",
      problem: "When a complex workflow fails halfway through, restarting from the beginning wastes expensive AI compute and loses the context of successful upstream tasks.",
      solution: "Implemented an execution engine that stores individual node state in PostgreSQL. The system queries the database before execution, skipping already-completed nodes and reconstructing the context required for downstream tasks.",
      tradeoff: "Using the database as the source of truth for execution state adds latency compared to in-memory processing, but guarantees complete recovery across distributed workers."
    },
    {
      title: "Parallel Dependency Execution",
      problem: "Executing independent generative tasks sequentially wastes time. The system needed to determine exactly when a task was safe to run.",
      solution: "Translated the visual canvas into a Directed Acyclic Graph (DAG). The orchestrator evaluates the graph's edges and batches nodes with zero pending dependencies, dispatching them simultaneously to Trigger.dev workers.",
    }
  ],
  deepDive: {
    title: "The DAG Execution Loop",
    mermaid: `
sequenceDiagram
    participant Orchestrator
    participant DB
    participant Worker
    
    Orchestrator->>DB: Fetch pending nodes
    DB-->>Orchestrator: Node list
    Orchestrator->>Orchestrator: Filter: deps == completed
    Orchestrator->>Worker: Dispatch parallel jobs
    Worker->>Worker: Execute LLM task
    Worker->>DB: Update state (Success)
    DB-->>Orchestrator: State change trigger
    Orchestrator->>Orchestrator: Loop evaluates next nodes
    `,
    points: [
      "The orchestrator constantly evaluates the graph for unblocked nodes.",
      "Independent nodes are dispatched as background jobs to Trigger.dev.",
      "As jobs succeed, they update the database, which triggers the next evaluation cycle.",
      "Failed jobs isolate their error state, preventing dependent nodes from starting while allowing independent parallel branches to continue."
    ]
  },
  results: {
    bullets: [
      "Persistent run history allows users to inspect the input/output of any node at any point in time.",
      "Graph-based parallel execution significantly reduces total workflow completion time.",
      "Serverless dispatch prevents long-running AI tasks from hitting standard HTTP timeout limits."
    ]
  },
  stack: ["Next.js", "React Flow", "Trigger.dev", "PostgreSQL", "Clerk"],
  learnings: [
    {
      title: "State matters more than speed.",
      description: "For long-running, expensive AI tasks, the guarantee that state is persisted and recoverable is far more valuable than micro-optimizing execution speed."
    },
    {
      title: "Decouple orchestration from execution.",
      description: "Moving the actual LLM API calls into serverless background workers prevents the core routing API from becoming a bottleneck during high concurrency."
    }
  ],
  nextProjectSlug: "orbyt"
};

export const orbytData: CaseStudyProps = {
  hero: {
    title: "Orbyt",
    description: "A self-hosted LLM API gateway that centralizes access, handles rate limiting via Key Pools, and absorbs provider instability.",
    category: "Infrastructure",
    year: "2024",
    role: "Backend Engineer",
    githubLink: "https://github.com/Srijan76-code/openrouter-clone",
    liveLink: "https://openrouter-clone-dashboard.vercel.app/",
  },
  problem: (
    <>
      <p className="mb-4">
        Integrating multiple AI models directly into an application creates a maintenance nightmare. Each provider has different SDKs, different streaming chunk formats, and fragile uptime.
      </p>
      <p>
        More critically, a single API key quickly hits rate limits under load. The application needed a structural layer to pool keys, handle timeouts, and abstract routing away from the client entirely.
      </p>
    </>
  ),
  howItWorks: {
    mermaid: `
flowchart LR
    Client[Client App] --> Gateway[Orbyt Gateway]
    Gateway --> Route[Evaluate Routes]
    Route --> Key[Acquire Key]
    Key --> API[Provider API]
    API -->|Normalize Stream| Gateway
    Gateway -->|Unified SSE| Client
    `,
  },
  architecture: {
    mermaid: `
flowchart TB
    Client[Client Request]
    API["Gateway Server (Node/Express)"]
    DB[(PostgreSQL)]
    Redis[(Redis Key Pool)]
    LLM1[OpenAI]
    LLM2[Anthropic]

    Client --> API
    API -->|Validate Route| DB
    API -->|Acquire Lock| Redis
    API --> LLM1
    API -.->|Fallback| LLM2
    API -->|Release Key| Redis
    `,
  },
  engineeringProblems: [
    {
      title: "API Key Pooling & Rate Limits",
      problem: "A single provider key has a strict request quota. Under load, routing all traffic through one key becomes the primary bottleneck, causing cascading request failures.",
      solution: "Implemented a Redis-backed key pool. When a request arrives, the gateway acquires a distributed lock on an available key for the target provider, executes the request, and releases the key back to the pool.",
      tradeoff: "Requires managing distributed state via Redis, but guarantees we never exceed the concurrency limit of a single API key."
    },
    {
      title: "Provider Failure Handling",
      problem: "If an AI provider experiences downtime or a latency spike, the client application traditionally hangs or crashes.",
      solution: "Built a structural fallback router. If the primary model times out or returns a 5xx error, the gateway intercepts the failure and immediately reroutes the exact same payload to a secondary model.",
    }
  ],
  comparison: {
    title: "Key Management Strategy",
    tableHeaders: ["Approach", "Drawback", "Result"],
    tableRows: [
      ["Single API Key", "Hits rate limits quickly.", "Unreliable under load."],
      ["Random Key Selection", "Risk of selecting an exhausted key.", "Inconsistent latency."],
      ["Redis Lock Pooling", "Requires external infrastructure.", "Maximum throughput & safe concurrency."]
    ],
    chosen: "Redis Lock Pooling",
    reason: "Centralized allocation ensures we never violate strict provider rate limits while maximizing overall system throughput."
  },
  deepDive: {
    title: "Unified Streaming Lifecycle",
    mermaid: `
sequenceDiagram
    participant Client
    participant Gateway
    participant Provider
    
    Client->>Gateway: POST /v1/chat
    Gateway->>Provider: Forward Request
    Provider-->>Gateway: Raw Data Chunk (Format A)
    Gateway->>Gateway: Parse & Normalize
    Gateway-->>Client: Standardized SSE Chunk
    Provider-->>Gateway: Raw Data Chunk (Format A)
    Gateway->>Gateway: Parse & Normalize
    Gateway-->>Client: Standardized SSE Chunk
    `,
    points: [
      "The gateway establishes an SSE connection with the client immediately.",
      "It opens a downstream connection to the target provider.",
      "As chunks arrive in arbitrary provider formats, the gateway normalizes them in-memory.",
      "The client only ever receives a single, predictable streaming format, regardless of the underlying model."
    ]
  },
  results: {
    bullets: [
      "Centralized provider routing completely removes complex SDK integrations from the client codebase.",
      "Redis pooling prevents artificial bottlenecks and safely scales parallel requests.",
      "Fallback mechanics mask upstream provider outages from end users entirely."
    ]
  },
  stack: ["Node.js", "Express", "TypeScript", "Redis", "PostgreSQL", "Prisma"],
  learnings: [
    {
      title: "Abstract complexity at the edge.",
      description: "Pushing logic like fallbacks, retries, and formatting into a gateway makes the consuming client dramatically simpler and more resilient."
    },
    {
      title: "Distributed locks are critical for shared resources.",
      description: "Without a centralized state manager like Redis, parallel requests will inevitably overlap and violate third-party API quotas."
    }
  ],
  nextProjectSlug: "haven"
};

export const havenData: CaseStudyProps = {
  hero: {
    title: "Haven",
    description: "A college-exclusive dating platform relying on closed-network mechanics and real-time interaction.",
    category: "Consumer Social",
    year: "2024",
    role: "Full-Stack Engineer",
    githubLink: "https://github.com/Srijan76-code/dating-app",
    liveLink: "https://haven.singles/",
  },
  problem: (
    <>
      <p className="mb-4">
        Open dating platforms suffer from low trust and poor relevance because the user pool is unbounded and unverified.
      </p>
      <p>
        Building a hyper-local, high-trust environment required restricting access explicitly to verified university domains and building a matching engine optimized for a constrained, dense network of users.
      </p>
    </>
  ),
  howItWorks: {
    mermaid: `
flowchart LR
    Signup[User Signup] --> Verify[Domain Verification]
    Verify --> Profile[Onboarding]
    Profile --> Discovery[Matching Engine]
    Discovery --> Match[Mutual Like]
    Match --> Chat[Real-time Chat]
    `,
  },
  architecture: {
    mermaid: `
flowchart TB
    Client[Next.js Client]
    API[Next.js Server Actions]
    DB[(PostgreSQL)]
    WS[WebSocket Server]
    CDN[Cloudinary]

    Client -->|Upload Media| CDN
    Client -->|Mutate State| API
    API -->|Query| DB
    Client <-->|Live Messages| WS
    WS -->|Persist| DB
    `,
  },
  engineeringProblems: [
    {
      title: "University-Only Access Control",
      problem: "The entire product premise relies on exclusivity. Allowing non-students to register breaks the fundamental trust mechanism of the platform.",
      solution: "Implemented strict domain whitelisting during authentication. The registration flow intercepts the OAuth payload, verifies the domain suffix against the approved university database, and rejects unauthorized access before a user record is even created.",
    },
    {
      title: "Real-Time Interaction Synchronization",
      problem: "When users match, expecting them to refresh the page to see new messages leads to terrible engagement and a broken chat experience.",
      solution: "Deployed a WebSocket layer for live bidirectional communication. When a message is sent, it optimisticly updates the UI, persists to the database via API, and broadcasts the event to the recipient's socket connection instantly.",
    }
  ],
  results: {
    bullets: [
      "Strict domain boundaries created a verified, high-trust environment.",
      "Real-time websocket chat eliminated latency in user conversations.",
      "Optimized database queries handle complex mutual-like logic efficiently at scale."
    ]
  },
  stack: ["Next.js", "PostgreSQL", "Prisma", "WebSockets", "Cloudinary"],
  learnings: [
    {
      title: "Constraint is a feature.",
      description: "Artificially limiting the userbase to verified domains vastly simplified content moderation and improved matching relevance."
    },
    {
      title: "Optimistic UI is mandatory for social.",
      description: "Users expect chat to be instant. Waiting for database confirmation before rendering a sent message makes the app feel unacceptably sluggish."
    }
  ],
  nextProjectSlug: "nextflow"
};
