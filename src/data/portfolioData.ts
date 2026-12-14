import type {
  AiCapabilityId,
  NavItem,
  PortfolioData,
  ProjectFilterId,
} from "../types/portfolio";

export const navItems: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "applied-ai", label: "AI & Agents", href: "#applied-ai" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const aiCapabilityTabs: { id: AiCapabilityId; label: string }[] = [
  { id: "context-engineering", label: "Context & LLM APIs" },
  { id: "rag-search", label: "RAG & Search" },
  { id: "agents-mcp", label: "Agents & MCP" },
];

export const projectFilters: { id: ProjectFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "distributed-fintech", label: "Distributed & FinTech" },
  { id: "media-realtime", label: "Media & Real-Time" },
  { id: "systems-caching", label: "Systems & Caching" },
];

export const portfolioData: PortfolioData = {
  name: "Pranay Kumar Gangadhara",
  brand: "Pranay.",
  statusPill:
    "Backend & Full-Stack Engineer · Java · Spring Boot · React",
  headline:
    "Software engineer crafting high-throughput distributed systems, event-driven microservices, and precise full-stack products.",
  subheadline:
    "~2.5 years shipping production backends and React interfaces — with measurable gains in API latency, concurrency throughput, and CI/CD velocity.",
  metrics: [
    { value: "25%", label: "API latency & performance improvement" },
    { value: "30%", label: "Higher throughput under concurrency" },
    { value: "40%", label: "Faster CI/CD deployments" },
    { value: "10k+", label: "Daily requests on core microservices" },
  ],
  contact: {
    email: "gangadharapranay22@gmail.com",
    phone: "+91 7093741851",
    github: "https://github.com/gangadharapranay?tab=repositories",
    linkedin: "https://www.linkedin.com/in/pranay-gangadhara-269553243/",
  },
  about:
    "I design and ship Java/Spring Boot microservices and React frontends where reliability, idempotency, and observability are first-class. From Kafka-driven payment flows and ISO 20022 messaging to media transcoding pipelines and real-time tracking, I focus on architectures that stay fast under load and honest under failure.",
  architectureHighlights: [
    {
      title: "Event-Driven Core",
      description: "Kafka pipelines with retry policies and DLQ isolation for poison messages.",
      tag: "Kafka + DLQ",
    },
    {
      title: "FinTech Integrity",
      description: "Idempotent APIs, PayU callbacks, and ISO 20022 pacs.008 / pacs.002 with XSD validation.",
      tag: "Idempotency",
    },
    {
      title: "Media Transcoding",
      description: "S3 ingest → FFmpeg multi-bitrate HLS → processed bucket delivery with temp storage hygiene.",
      tag: "HLS Pipeline",
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Taashee Linux Services",
      location: "Hyderabad, India",
      period: "June 2024 – Present",
      bullets: [
        {
          text: "Built and maintained Spring Boot microservices handling 10,000+ requests/day with low latency; improved API performance by 25% via asynchronous processing, Kafka, and SQL query optimization.",
          metrics: ["25%", "10,000+"],
        },
        {
          text: "Increased throughput under load by 30% by redesigning concurrent workflows using ExecutorService and CompletableFuture.",
          metrics: ["30%"],
        },
        {
          text: "Decomposed a monolithic backend into independently deployable microservices for better scalability and maintainability.",
        },
        {
          text: "Integrated PayU payment gateway with idempotent APIs and resilient callback handling to prevent duplicate transactions across retries and failed callbacks.",
        },
        {
          text: "Implemented ISO 20022 (pacs.008 / pacs.002) XML message generation/parsing with XSD schema validation.",
        },
        {
          text: "Containerized services with Docker and automated GitLab CI/CD pipelines, cutting deployment time by 40%, alongside Logstash and Kibana observability.",
          metrics: ["40%"],
        },
        {
          text: "Built React.js frontend features integrated with Spring Boot REST APIs using Redux Toolkit for loading, error, and data-sync states.",
        },
      ],
    },
  ],
  projects: [
    {
      id: "cloudtube",
      title: "CloudTube",
      subtitle: "Media Transcoding & HLS Pipeline (transcoder-service)",
      category: "media-realtime",
      filterLabels: ["all", "media-realtime"],
      summary:
        "Spring Boot media processing service that ingests raw MP4 from S3, runs FFmpeg (libx264/aac), and publishes multi-bitrate HLS to a processed bucket.",
      challenge:
        "Coordinate long-running FFmpeg jobs, multi-resolution outputs, and bounded Docker disk usage without blocking API threads.",
      solution:
        "Async job orchestration with tiered 144p–1080p renditions, deterministic temp directory lifecycle, and S3 upload of playlists plus .ts segments.",
      stack: [
        "Spring Boot",
        "FFmpeg",
        "Amazon S3",
        "Docker",
        "HLS",
        "libx264",
      ],
      githubUrl: "https://github.com/gangadharapranay/cloud-tube",
      pipeline: [
        {
          step: "Ingest",
          detail:
            "Download raw .mp4 from cloudtube-raw-videos-bucket-1 via S3 SDK.",
        },
        {
          step: "Transcode",
          detail:
            "FFmpeg libx264 + aac → HLS .m3u8 and .ts for 144p, 240p, 360p, 480p, 1080p.",
        },
        {
          step: "Stage",
          detail: "Write to isolated Docker temp paths; purge on success or failure.",
        },
        {
          step: "Publish",
          detail:
            "Upload processed streams to cloudtube-processed-videos-bucket-1.",
        },
      ],
      reliability: [
        {
          name: "Bounded disk",
          description: "Temp workspace cleanup after each job prevents container exhaustion.",
        },
        {
          name: "Idempotent job keys",
          description: "Content-derived keys avoid duplicate transcodes on retry.",
        },
      ],
      tradeOffs: [
        {
          choice: "Multi-bitrate ladder vs. single output",
          rationale: "Higher storage cost, vastly better adaptive playback on variable networks.",
        },
        {
          choice: "CPU-bound FFmpeg in service JVM",
          rationale: "Simpler ops vs. separate worker fleet; scales horizontally with container replicas.",
        },
      ],
    },
    {
      id: "finpay",
      title: "FinPay",
      subtitle: "Distributed Transaction Processing System",
      category: "distributed-fintech",
      filterLabels: ["all", "distributed-fintech"],
      summary:
        "Separate API, Processor, and Reconciliation services with Kafka async flows, PostgreSQL consistency, and standards-based messaging.",
      challenge:
        "Guarantee exactly-once business semantics across retries, partial failures, and multi-currency settlement.",
      solution:
        "Idempotent APIs, transactional outbox patterns, DLQ routing, ISO 20022 XML with XSD validation, and batch reconciliation with debit-credit checks.",
      stack: [
        "Spring Boot",
        "Apache Kafka",
        "PostgreSQL",
        "ISO 20022",
        "XSD",
      ],
      githubUrl: "https://github.com/gangadharapranay/finpay",
      pipeline: [
        { step: "API Gateway", detail: "Idempotent transfer requests with idempotency keys." },
        {
          step: "Processor",
          detail: "Kafka consumers apply FX rate-lock, wallet debit/credit in transactions.",
        },
        {
          step: "Messaging",
          detail: "Generate/parse pacs.008 & pacs.002; validate against XSD schemas.",
        },
        {
          step: "Reconciliation",
          detail: "Automated settlement batches with consistency validation.",
        },
      ],
      reliability: [
        {
          name: "DLQ + retry",
          description: "Poison messages isolated; exponential backoff on transient faults.",
        },
        {
          name: "Idempotent FX lock",
          description: "Repeated client retries reuse locked rates without double spend.",
        },
      ],
      tradeOffs: [
        {
          choice: "Sync API vs. async processor",
          rationale: "Faster client response; eventual visibility in reconciliation views.",
        },
        {
          choice: "ISO 20022 XML overhead",
          rationale: "Heavier payloads vs. regulatory interoperability and schema rigor.",
        },
      ],
    },
    {
      id: "rider-tracking",
      title: "Rider Tracking System",
      subtitle: "Real-Time Location Sync",
      category: "media-realtime",
      filterLabels: ["all", "media-realtime"],
      summary:
        "Uber-like tracking: Kafka-backed location events, Spring Boot WebSockets, and a React + OpenStreetMap live map.",
      challenge:
        "Deliver sub-second location updates to many clients without polling load on the API.",
      solution:
        "WebSocket fan-out from backend, Kafka stream for ingest resilience, DLQ for failed event processing.",
      stack: ["Spring Boot", "React", "Kafka", "WebSockets", "OpenStreetMap"],
      githubUrl: "https://github.com/gangadharapranay/rider-tracking-system",
      screenshots: [
        {
          src: "/images/projects/rider-tracking-rider.jpg",
          alt: "Rider view sending live GPS location on OpenStreetMap",
          caption: "Rider view — live location publish",
        },
        {
          src: "/images/projects/rider-tracking-customer.jpg",
          alt: "Customer view tracking rider route in real time on OpenStreetMap",
          caption: "Customer view — live route tracking",
        },
      ],
      pipeline: [
        { step: "Driver app", detail: "Publishes GPS coordinates to ingest API." },
        { step: "Kafka", detail: "Location topic with retry and DLQ for bad events." },
        { step: "WebSocket hub", detail: "Pushes updates to subscribed React clients." },
        { step: "Map UI", detail: "OpenStreetMap renders live driver positions." },
      ],
      reliability: [
        {
          name: "No client polling",
          description: "Persistent WebSocket connections cut redundant HTTP traffic.",
        },
        {
          name: "DLQ on stream",
          description: "Corrupt payloads quarantined without stalling the partition.",
        },
      ],
      tradeOffs: [
        {
          choice: "WebSockets vs. SSE",
          rationale: "Bidirectional channel for future driver commands; slightly more connection state.",
        },
      ],
    },
    {
      id: "url-shortener",
      title: "URL Shortener",
      subtitle: "Scalable Link Management System",
      category: "systems-caching",
      filterLabels: ["all", "systems-caching"],
      summary:
        "Microservices for auth, URL generation, and redirection with Redis caching for read-heavy traffic.",
      challenge:
        "Sub-millisecond redirects at scale with unique short codes and abuse resistance.",
      solution:
        "Base62 encoding without collisions, indexed PostgreSQL schema, Redis cache-aside, and API rate limiting.",
      stack: ["Microservices", "Redis", "PostgreSQL", "Spring Boot"],
      githubUrl: "https://github.com/gangadharapranay/url-shortener",
      pipeline: [
        { step: "Auth service", detail: "Issues tokens for URL management APIs." },
        { step: "Generator", detail: "Collision-free Base62 codes with DB uniqueness constraints." },
        { step: "Redis", detail: "Hot path cache for slug → destination resolution." },
        { step: "Redirect", detail: "302 with rate limits on anonymous resolve." },
      ],
      reliability: [
        {
          name: "Cache-aside",
          description: "Redis absorbs read spikes; DB remains source of truth.",
        },
        {
          name: "Rate limiting",
          description: "Protects redirect and create endpoints from abuse.",
        },
      ],
      tradeOffs: [
        {
          choice: "302 redirect vs. 301",
          rationale: "Allows URL destination updates without sticky client caches.",
        },
      ],
    },
  ],
  appliedAi: {
    title: "Applied AI & Agentic Systems",
    description:
      "Capability areas for production-grade LLM integration — structured outputs, grounded retrieval, and safe agent workflows — designed to sit alongside existing Java microservices and event-driven backends.",
    pillars: [
      {
        id: "context-engineering",
        pillLabel: "Context & LLM APIs",
        title: "Core AI Application & Context Engineering",
        summary:
          "Reliable LLM integration with strict schemas, deliberate prompting, and token budgets — plus async Python services that pair cleanly with Spring Boot.",
        topics: [
          {
            title: "LLM APIs & Structured Outputs",
            description:
              "Working with modern LLM APIs (OpenAI, Gemini, Anthropic Claude) using strict JSON/schema-validated outputs, system and developer instructions, and context-window budgeting — managing conversation memory, retrieved snippets, and token limits for speed and cost efficiency.",
            tags: [
              "OpenAI",
              "Gemini",
              "Claude",
              "JSON Schema",
              "Token budgeting",
            ],
          },
          {
            title: "Python + Async Service Layer",
            description:
              "Building clean Python services with asyncio, Pydantic, and FastAPI alongside Java/Spring Boot backends to integrate AI SDKs, evaluation harnesses, and agent runtimes behind microservices or async queues.",
            tags: ["FastAPI", "Pydantic", "asyncio", "Spring Boot", "Eval harnesses"],
          },
        ],
      },
      {
        id: "rag-search",
        pillLabel: "RAG & Search",
        title: "Retrieval-Augmented Generation (RAG) & Search",
        summary:
          "Grounded answers through thoughtful chunking, hybrid retrieval, and citation-backed responses — with vector storage that respects metadata and access boundaries.",
        topics: [
          {
            title: "Chunking, Embeddings & Hybrid Search",
            description:
              "Splitting documents, code, and logs cleanly; generating embeddings; and combining vector similarity, keyword/BM25 search, and reranking with citations to keep responses grounded.",
            tags: ["Chunking", "Embeddings", "BM25", "Reranking", "Citations"],
          },
          {
            title: "Vector & Hybrid Storage",
            description:
              "Using pgvector alongside PostgreSQL or dedicated vector stores such as Qdrant, Pinecone, or Weaviate with metadata filtering and access control.",
            tags: ["pgvector", "PostgreSQL", "Qdrant", "Pinecone", "Weaviate"],
          },
        ],
      },
      {
        id: "agents-mcp",
        pillLabel: "Agents & MCP",
        title: "Tool Calling, Agents & MCP",
        summary:
          "Typed tools, explicit state, and human checkpoints before side effects — with MCP as a standard bridge between assistants and external systems.",
        topics: [
          {
            title: "Function/Tool Calling & Stateful Workflows",
            description:
              "Exposing safe, typed tools for API or database lookups, using state machines/graphs (LangGraph or custom state flows) with timeouts, retries, fallbacks, and human-in-the-loop approval before high-impact actions or external mutations.",
            tags: [
              "Tool calling",
              "LangGraph",
              "HITL",
              "Retries",
              "State machines",
            ],
          },
          {
            title: "Model Context Protocol (MCP)",
            description:
              "Standardizing connections between AI assistants/agents and external tools, APIs, and data sources for composable, auditable integrations.",
            tags: ["MCP", "Tool servers", "Agent runtime", "API bridges"],
          },
        ],
      },
    ],
  },
  skillGroups: [
    {
      title: "Languages",
      skills: [
        "Java",
        "SQL",
        "JavaScript",
        "TypeScript",
        "Python",
        "Shell Scripting",
      ],
    },
    {
      title: "Backend & Distributed Systems",
      skills: [
        "Spring Boot",
        "Microservices",
        "REST APIs",
        "Hibernate",
        "Design Patterns",
        "Kafka",
        "Dead Letter Queues (DLQ)",
        "Multithreading",
        "ExecutorService",
        "CompletableFuture",
        "Idempotent APIs",
        "Reconciliation",
        "Transactional Consistency",
      ],
    },
    {
      title: "Databases & Caching",
      skills: [
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Query Optimization",
        "Indexing",
      ],
    },
    {
      title: "Frontend",
      skills: [
        "React.js",
        "Redux Toolkit",
        "WebSockets",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: "Applied AI & Agents",
      skills: [
        "LLM APIs (OpenAI, Gemini, Claude)",
        "Structured / JSON Schema Outputs",
        "Context Engineering & Token Budgeting",
        "FastAPI · Pydantic · asyncio",
        "RAG · Chunking · Embeddings",
        "Hybrid Search (Vector + BM25) · Reranking",
        "pgvector · Qdrant · Pinecone · Weaviate",
        "Tool / Function Calling",
        "LangGraph & Stateful Agent Flows",
        "Human-in-the-Loop (HITL)",
        "Model Context Protocol (MCP)",
        "Eval Harnesses & AI Service Integration",
      ],
    },
    {
      title: "Cloud, DevOps & Observability",
      skills: [
        "Docker",
        "GitLab CI/CD",
        "Linux",
        "AWS (S3, EC2)",
        "Logstash",
        "Kibana",
      ],
    },
    {
      title: "Standards, Integrations & CS Fundamentals",
      skills: [
        "PayU Payment Gateway",
        "ISO 20022 XML & XSD Validation",
        "Data Structures & Algorithms",
        "500+ problems (LeetCode & GeeksforGeeks)",
        "Git",
        "Postman",
        "Agile",
      ],
    },
  ],
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Indian Institute of Information Technology, Basar",
    period: "Jul 2020 – May 2024",
    cgpa: "8.7",
    highlight:
      "500+ DSA problems solved on LeetCode & GeeksforGeeks",
  },
};