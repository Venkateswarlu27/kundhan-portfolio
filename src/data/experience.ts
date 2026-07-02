export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "full-time";
  description: string;
  highlights: string[];
  tags: string[];
  current: boolean;
}

export const experiences: Experience[] = [
  {
    company: "Sabre Travel Technologies",
    role: "Senior Data Science Engineer",
    period: "2025 – Present",
    location: "Bengaluru, India",
    type: "full-time",
    description:
      "Part of the Data Intelligence team under SabreMosaic — Sabre's modern airline retailing platform. Own the DataHub data engineering layer serving 10+ global airline tenants, plus leading GenAI projects including RAG chatbots and conversation analytics pipelines.",
    highlights: [
      "Architected and maintain DataHub, a multi-tenant Medallion data platform (L1→L2→L3) on GCP processing millions of Offer/Order/Payment events daily for 10+ airlines",
      "Built the Travis Conversation Analytics Pipeline — reconstructs chatbot sessions from raw events and evaluates quality using Gemini Flash",
      "Engineered DW Air, a production RAG chatbot for airport operations using Dialogflow CX, Vertex AI embeddings, BigQuery vector store, and Gemini 2.5 Flash",
      "Leading development of the TPM Agent Platform — a multi-agent AI system automating Technical Program Management across Rally, Jira, SharePoint, and GitHub",
      "Write and maintain Cloud Composer Airflow DAGs, handle schema evolution for upstream Protobuf changes, and own end-to-end data validation (offer → order → payment → PNR lineage)",
      "Built real-time Looker dashboard for pipeline health monitoring across all tenant GCP projects",
    ],
    tags: [
      "GCP",
      "BigQuery",
      "Dataflow",
      "Pub/Sub",
      "Cloud Composer",
      "Vertex AI",
      "Gemini",
      "Dialogflow CX",
      "RAG",
      "Terraform",
      "Looker",
      "Python",
    ],
    current: true,
  },
  {
    company: "TransUnion GCC",
    role: "Data Engineer",
    period: "2024",
    location: "Hyderabad, India",
    type: "full-time",
    description:
      "Built large-scale PySpark data processing modules and led cloud cost optimization initiatives. Delivered a serverless billing automation pipeline on AWS serving the Brazil market.",
    highlights: [
      "Built reusable PySpark modules for parsing, cleansing, and enriching raw data at scale across Dataproc clusters",
      "Tuned Dataproc Spark jobs — dynamic allocation, autoscaling, job queuing — achieving 40% cloud cost reduction",
      "Delivered Brazil Billing Report: Python + AWS Lambda + OpenSearch pipeline processing 500K+ records daily with zero manual effort",
      "Automated daily report delivery via AWS EventBridge, S3, and email — replacing a fully manual process",
      "Engineered around OpenSearch's 65K bucket limit using a day-splitting query strategy",
    ],
    tags: [
      "PySpark",
      "Dataproc",
      "AWS Lambda",
      "OpenSearch",
      "S3",
      "EventBridge",
      "Python",
      "GCP",
    ],
    current: false,
  },
  {
    company: "Accenture",
    role: "Data Engineer",
    period: "2021 – 2024",
    location: "India",
    type: "full-time",
    description:
      "Three-year foundation in data engineering on GCP. Primary client was Diageo — one of the world's largest beverage alcohol companies — building and maintaining production data pipelines processing 50M+ rows per month.",
    highlights: [
      "Built and maintained GCP data pipelines (BigQuery, Dataflow, Cloud Composer) for Diageo processing 50M+ rows/month",
      "Designed ETL workflows using Apache Beam on Dataflow for distributed large-scale data processing",
      "Orchestrated pipelines with Cloud Composer (Airflow), managing scheduling, retries, and dependency chains",
      "Established data quality checks, monitoring, and alerting patterns used across the engagement",
    ],
    tags: [
      "GCP",
      "BigQuery",
      "Dataflow",
      "Apache Beam",
      "Cloud Composer",
      "Airflow",
      "Python",
      "SQL",
    ],
    current: false,
  },
];
