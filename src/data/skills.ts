export interface SkillGroup {
  category: string;
  icon: string;
  skills: { name: string; level: "expert" | "proficient" | "familiar" }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Cloud Platforms",
    icon: "cloud",
    skills: [
      { name: "Google Cloud Platform", level: "expert" },
      { name: "BigQuery", level: "expert" },
      { name: "Cloud Composer", level: "expert" },
      { name: "Pub/Sub", level: "expert" },
      { name: "GCS", level: "proficient" },
      { name: "GKE", level: "proficient" },
      { name: "Cloud Functions", level: "proficient" },
      { name: "AWS Lambda", level: "proficient" },
      { name: "Amazon S3", level: "proficient" },
      { name: "AWS EventBridge", level: "proficient" },
    ],
  },
  {
    category: "Data Processing",
    icon: "zap",
    skills: [
      { name: "Apache Beam / Dataflow", level: "expert" },
      { name: "PySpark", level: "expert" },
      { name: "Apache Airflow", level: "expert" },
      { name: "Dataproc", level: "proficient" },
      { name: "Kafka", level: "familiar" },
    ],
  },
  {
    category: "AI Engineering",
    icon: "cpu",
    skills: [
      { name: "RAG Pipelines", level: "expert" },
      { name: "Vertex AI", level: "expert" },
      { name: "Gemini API (2.0 / 2.5 Flash)", level: "proficient" },
      { name: "Vector Search", level: "proficient" },
      { name: "Embedding Generation", level: "proficient" },
      { name: "Dialogflow CX", level: "proficient" },
      { name: "Prompt Engineering", level: "proficient" },
      { name: "LLM Evaluation", level: "proficient" },
      { name: "Multi-agent Systems", level: "familiar" },
    ],
  },
  {
    category: "Databases & Storage",
    icon: "database",
    skills: [
      { name: "BigQuery", level: "expert" },
      { name: "Cloud Storage (GCS)", level: "proficient" },
      { name: "OpenSearch / Elasticsearch", level: "proficient" },
      { name: "Amazon Redshift", level: "proficient" },
      { name: "Firestore", level: "familiar" },
    ],
  },
  {
    category: "Languages",
    icon: "code",
    skills: [
      { name: "Python", level: "expert" },
      { name: "SQL", level: "expert" },
      { name: "Java (Protobuf/POJO)", level: "familiar" },
    ],
  },
  {
    category: "System Design",
    icon: "layers",
    skills: [
      { name: "Event-Driven Architecture", level: "expert" },
      { name: "Medallion Architecture (L1/L2/L3)", level: "expert" },
      { name: "Multi-Tenant Platforms", level: "expert" },
      { name: "Streaming Pipelines", level: "expert" },
      { name: "Schema Evolution", level: "proficient" },
      { name: "Data Lineage", level: "proficient" },
      { name: "CDC (Change Data Capture)", level: "proficient" },
      { name: "Batch + Streaming Hybrid", level: "proficient" },
      { name: "Protobuf / Avro", level: "proficient" },
      { name: "IATA NDC Offer-Order Model", level: "familiar" },
    ],
  },
  {
    category: "DevOps & Infrastructure",
    icon: "settings",
    skills: [
      { name: "Terraform", level: "proficient" },
      { name: "Cloud Build", level: "proficient" },
      { name: "CI/CD Pipelines", level: "proficient" },
      { name: "GitHub Actions", level: "proficient" },
      { name: "Docker", level: "proficient" },
      { name: "Observability", level: "proficient" },
      { name: "Looker / LookML", level: "familiar" },
      { name: "Domo", level: "familiar" },
    ],
  },
];
