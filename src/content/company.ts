/** Central, editable source for partnership, methodology and technology claims. */

export const partnerships = {
  title: "Official Technology Partnerships",
  statement:
    "Operyx AI combines official Snowflake and Databricks partnerships with custom AI engineering to help businesses build modern data platforms, intelligent automation and scalable enterprise solutions.",
  supporting:
    "Operyx AI partners with Snowflake and Databricks to help organisations modernise data platforms, accelerate analytics, build AI-powered applications and deliver scalable enterprise data solutions.",
  /**
   * designation: use the exact wording from the partner portal.
   * logo: leave null until the approved badge is supplied, then set e.g. "/partners/snowflake.svg".
   */
  partners: [
    {
      id: "snowflake",
      name: "Snowflake",
      designation: "Official technology partner",
      logo: null as string | null,
      outcome: "Give analysts and AI applications one governed, well-performing source of data.",
      services: [
        "Data platform implementation and modernisation",
        "Data migration and warehouse optimisation",
        "Cost and performance optimisation",
        "Data pipelines and ELT/ETL",
        "Analytics-ready and AI-ready data architecture",
        "Secure data sharing and integration",
      ],
    },
    {
      id: "databricks",
      name: "Databricks",
      designation: "Official technology partner",
      logo: null as string | null,
      outcome: "Run large-scale data engineering and machine learning on a shared lakehouse.",
      services: [
        "Lakehouse architecture",
        "Data engineering and ETL/ELT",
        "Apache Spark and Delta Lake workloads",
        "Large-scale data processing",
        "Machine learning and AI workloads",
        "Data platform integration and optimisation",
      ],
    },
  ],
};

export const methodology = [
  { title: "Discover", desc: "Define the business problem, users, data and measures of success." },
  { title: "Design", desc: "Agree the architecture, controls, integrations and delivery plan." },
  { title: "Build", desc: "Develop in short stages and test against real examples." },
  { title: "Integrate & Deploy", desc: "Connect live systems, prepare users and release in phases." },
  { title: "Optimise & Support", desc: "Monitor results, fix issues and improve with feedback." },
];

export const technologyGroups = [
  { title: "AI models", desc: "Selected for quality, cost, latency and data requirements.", items: ["OpenAI", "Gemini", "Mistral", "AWS Bedrock"] },
  { title: "Cloud platforms", desc: "Built on the cloud you already use where possible.", items: ["AWS", "Azure", "Google Cloud"] },
  { title: "Data platforms", desc: "Warehouse, lakehouse, transformation and orchestration.", items: ["Snowflake", "Databricks", "Microsoft Fabric", "Apache Spark", "dbt", "Airflow"] },
  { title: "Analytics & observability", desc: "Reporting for the business, plus logs, traces and evaluation for AI systems.", items: ["Power BI", "Qlik", "Tableau"] },
  { title: "APIs & integrations", desc: "Applications and services that connect AI to your systems.", items: ["Python", "FastAPI", "React", "REST APIs"] },
];

/** Add an entry only with documented client approval. */
export const clientEngagements: { title: string; summary: string }[] = [];

/** Reference patterns, not client deployments. */
export const technicalShowcases = [
  { title: "Agent with human escalation", desc: "An agent works with scoped tools, checks each action against policy and sends uncertain cases to a review queue.", flow: "Request → plan → permitted tools → policy check → complete or escalate" },
  { title: "Retrieval with permissions and sources", desc: "Search is filtered by the user's access before the model answers, and every answer links to its source.", flow: "Question → access filter → retrieval → answer → source links" },
  { title: "Lakehouse pipeline for AI and BI", desc: "One tested pipeline feeds dashboards and AI applications, so both use the same definitions.", flow: "Sources → ingestion → tested models → governed tables → BI and AI" },
];
