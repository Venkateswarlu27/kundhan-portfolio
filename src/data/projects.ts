export interface Project {
  slug: string;
  title: string;
  tagline: string;
  company: string;
  period: string;
  status: "production" | "in-development" | "completed";
  category: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  impact: string[];
  image: string;
  featured: boolean;
  color: string;
  icon: string;
}

export const projects: Project[] = [
  {
    slug: "datahub",
    title: "DataHub — Airline Analytics Platform",
    tagline:
      "Multi-tenant event-driven data platform serving 10+ airlines on GCP",
    company: "Sabre Travel Technologies",
    period: "2025 – Present",
    status: "production",
    category: "Data Platform",
    tags: ["GCP", "BigQuery", "Dataflow", "Pub/Sub", "Airflow", "Looker", "Terraform"],
    metrics: [
      { label: "Airlines Served", value: "10+" },
      { label: "Events / Day", value: "Millions" },
      { label: "Architecture", value: "Medallion L1→L3" },
      { label: "Data Domains", value: "Offer · Order · Payment · PNR" },
    ],
    description:
      "Central data platform for Sabre's SabreMosaic division — the engine behind modern airline retailing for carriers like Virgin Australia, JetBlue, Air Serbia, and Riyadh Air. Each airline is a fully isolated GCP project (tenant), with millions of events per day flowing through an IATA NDC offer-order lifecycle.",
    problem:
      "10+ airlines sharing a single retailing platform generate millions of daily events across 6 microservices (RMX, Offer Service, Order Service, OMS, SabreSonic PNR). Operational systems are optimized for transaction execution, not analytics. Business teams, product managers, and ML engineers needed a unified analytical view of the entire customer journey — from flight search to final booking.",
    solution:
      "Built and maintained DataHub, a Medallion-architecture data lake that passively captures every business event emitted by operational systems and progressively transforms raw operational data into analytics-ready business entities. Three processing layers: L1 (raw immutable Avro/JSON in GCS), L2 (structured BigQuery tables per domain: sm_offer.*, sm_order.*), and L3 (flattened, joined, derived analytical tables in sm_offer_order.* feeding Looker and ML pipelines).",
    architecture: [
      "Operational systems (RMX, OMS, Order Service, SabreSonic) emit Protobuf events to Pub/Sub",
      "Streaming Dataflow jobs deserialize Protobuf → Java POJO → JSON and write raw data to GCS (L1)",
      "Cloud Composer (Airflow) orchestrates batch ETL: L1 → L2 structured BigQuery tables",
      "L2 → L3 transformations flatten nested arrays, join business entities (offer_item_id bridges Offer↔Order), apply business rules, generate derived metrics",
      "L3 tables feed Looker dashboards, product analytics, Data Science models, and future GenAI applications",
      "Terraform manages infrastructure; Armada CI/CD handles deployments across 10+ tenant GCP projects",
    ],
    techStack: [
      "GCP",
      "BigQuery",
      "Pub/Sub",
      "Dataflow",
      "Apache Beam",
      "Cloud Composer",
      "Airflow",
      "GCS",
      "Looker",
      "Terraform",
      "Protobuf",
      "Avro",
      "Python",
      "SQL",
      "Java",
    ],
    impact: [
      "Eliminated need for business teams to query multiple operational microservices",
      "Enabled end-to-end lineage tracing from customer flight search to issued PNR",
      "Provided ML-ready datasets for predictive analytics and future AI-driven offer personalization",
      "Schema evolution handling ensures zero data loss when upstream Protobuf definitions change",
      "Looker dashboards serve real-time pipeline health monitoring across all airline tenants",
    ],
    image: "/projects/datahub.png",
    featured: true,
    color: "from-violet-500 to-indigo-600",
    icon: "database",
  },
  {
    slug: "travis",
    title: "Travis Conversation Analytics Pipeline",
    tagline:
      "GCP pipeline that reconstructs airline chatbot sessions and evaluates them with Gemini",
    company: "Sabre Travel Technologies",
    period: "2025",
    status: "production",
    category: "AI · Analytics",
    tags: ["GCP", "Gemini", "Dataflow", "BigQuery", "Pub/Sub", "Airflow", "GenAI"],
    metrics: [
      { label: "Pipeline Layers", value: "L1 → L2 → L3" },
      { label: "LLM Evaluator", value: "Gemini Flash" },
      { label: "Use Case", value: "Conversation QA" },
      { label: "Source Systems", value: "Travis Chatbot · Call Center" },
    ],
    description:
      "End-to-end conversation analytics platform for Travis — Sabre's airline-facing conversational AI. The system collects raw chatbot and call-center events, reconstructs complete multi-turn sessions, and uses Gemini to evaluate conversation quality at scale.",
    problem:
      "Thousands of daily user interactions with Travis Chatbot and Call Center systems generate millions of individual events (user messages, bot responses, feedback, exceptions, transaction timestamps). Analyzing these events in isolation provides no meaningful insight into customer experience. The business needed to know: Did the chatbot understand the user? Was the response helpful? Did the user complete their task?",
    solution:
      "Built a three-stage pipeline that ingests raw events, progressively structures them, and ultimately reconstructs entire conversations before running Gemini-powered quality evaluation. The L3 Conversation Builder stitches individual events by session_id into ordered conversation objects, which are then evaluated by Gemini Flash across multiple quality dimensions.",
    architecture: [
      "Travis Chatbot and Call Center events publish to Pub/Sub in real time",
      "Streaming Dataflow writes raw Avro files to GCS (L1) — immutable raw store",
      "Airflow DAG stages files and triggers batch Dataflow jobs: GCS → BigQuery L2 (event-level structured tables)",
      "L3 Conversation Builder aggregates all events by session_id, orders by timestamp, and assembles complete conversation objects",
      "Gemini Flash evaluates each conversation: helpfulness, relevance, coherence, task completion, abuse detection, user satisfaction",
      "Evaluation scores stored in BigQuery metrics tables and visualized in Looker dashboards",
    ],
    techStack: [
      "GCP",
      "Pub/Sub",
      "Dataflow",
      "Apache Beam",
      "Cloud Composer",
      "Airflow",
      "BigQuery",
      "GCS",
      "Vertex AI",
      "Gemini Flash",
      "Looker",
      "Python",
      "SQL",
      "Avro",
    ],
    impact: [
      "Enabled conversation-level quality metrics rather than isolated event analysis",
      "Automated LLM evaluation at scale — no manual review required",
      "Business teams can track chatbot quality trends, identify failure patterns, and drive model improvements",
      "Decoupled analytics pipeline from chatbot runtime — zero impact on response latency",
      "Foundation dataset for future chatbot fine-tuning and A/B testing",
    ],
    image: "/projects/travis.png",
    featured: true,
    color: "from-cyan-500 to-blue-600",
    icon: "message-square",
  },
  {
    slug: "dwair",
    title: "DW Air Chatbot — RAG on GCP",
    tagline:
      "Enterprise RAG chatbot for airport operations agents backed by Dialogflow CX and Gemini",
    company: "Sabre Travel Technologies",
    period: "2025",
    status: "production",
    category: "GenAI · RAG",
    tags: ["RAG", "Vertex AI", "Gemini", "BigQuery", "Dialogflow CX", "Cloud Composer", "GCP"],
    metrics: [
      { label: "Vector Store", value: "BigQuery" },
      { label: "LLM", value: "Gemini 2.5 Flash" },
      { label: "Retrieval", value: "Top-40 → Rerank → Top-20" },
      { label: "Sources", value: "SharePoint Docs" },
    ],
    description:
      "Production RAG (Retrieval-Augmented Generation) chatbot that enables airport agents to ask natural language questions about Digital Workspace Air documentation. Built entirely on GCP with a multi-project architecture separating concerns across ingestion, AI/ML, streaming, data, and observability.",
    problem:
      "Airport operations agents needed instant answers from hundreds of constantly-updated Digital Workspace Air documents (user guides, release notes, FAQs, operational runbooks). Traditional keyword search was insufficient — agents needed semantic understanding across documents that change frequently.",
    solution:
      "Designed and built a two-pipeline system: an offline knowledge ingestion pipeline (Cloud Composer syncs SharePoint → chunks documents → generates Vertex AI embeddings → indexes into BigQuery vector store) and an online runtime RAG pipeline (Dialogflow CX → Cloud Function → query rewrite → BigQuery vector search → Vertex AI reranker → Gemini 2.5 Flash response with citations).",
    architecture: [
      "Knowledge Ingestion: Airflow DAG fetches updated documents from SharePoint, chunks text, generates Vertex AI embeddings, and stores vectors in BigQuery (rag_index_unstructured)",
      "Runtime RAG: Airport agent query → Dialogflow CX → Cloud Function (main.py) entry point",
      "Query Rewriting: Gemini 2.0 Flash rewrites terse agent queries into descriptive search queries",
      "Vector Search: Query embedded and compared against 500K+ document chunk vectors in BigQuery — top 40 candidates retrieved",
      "AI Reranking: Vertex AI reranker scores candidates by true relevance — top 20 passed to LLM",
      "Gemini 2.5 Flash generates grounded answer with citations from top-20 chunks",
      "Analytics: Chat events → Pub/Sub → Dataflow → BigQuery → Looker dashboards",
    ],
    techStack: [
      "GCP",
      "Dialogflow CX",
      "Cloud Functions",
      "Vertex AI",
      "Gemini 2.5 Flash",
      "Gemini 2.0 Flash",
      "BigQuery",
      "Cloud Composer",
      "Airflow",
      "Pub/Sub",
      "Dataflow",
      "GKE",
      "Looker",
      "Python",
      "SharePoint API",
    ],
    impact: [
      "Airport agents get instant, citation-backed answers from live documentation — no manual searching",
      "Offline ingestion pipeline keeps knowledge base synchronized without affecting runtime latency",
      "Two-stage retrieval (vector search + AI reranking) significantly improves answer precision over basic similarity search",
      "Analytics pipeline provides visibility into agent query patterns, unanswered questions, and documentation gaps",
      "Fully serverless runtime — no idle infrastructure costs",
    ],
    image: "/projects/dwair.png",
    featured: true,
    color: "from-emerald-500 to-teal-600",
    icon: "bot",
  },
  {
    slug: "tpm-agent",
    title: "TPM Agent Platform",
    tagline:
      "Internal AI-powered platform automating Technical Program Management across the SDLC",
    company: "Sabre Travel Technologies",
    period: "2024 – Present",
    status: "in-development",
    category: "Multi-Agent AI",
    tags: ["GenAI", "Multi-Agent", "Python", "Rally", "SharePoint", "Jira"],
    metrics: [
      { label: "Engineering Complete", value: "~75%" },
      { label: "Agent Types", value: "4 Specialized" },
      { label: "Data Sources", value: "Rally · Jira · SharePoint · Git" },
      { label: "Automation", value: "Story Gen · KPI · Docs" },
    ],
    description:
      "Internal AI-assisted platform designed to reduce manual effort in Technical Program Management. Instead of another project management tool, it acts as an intelligent orchestration layer that assists Product Managers and TPMs across planning, execution, analytics, and documentation — all driven by a multi-agent architecture.",
    problem:
      "Product development information is fragmented across Rally, Jira, SharePoint, GitHub, and internal databases. PMs and TPMs spend significant time manually collecting requirements, writing user stories, tracking progress, generating reports, and maintaining documentation — all repetitive, disconnected, and error-prone.",
    solution:
      "Multi-agent platform with a central TPM Orchestration Agent coordinating four specialized agents: Requirement Agent (scope gathering + story drafting), KPI Reporting Agent (metrics + dashboards), Dependency Manager Agent (cross-feature tracking), and Document Maintenance Agent (automated spec generation). Each agent connects to enterprise systems and produces structured engineering artifacts.",
    architecture: [
      "TPM Orchestration Agent coordinates workflow across all specialized sub-agents",
      "Scope Gathering Agent connects to Rally (epics, features) and GitHub/Wiki (design docs) to consolidate project context",
      "Story Drafting Agent converts approved scope into implementation-ready user stories with acceptance criteria",
      "KPI Reporting Agent aggregates metrics from Rally/Jira sprint data and generates business-readable progress reports",
      "Document Maintenance Agent scans GitDocs and SharePoint, detects outdated content, and generates updated functional specifications",
      "Feedback loop: PM/TPM approval gates between each stage ensure quality before automation proceeds",
    ],
    techStack: [
      "Python",
      "Vertex AI",
      "Gemini",
      "Rally API",
      "Jira API",
      "SharePoint API",
      "GitHub API",
      "Google Docs API",
      "Multi-agent orchestration",
      "GCP",
    ],
    impact: [
      "Reduces story writing from hours to minutes — agent generates sprint-ready backlog from approved scope",
      "Automated KPI reports eliminate manual status update cycles",
      "Documentation stays synchronized with engineering work — no separate manual maintenance",
      "Enables TPMs to focus on decision-making rather than information consolidation",
      "Foundation for future predictive project analytics and risk detection",
    ],
    image: "/projects/tpm-agent.png",
    featured: false,
    color: "from-orange-500 to-amber-600",
    icon: "cpu",
  },
  {
    slug: "brazil-billing",
    title: "Brazil Billing Automation Pipeline",
    tagline:
      "Serverless AWS pipeline processing 500K+ daily billing records with zero manual effort",
    company: "TransUnion GCC",
    period: "2024",
    status: "completed",
    category: "Serverless · AWS",
    tags: ["AWS Lambda", "OpenSearch", "Python", "S3", "EventBridge", "Elasticsearch"],
    metrics: [
      { label: "Records / Day", value: "500K+" },
      { label: "Manual Effort", value: "Zero" },
      { label: "Cloud Cost Reduction", value: "40%" },
      { label: "Services", value: "Auth + Verification" },
    ],
    description:
      "Automated daily billing pipeline for TransUnion's Brazil market — covering Authentication Service (AS) and Verification Service (VS) usage billed to ClearTech (local partner). The pipeline replaced a fully manual process with a serverless, scheduled system delivering reports to the product team every day.",
    problem:
      "Brazil's growing telecom market (via partner ClearTech → regulator ABR) required daily billing reports for AS and VS services. Data lived in OpenSearch as raw TDR (Transaction Detailed Records) JSON logs. No existing automation existed — reports were generated manually. With 500K+ daily records and a need for Max TPS calculations across 86,400 one-second buckets, OpenSearch's 65,535 bucket limit blocked naive implementations.",
    solution:
      "Built a Python-based serverless pipeline on AWS Lambda that queries OpenSearch with optimized Elasticsearch aggregations, transforms and formats billing metrics, and delivers reports automatically. Solved the bucket limit constraint by splitting daily queries into two 12-hour windows, halving bucket count per query. AWS EventBridge schedules daily execution, S3 stores output, and email delivery provides reports to product and analytics teams.",
    architecture: [
      "AWS EventBridge triggers Lambda on a daily schedule",
      "Lambda connects to OpenSearch and runs Elasticsearch aggregation queries (replaced slow SQL)",
      "Daily period split into two 12-hour windows to stay within OpenSearch 65,535 bucket limit",
      "Pipeline calculates: Total record counts (AS/VS), Max TPS (transactions per second), Pairs (VS-specific metric), Region and customer-level breakdowns",
      "Output formatted into structured billing report (region-level, customer-level, service-type breakdown)",
      "Report stored in S3, emailed to product team and analytics stakeholders",
      "Domo consumes S3 report for dashboards and downstream customer insights",
    ],
    techStack: [
      "AWS Lambda",
      "OpenSearch",
      "Elasticsearch Query DSL",
      "AWS EventBridge",
      "Amazon S3",
      "Python",
      "Boto3",
      "Domo",
    ],
    impact: [
      "500K+ records processed daily with zero manual intervention",
      "Eliminated daily manual report generation work across the team",
      "Switched from slow SQL to Elasticsearch queries — significantly faster execution",
      "Innovative day-splitting strategy worked around OpenSearch bucket limits without infrastructure changes",
      "Report enables product team to identify customers not using VS and drive expansion revenue",
    ],
    image: "/projects/brazil-billing.png",
    featured: false,
    color: "from-yellow-500 to-orange-600",
    icon: "zap",
  },
  {
    slug: "diageo",
    title: "Diageo Data Pipeline — GCP",
    tagline: "50M row/month GCP data pipeline for Diageo built at Accenture",
    company: "Accenture",
    period: "2021 – 2024",
    status: "completed",
    category: "Data Engineering",
    tags: ["GCP", "BigQuery", "Dataflow", "Cloud Composer", "Python", "SQL"],
    metrics: [
      { label: "Volume", value: "50M rows/month" },
      { label: "Client", value: "Diageo" },
      { label: "Platform", value: "GCP" },
      { label: "Experience Built", value: "3 Years" },
    ],
    description:
      "Foundation data engineering work at Accenture for Diageo — one of the world's largest beverage alcohol companies. Built and maintained GCP-based data pipelines processing 50M+ rows per month, establishing core expertise in BigQuery, Dataflow, and Cloud Composer that underpins all subsequent work.",
    problem:
      "Diageo needed scalable, reliable data pipelines to consolidate and process large volumes of operational data across multiple markets and product lines for analytics and business intelligence.",
    solution:
      "Designed and built ETL pipelines on GCP using Dataflow for distributed processing, BigQuery as the analytical warehouse, and Cloud Composer for orchestration. Established reusable pipeline patterns, data quality checks, and monitoring that formed the engineering foundation for 3 years of production data engineering.",
    architecture: [
      "Cloud Composer (Airflow) orchestrates pipeline scheduling and dependency management",
      "Dataflow handles large-scale distributed data processing (Apache Beam pipelines)",
      "BigQuery serves as the analytical data warehouse for business reporting",
      "Python-based transformation logic with SQL for analytical queries",
      "Monitoring and alerting for pipeline health and data quality",
    ],
    techStack: [
      "GCP",
      "BigQuery",
      "Dataflow",
      "Apache Beam",
      "Cloud Composer",
      "Airflow",
      "Python",
      "SQL",
    ],
    impact: [
      "50M+ rows processed monthly with production reliability",
      "Built core data engineering expertise in GCP stack that enabled progression to senior roles",
      "Established reusable pipeline patterns and best practices applied in all subsequent work",
      "3 years of production data engineering across multiple client domains",
    ],
    image: "/projects/diageo.png",
    featured: false,
    color: "from-slate-500 to-gray-600",
    icon: "layers",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
