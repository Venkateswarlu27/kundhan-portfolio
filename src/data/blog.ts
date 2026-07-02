export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "medallion-architecture-multi-tenant-airline",
    title: "Medallion Architecture at Scale: Lessons from 10 Airlines on One Platform",
    excerpt:
      "How we designed a multi-tenant Bronze/Silver/Gold data lake on BigQuery for 10+ airlines with one Dataflow pipeline — schema evolution, partition strategies, and the isolation trade-offs we made.",
    date: "2025-06-01",
    readTime: "10 min read",
    tags: ["Data Engineering", "GCP", "BigQuery"],
    content: `
## The Problem

When Sabre onboards a new airline onto DataHub, we can't spin up a new pipeline per carrier — the operational overhead would be unsustainable at scale. The challenge is: how do you build one streaming pipeline that serves Virgin Australia, JetBlue, Air Serbia, and Riyadh Air simultaneously, with complete data isolation between tenants?

## The Architecture

DataHub uses a three-layer Medallion architecture on BigQuery, driven by a single Apache Beam / Dataflow pipeline:

**Bronze (L1)** — Raw, immutable Protobuf events from Pub/Sub. One BigQuery table per airline, partitioned by event_date, clustered by event_type. Schema is locked to the Protobuf definition — no transformation happens here. Retention: 90 days.

**Silver (L2)** — Cleansed, deduplicated, and type-cast events. Business-level validation runs here: null checks, enum validation, timestamp normalization. Airline isolation is enforced at the dataset level — each airline gets its own BQ dataset (e.g., \`datahub_virgin_australia_silver\`).

**Gold (L3)** — Aggregated, denormalized tables ready for Looker and downstream ML. Offer acceptance rates, booking funnel drop-off, seat selection patterns. This is what the airline's ops team actually queries.

## Schema Evolution

Protobuf is our wire format for a reason — it handles additive changes (new fields) gracefully. But we hit a real problem when a field's *type* changed between airline versions. Our approach:

1. All Dataflow jobs subscribe to a schema registry (Cloud Storage + Cloud Functions for versioning)
2. Every event carries a \`schema_version\` header
3. Bronze ingestion always succeeds — we write raw bytes alongside the parsed struct
4. Silver transformation applies version-specific parsing logic based on the header

This means schema migrations are zero-downtime: new version events flow into the same Bronze table, and Silver picks them up with the right parser.

## Partition and Clustering Strategy

For a table ingesting 5M+ events/day across 10 airlines, partition and clustering choices have a direct cost impact:

- **Partition by**: \`event_date\` (daily) — keeps partition count manageable, allows date-range pruning
- **Cluster by**: \`airline_code\`, \`event_type\` — the two most common filter dimensions in downstream queries

This combination reduced query costs by ~60% compared to our initial unpartitioned design.

## Key Learnings

- Tenant isolation at the dataset level (not table level) keeps IAM simple — one service account per airline, scoped to their dataset
- Never transform in Bronze — you will always need to reprocess, and having raw bytes available saves you every time
- Dataflow's \`FlexRS\` (Flexible Resource Scheduling) cut our streaming costs by 30% for non-latency-sensitive Silver transforms
    `,
  },
  {
    slug: "rag-on-gcp-airport-operations",
    title: "Building a Production RAG System for Airport Operations on GCP",
    excerpt:
      "The full architecture behind DW Air's GenAI chatbot: BigQuery as a vector store, Vertex AI reranking, Gemini 2.5 Flash for generation, and the query rewriting trick that cut hallucination by 60%.",
    date: "2025-05-10",
    readTime: "12 min read",
    tags: ["GenAI", "RAG", "Vertex AI"],
    content: `
## What We Built

DW Air is a Sabre airline client that needed a conversational interface for their airport operations team — think: "What's the current ground handling SLA for Terminal 3?" or "Show me all incidents in the last 72 hours for Gate B12." The data lives in BigQuery. The users are ops staff who don't write SQL.

## The RAG Pipeline

The system uses a three-stage retrieval pipeline before hitting Gemini for generation:

**Stage 1 — Query Rewriting (Gemini 2.0 Flash)**
The user's raw query is first rewritten by a lightweight model into 3-5 semantically distinct variants. This addresses vocabulary mismatch — "ground delay" and "tarmac hold" mean the same thing, but a naive vector search would miss one or the other.

**Stage 2 — Vector Retrieval (BigQuery + Vertex AI Embeddings)**
We embed all knowledge base documents using \`text-embedding-004\` and store them in a BigQuery table with the embedding as an \`ARRAY<FLOAT64>\` column. Retrieval uses BigQuery's \`VECTOR_SEARCH\` function — no separate vector database needed. We retrieve top-40 candidates per rewritten query, deduplicated by document ID.

**Stage 3 — Reranking (Vertex AI Reranker)**
The top-40 candidates go through Vertex AI's reranking model, which scores semantic relevance against the *original* query (not the rewritten variants). We keep top-20 for the context window.

**Generation (Gemini 2.5 Flash)**
The top-20 documents, the original query, and a system prompt with strict citation requirements go to Gemini 2.5 Flash. The model is instructed to only answer from the provided context and cite document IDs.

## The Hallucination Problem

Before adding query rewriting and reranking, our evaluation suite showed ~23% hallucination rate — the model confidently answered questions that weren't in the knowledge base. After:

- Query rewriting: -15% (better recall meant the right doc was actually in top-40)
- Reranking: -25% (wrong docs were filtered before reaching the context window)
- Strict citation prompting: -20% (model learned to say "I don't have information on this")

Net result: hallucination rate dropped from 23% to under 9%.

## Why BigQuery as a Vector Store?

The ops team's knowledge base (SOP documents, incident reports, gate assignments) already lived in BigQuery. Adding a separate vector database (Pinecone, Weaviate) would have meant a new dependency, new IAM, and a sync pipeline. BigQuery's \`VECTOR_SEARCH\` handles our scale (~500K documents, top-40 retrieval) in under 500ms at p95 — well within our latency budget.
    `,
  },
  {
    slug: "protobuf-schema-evolution-dataflow",
    title: "Protobuf Schema Evolution in Streaming Pipelines — The Right Way",
    excerpt:
      "Schema changes in Pub/Sub Protobuf pipelines are easy to break. Here's the forward/backward compatibility strategy we use to deploy schema updates to production without downtime.",
    date: "2025-04-22",
    readTime: "8 min read",
    tags: ["Streaming", "Protobuf", "Dataflow"],
    content: `
## The Risk

In a streaming pipeline, schema changes are uniquely dangerous. Unlike a batch job you can pause, a Pub/Sub → Dataflow → BigQuery pipeline is processing messages 24/7. A field rename or type change that's valid in isolation can silently corrupt hours of data or crash your Dataflow job mid-flight.

At Sabre, we manage Protobuf schemas for 10+ airlines. Here's the discipline we follow.

## Compatibility Rules (Non-Negotiable)

**Backward compatible (safe to deploy anytime):**
- Adding a new optional field
- Adding a new enum value
- Adding a new message type

**Forward compatible (requires coordination):**
- Removing a field (old producers still send it; new consumers must ignore it)
- Deprecating an enum value

**Never do without a full migration:**
- Renaming a field
- Changing a field's type
- Changing a field number

Protobuf's wire format is keyed by field *number*, not name. Renaming is safe (the number stays the same). Changing the number is catastrophic.

## Our Deployment Process

1. **Schema versioning**: Every \`.proto\` file is tagged with a semantic version in a Cloud Storage schema registry. The compiled descriptor is stored alongside.

2. **Header injection**: Every Pub/Sub message gets a \`schema_version\` attribute in its metadata (not in the payload — that would require schema knowledge to read it).

3. **Multi-version Dataflow**: During rollout, the Dataflow job runs in "dual-parse" mode: it attempts to parse with the new schema; on failure, it falls back to the previous schema. Both parsed correctly.

4. **Bronze immutability**: Raw Protobuf bytes are always written to BigQuery Bronze alongside the parsed struct. If a schema bug slips through, we reprocess from raw bytes — no data loss.

5. **Canary by airline**: We roll schema changes to one airline's Pub/Sub topic first, monitor Bronze write errors for 30 minutes, then promote to all airlines.

## The Lesson

The biggest mistake teams make is treating Protobuf schema changes like code changes — deploy and forget. In a streaming system, you need a migration window where old and new schema are simultaneously valid. Build that into your pipeline from day one.
    `,
  },
  {
    slug: "pyspark-cost-optimization-transunion",
    title: "40% Cloud Cost Reduction: PySpark Tuning on Dataproc",
    excerpt:
      "At TransUnion we cut cloud compute spend by 40% without touching the business logic. This post covers the executor tuning, shuffle partition strategy, and caching decisions that got us there.",
    date: "2025-03-15",
    readTime: "9 min read",
    tags: ["PySpark", "Dataproc", "Cost Optimization"],
    content: `
## The Starting Point

When I joined TransUnion's GCC data team, our Brazil billing pipeline was running on Dataproc with default Spark settings. 8-hour jobs, constantly spilling to disk, and a monthly GCP bill that made the finance team nervous. We had ~500M records per run.

No business logic changed. Here's how we cut costs by 40%.

## 1. Right-size Executor Memory

The default Dataproc executor memory is often oversized for the actual data being processed per task. We profiled the job using Spark UI's executor metrics and found:

- Peak executor memory usage: 6GB
- Configured executor memory: 16GB
- Result: 60% of provisioned memory was idle

We dropped to 8GB executors, doubled the executor count (same total memory), and improved parallelism significantly.

## 2. Shuffle Partition Tuning

This is the single biggest lever in PySpark. Default is 200 shuffle partitions — fine for small data, wrong for 500M rows.

Formula we use: \`num_partitions = max(num_executors * 2, total_data_size_MB / 128)\`

For our job: ~200GB post-shuffle data → 200,000 / 128 ≈ 1,560 partitions. We set \`spark.sql.shuffle.partitions=1600\`. Job time dropped 35%.

## 3. Predicate Pushdown and Partition Pruning

Our source data in GCS was unpartitioned Parquet. Spark was scanning 100% of files even for date-filtered queries. We repartitioned the source data by \`billing_date\` and \`state_code\` — the two most common filter dimensions.

With partition pruning, the same queries now scan 3% of the data.

## 4. Broadcast Join for Dimension Tables

The billing pipeline joins a 500M-row fact table against a 2M-row customer dimension. Spark's default is a sort-merge join — expensive for a table this asymmetric.

Setting \`spark.sql.autoBroadcastJoinThreshold=256MB\` let Spark broadcast the 2M-row dimension table to all executors, eliminating the shuffle entirely.

## 5. Caching the Right Tables

We had 3 transforms that each re-read the same base dataset from GCS. Caching the base dataset in memory (\`.cache()\` with \`MEMORY_AND_DISK_SER\`) eliminated 2 of 3 GCS reads.

## The Result

| Metric | Before | After |
|--------|--------|-------|
| Job duration | 8 hours | 4.5 hours |
| Dataproc spend | baseline | -40% |
| GCS read bytes | 600GB/run | 220GB/run |

Total savings: ~$12K/month. No business logic touched.
    `,
  },
  {
    slug: "multi-agent-ai-for-project-management",
    title: "Multi-Agent AI for Technical Project Management: Architecture & Trade-offs",
    excerpt:
      "The TPM Agent platform at Sabre uses Gemini 2.0 Flash + specialized sub-agents for risk detection, standup generation, and sprint retrospectives. Here's what worked, what didn't, and why.",
    date: "2025-02-28",
    readTime: "11 min read",
    tags: ["GenAI", "Multi-Agent", "LLM"],
    content: `
## Why Multi-Agent?

The TPM Agent Platform started as a simple summarization tool: feed it JIRA tickets, get a standup summary. It worked, but it was brittle — one prompt trying to do risk detection, priority sorting, dependency mapping, and natural language summarization simultaneously.

The problem with a single monolithic prompt is that it trades off all concerns against each other. Adding risk detection logic degraded summary quality. We switched to a multi-agent architecture where each agent owns one concern.

## The Agent Architecture

**Orchestrator (Gemini 2.0 Flash)**
Routes the user's request to the appropriate sub-agent or chains multiple agents. Maintains conversation history. Decides when to ask clarifying questions vs. proceed.

**JIRA Ingestion Agent**
Pulls sprint data via JIRA REST API. Normalizes ticket states, extracts story points, identifies blocked tickets, and outputs a structured JSON payload that all other agents consume. This agent never calls the LLM — it's pure data processing.

**Risk Detection Agent**
Specialized prompt focused only on identifying blockers, dependency conflicts, and velocity anomalies. Receives structured JIRA JSON. Outputs risk items with severity (P0/P1/P2) and recommended actions. We fine-tuned this prompt with 50 manually labeled historical sprints.

**Standup Generator Agent**
Takes risk items + JIRA JSON, generates a human-readable standup update. Structured output enforced via Gemini's JSON mode. Template variables are filled from the JIRA data; the LLM only handles natural language bridging.

**Retrospective Agent**
Triggered at sprint end. Analyzes velocity trends across last 3 sprints, identifies recurring blockers, and drafts a retrospective document. This agent has the longest context window — it needs historical data.

## What Worked

- **Specialization improves accuracy**: The risk detection agent, focused on one task with labeled examples in its prompt, was far more precise than the monolithic version.
- **JSON-mode outputs**: Enforcing structured outputs between agents eliminated parsing errors entirely.
- **Stateless agents**: Each agent receives full context per call. No shared mutable state means no debugging nightmare.

## What Didn't Work

- **Latency**: Chaining 3 agents for a standup generation adds ~4-6 seconds vs. a single-prompt approach. For async Slack messages it's fine; for a real-time chat interface it was too slow.
- **Cost**: Multi-agent chains multiply token costs. We added aggressive caching of the JIRA Ingestion Agent output (invalidated every 15 minutes) to keep costs manageable.
- **Orchestrator confusion**: Early versions of the orchestrator would sometimes call the wrong sub-agent for ambiguous queries. We fixed this by adding explicit routing rules (not LLM-based routing) for the 10 most common query patterns.

## The Trade-off

Multi-agent architecture is worth it when accuracy matters more than latency, and when the problem can be cleanly decomposed into independent concerns. For TPM automation — where a missed P0 risk is a real cost — the accuracy gains justified the complexity.
    `,
  },
];
