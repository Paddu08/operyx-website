export type Offering = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  problems: string[];
  builds: { title: string; desc: string }[];
  workflow: { label: string; detail: string }[];
  integrations: string[];
  governance: string[];
  /** Slug of a labelled solution demonstration in case-studies.ts */
  demoSlug?: string;
  /** Show Snowflake / Databricks partnership content */
  showPartners?: boolean;
  faqs: { q: string; a: string }[];
};

export const services: Offering[] = [
  {
    slug: "custom-ai-development",
    name: "Custom AI Development",
    metaTitle: "Custom AI Development Services",
    metaDescription:
      "Custom AI applications designed, built and deployed around your workflows, data and systems, from discovery to production support.",
    headline: "Custom AI built around how your business works",
    summary:
      "We design, build and deploy AI applications around your processes, data and systems, with one accountable team from business problem to production.",
    problems: [
      "Off-the-shelf AI tools do not fit the way your teams actually work.",
      "Pilots look promising but never connect to live systems or real users.",
      "Business, data and engineering work is split across several suppliers, and nobody owns the result.",
    ],
    builds: [
      { title: "Custom AI applications", desc: "Purpose-built tools for a defined business process, with interfaces your teams can use day to day." },
      { title: "Enterprise copilots", desc: "Assistants that answer, draft and summarise from approved company knowledge." },
      { title: "AI agents", desc: "Agents that use tools, complete multi-step tasks and escalate to people when needed." },
      { title: "AI inside existing products", desc: "Models added to the software you already run, through APIs and services." },
    ],
    workflow: [
      { label: "Request", detail: "A user or system submits a task" },
      { label: "Context", detail: "Relevant records and documents are retrieved" },
      { label: "Reasoning", detail: "A model drafts an answer or action" },
      { label: "Review", detail: "Rules or a person approve it" },
      { label: "Action", detail: "The result is written back to your systems" },
    ],
    integrations: ["OpenAI", "Gemini", "Mistral", "AWS Bedrock", "Python", "FastAPI", "React", "REST APIs"],
    governance: [
      "Access, data handling and hosting requirements are agreed during design.",
      "Outputs are evaluated against examples from your own process before release.",
      "Human approval is placed at the steps where an error would matter most.",
    ],
    demoSlug: "enterprise-supply-chain-network",
    faqs: [
      { q: "Where does a project start?", a: "With discovery. We define the business problem, the users, the data available and how success will be judged before proposing an architecture." },
      { q: "Which AI model will you use?", a: "The choice depends on quality, cost, latency and where your data may be processed. We compare options against your use case." },
      { q: "Can you work with our existing team?", a: "Yes. We can own delivery end to end or work alongside your in-house engineers and other suppliers." },
    ],
  },
  {
    slug: "agentic-ai-development",
    name: "Agentic AI Development",
    metaTitle: "Agentic AI Development",
    metaDescription:
      "AI agents with tool use, workflow orchestration, evaluation, guardrails and human escalation, connected to your enterprise systems.",
    headline: "AI agents that complete work, within limits you set",
    summary:
      "We build agents that plan, use tools and coordinate multi-step workflows, with guardrails, evaluation and a clear route to a person.",
    problems: [
      "Chatbots answer questions but cannot finish the task.",
      "Staff copy information between systems to complete routine requests.",
      "Teams hesitate to automate because they cannot see or control what an agent does.",
    ],
    builds: [
      { title: "Tool-using agents", desc: "Agents that look up records, call APIs and prepare transactions with scoped permissions." },
      { title: "Workflow orchestration", desc: "Single or multi-agent flows with defined state, retries and handoffs." },
      { title: "Evaluation and guardrails", desc: "Test sets, policy checks and limits that apply before an action is taken." },
      { title: "Human escalation", desc: "Review queues that give people the context behind each recommendation." },
    ],
    workflow: [
      { label: "Goal", detail: "The agent receives a defined task" },
      { label: "Plan", detail: "It selects steps and permitted tools" },
      { label: "Act", detail: "It queries systems and prepares changes" },
      { label: "Check", detail: "Guardrails test the proposed action" },
      { label: "Complete or escalate", detail: "It finishes, or hands over to a person" },
    ],
    integrations: ["OpenAI", "Gemini", "Mistral", "AWS Bedrock", "CRM and ERP APIs", "Ticketing systems", "Python", "FastAPI"],
    governance: [
      "Each agent is limited to the tools and data its task requires.",
      "High-impact actions can require approval before they run.",
      "Agent steps can be recorded so teams can review what happened and why.",
    ],
    demoSlug: "regional-logistics-provider",
    faqs: [
      { q: "How is an agent different from a chatbot?", a: "A chatbot responds with text. An agent can also take steps in other systems, such as looking up an order or preparing an update." },
      { q: "How do you stop an agent doing the wrong thing?", a: "We restrict its tools, test it against known cases, check actions against rules and require approval where the risk justifies it." },
      { q: "Which process should we choose first?", a: "Look for a frequent, multi-step task with clear rules, accessible data and a person who can judge the result." },
    ],
  },
  {
    slug: "voice-ai-development",
    name: "Voice AI Development",
    metaTitle: "Enterprise Voice AI Development",
    metaDescription:
      "Voice AI for contact centres, reception, appointments, customer support, sales qualification and renewal reminders, with human handover.",
    headline: "Voice AI that handles calls and knows when to hand over",
    summary:
      "We build inbound and outbound voice agents for contact centres, reception, scheduling and support, connected to the systems your teams use.",
    problems: [
      "Callers wait in queues for simple, repeatable requests.",
      "Calls outside office hours go unanswered.",
      "Agents spend time on routine calls and after-call notes.",
    ],
    builds: [
      { title: "AI contact centre and support", desc: "Inbound agents that identify intent, answer common questions and route the rest." },
      { title: "AI receptionist and appointments", desc: "Call answering, booking, rescheduling and reminders." },
      { title: "Outbound and sales qualification", desc: "Permission-based outreach, lead qualification and renewal reminders." },
      { title: "Voice knowledge assistant", desc: "Spoken answers drawn from approved company information." },
    ],
    workflow: [
      { label: "Call", detail: "A customer calls or receives a call" },
      { label: "Understand", detail: "Speech is transcribed and intent identified" },
      { label: "Look up", detail: "The agent checks calendar, CRM or knowledge" },
      { label: "Resolve", detail: "It answers, books or updates a record" },
      { label: "Hand over", detail: "Complex calls pass to a person with a summary" },
    ],
    integrations: ["Telephony platforms", "CRM systems", "Calendars", "Help desks", "Knowledge bases", "REST APIs"],
    governance: [
      "Call disclosure, consent and recording rules are defined for each market.",
      "Handover triggers are agreed before launch.",
      "Transcripts and recordings follow the retention rules you set.",
    ],
    faqs: [
      { q: "Can callers reach a person?", a: "Yes. We design handover for direct requests, low confidence and topics you decide should always go to staff." },
      { q: "Can it use our existing phone number?", a: "Often, depending on your telephony provider. We confirm the options during discovery." },
      { q: "Do you support more than one language?", a: "Language support depends on the speech and language models selected. We test the languages and accents you need before committing." },
    ],
  },
  {
    slug: "ai-workflow-automation",
    name: "AI Workflow Automation",
    metaTitle: "AI Workflow Automation",
    metaDescription:
      "Automate documents, approvals and business processes by combining AI judgment with deterministic rules and system integration.",
    headline: "Automate the process, not just one step of it",
    summary:
      "We combine AI judgment with deterministic rules to automate documents, approvals and handoffs across the systems you already use.",
    problems: [
      "Teams re-key data from emails, PDFs and forms.",
      "Approvals stall in inboxes with no clear status.",
      "Rule-based automation breaks when an input does not match the template.",
    ],
    builds: [
      { title: "Document processing", desc: "Classification, extraction and validation for invoices, forms, contracts and reports." },
      { title: "Approval workflows", desc: "Routing based on rules, with summaries that help approvers decide." },
      { title: "Business process automation", desc: "End-to-end flows across finance, operations, HR and customer service." },
      { title: "Systems integration", desc: "Connections that keep records consistent across applications." },
    ],
    workflow: [
      { label: "Receive", detail: "An email, form or file arrives" },
      { label: "Extract", detail: "AI reads and structures the content" },
      { label: "Validate", detail: "Rules check it against your records" },
      { label: "Approve", detail: "Exceptions go to the right person" },
      { label: "Update", detail: "Systems and stakeholders are updated" },
    ],
    integrations: ["ERP systems", "CRM systems", "Email", "Document storage", "Python", "FastAPI", "REST APIs"],
    governance: [
      "Fixed business rules stay deterministic instead of being left to a model.",
      "Low-confidence results go to a person.",
      "Approvals and changes can be logged for later review.",
    ],
    demoSlug: "multi-specialty-hospital-group",
    faqs: [
      { q: "When do you use AI and when do you use rules?", a: "Rules suit decisions with a fixed answer. AI suits unstructured content and judgment. Most useful workflows need both." },
      { q: "Do we need to replace our current systems?", a: "Usually not. We integrate through APIs, files or databases where the systems allow it." },
      { q: "What happens to exceptions?", a: "They go to a review queue with the source document and the reason they were flagged." },
    ],
  },
  {
    slug: "generative-ai-rag",
    name: "Generative AI & RAG",
    metaTitle: "Generative AI & RAG Development",
    metaDescription:
      "Generative AI and retrieval-augmented generation that answers from your approved content, with sources, access controls and evaluation.",
    headline: "Generative AI grounded in your own knowledge",
    summary:
      "We build retrieval-augmented generation systems that find approved content, answer from it and show people where the answer came from.",
    problems: [
      "Useful knowledge is spread across drives, wikis and inboxes.",
      "General AI tools give confident answers without a source.",
      "Not every employee should see every document.",
    ],
    builds: [
      { title: "Knowledge assistants", desc: "Question answering over policies, manuals, contracts and support content." },
      { title: "Retrieval pipelines", desc: "Ingestion, chunking, indexing and search tuned to your documents." },
      { title: "Drafting and summarisation", desc: "First drafts and summaries built from approved sources." },
      { title: "Answer evaluation", desc: "Test questions that measure retrieval and answer quality as content changes." },
    ],
    workflow: [
      { label: "Ingest", detail: "Approved content is prepared and indexed" },
      { label: "Ask", detail: "A user asks a question" },
      { label: "Retrieve", detail: "Permitted passages are found" },
      { label: "Answer", detail: "The model responds with sources" },
      { label: "Improve", detail: "Feedback and tests guide changes" },
    ],
    integrations: ["OpenAI", "Gemini", "Mistral", "AWS Bedrock", "Document storage", "Vector search", "FastAPI", "React"],
    governance: [
      "Retrieval can respect the document permissions you already have.",
      "Answers can cite sources, and decline when no source supports a response.",
      "Content owners decide what enters the knowledge base.",
    ],
    demoSlug: "global-healthcare-network",
    faqs: [
      { q: "Does RAG stop incorrect answers?", a: "It reduces them but does not remove them. Source links, evaluation and clear limits help people check important answers." },
      { q: "Do you need to train a model on our data?", a: "Often not. RAG retrieves your content when a question is asked, so updates do not require retraining." },
      { q: "What content works best?", a: "Current, well-owned documents. Discovery includes a review of quality, duplicates and access rules." },
    ],
  },
  {
    slug: "healthcare-ai",
    name: "Healthcare AI",
    metaTitle: "Healthcare AI Development",
    metaDescription:
      "AI medical scribe, SOAP notes, ICD-10 assistance, CPT suggestions, patient follow-up and revenue cycle workflows with clinician review.",
    headline: "Healthcare AI that keeps clinicians in control",
    summary:
      "We build documentation, coding support and patient workflow tools that prepare work for clinical and administrative staff to review.",
    problems: [
      "Clinicians spend too much of the day on documentation.",
      "Coding and billing teams chase missing information.",
      "Follow-ups and appointments depend on manual calls.",
    ],
    builds: [
      { title: "AI medical scribe", desc: "Draft clinical documentation and SOAP notes from consultations for clinician approval." },
      { title: "Coding assistance", desc: "ICD-10 assistance and CPT suggestions with supporting text for coder review." },
      { title: "Patient follow-up", desc: "Appointment automation, reminders and follow-up workflows." },
      { title: "Revenue cycle workflows", desc: "Support for documentation checks, claim preparation and denial follow-up." },
    ],
    workflow: [
      { label: "Consult", detail: "The conversation is captured with consent" },
      { label: "Draft", detail: "A structured SOAP note is prepared" },
      { label: "Suggest", detail: "Possible ICD-10 and CPT codes are listed" },
      { label: "Review", detail: "Clinician and coder edit and approve" },
      { label: "Record", detail: "Approved content goes to the record system" },
    ],
    integrations: ["EHR systems", "Practice management", "Scheduling", "Billing systems", "Telephony", "REST APIs"],
    governance: [
      "Clinical notes and codes are suggestions until a qualified person approves them.",
      "Regulatory, privacy and hosting requirements are confirmed with your compliance team for each project.",
      "Do not send patient information through our website enquiry forms.",
    ],
    demoSlug: "multi-specialty-hospital-group",
    faqs: [
      { q: "Does the AI make clinical decisions?", a: "No. These tools prepare drafts and suggestions. Qualified staff remain responsible for review and decisions." },
      { q: "Can it connect to our EHR?", a: "That depends on the interfaces your EHR provides. We assess them during discovery." },
      { q: "How is compliance handled?", a: "We identify the rules that apply to your organisation and location, then agree the controls and responsibilities with your compliance team." },
    ],
  },
  {
    slug: "data-engineering",
    name: "AI & Data Engineering",
    metaTitle: "AI & Data Engineering: Snowflake and Databricks",
    metaDescription:
      "Data engineering with Snowflake, Databricks, dbt, Airflow and Spark: pipelines, cloud data platforms, BI and AI-ready data.",
    headline: "Data platforms ready for analytics and AI",
    summary:
      "We build the pipelines, models and platforms that turn scattered operational data into a dependable base for reporting and AI.",
    problems: [
      "Reports disagree because each team prepares its own data.",
      "Pipelines fail without warning and take days to repair.",
      "AI projects stall because the data is not accessible or reliable.",
    ],
    builds: [
      { title: "Pipelines and orchestration", desc: "Batch and streaming ELT/ETL with Airflow, Apache Spark and dbt." },
      { title: "Warehouse and lakehouse", desc: "Data platforms on Snowflake and Databricks, modelled around business questions." },
      { title: "BI and analytics", desc: "Governed datasets and dashboards in Power BI, Qlik and Tableau." },
      { title: "AI-ready data", desc: "Prepared features, documents and APIs for models and agents." },
    ],
    workflow: [
      { label: "Connect", detail: "Applications, files and APIs" },
      { label: "Ingest", detail: "Batch or streaming pipelines" },
      { label: "Transform", detail: "Tested, documented data models" },
      { label: "Serve", detail: "Warehouse, lakehouse and APIs" },
      { label: "Use", detail: "BI, machine learning and AI agents" },
    ],
    integrations: ["Snowflake", "Databricks", "Microsoft Fabric", "dbt", "Airflow", "Apache Spark", "Power BI", "Qlik", "Tableau", "AWS", "Azure", "Google Cloud"],
    governance: [
      "Data quality tests run as part of the pipeline.",
      "Access is designed around roles and the sensitivity of the data.",
      "Lineage and ownership are documented for key datasets.",
    ],
    demoSlug: "manufacturing-enterprise",
    showPartners: true,
    faqs: [
      { q: "Should we choose Snowflake or Databricks?", a: "It depends on your workloads, skills and existing cloud. Some organisations use both. We compare them against your requirements." },
      { q: "Can you improve an existing platform?", a: "Yes. We can review pipelines, data models, performance and cost, then prioritise changes." },
      { q: "Do we need a data platform before starting AI?", a: "Not always. A focused use case may need only a few reliable sources. We scope the data work to the outcome." },
    ],
  },
  {
    slug: "cloud-data-platforms",
    name: "Cloud Data Platforms",
    metaTitle: "Cloud Data Platform Implementation",
    metaDescription:
      "Design and implementation of warehouse and lakehouse platforms on Snowflake, Databricks, AWS, Azure and Google Cloud.",
    headline: "A cloud data platform designed for your workloads",
    summary:
      "We design and implement warehouse and lakehouse platforms with the security, cost and performance choices made deliberately.",
    problems: [
      "Existing infrastructure cannot keep up with data volume or demand.",
      "Cloud spend is rising and nobody can explain which workloads cause it.",
      "Teams cannot share data safely across departments or partners.",
    ],
    builds: [
      { title: "Platform architecture", desc: "Warehouse, lakehouse or combined designs based on real workloads." },
      { title: "Implementation", desc: "Environments, access roles, ingestion and deployment processes." },
      { title: "Cost and performance", desc: "Workload sizing, query tuning and usage monitoring." },
      { title: "Data sharing", desc: "Controlled access for teams, applications and partners." },
    ],
    workflow: [
      { label: "Assess", detail: "Workloads, users and constraints" },
      { label: "Architect", detail: "Platform and security design" },
      { label: "Provision", detail: "Repeatable environments" },
      { label: "Onboard", detail: "Priority data and teams" },
      { label: "Optimise", detail: "Cost, speed and adoption" },
    ],
    integrations: ["Snowflake", "Databricks", "Microsoft Fabric", "AWS", "Azure", "Google Cloud", "dbt", "Airflow"],
    governance: [
      "Environments and roles are separated by purpose.",
      "Region and hosting choices reflect your data residency needs.",
      "Usage monitoring is included so cost has a clear owner.",
    ],
    demoSlug: "enterprise-supply-chain-network",
    showPartners: true,
    faqs: [
      { q: "Which cloud do you work with?", a: "AWS, Azure and Google Cloud. Where you already have a preferred cloud, we normally design around it." },
      { q: "What is a lakehouse?", a: "An architecture that combines low-cost storage for many data types with the management and query features of a warehouse." },
      { q: "Can we start small?", a: "Yes. We recommend starting with one or two valuable datasets, then extending the same platform." },
    ],
  },
  {
    slug: "data-modernisation",
    name: "Data Modernisation",
    metaTitle: "Data Modernisation & Cloud Migration",
    metaDescription:
      "Move legacy warehouses, pipelines and reports to modern cloud data platforms with phased migration and reconciliation.",
    headline: "Move off legacy data systems without losing trust in the numbers",
    summary:
      "We migrate warehouses, pipelines and reports to modern cloud platforms in phases, reconciling results before each cutover.",
    problems: [
      "Legacy warehouses are costly to run and hard to change.",
      "Business logic is buried in old scripts and spreadsheets.",
      "A single large cutover carries too much operational risk.",
    ],
    builds: [
      { title: "Migration assessment", desc: "An inventory of data, dependencies and reports, including what can be retired." },
      { title: "Warehouse migration", desc: "Schema, data and workload migration to Snowflake or Databricks." },
      { title: "Pipeline modernisation", desc: "Legacy jobs rebuilt as tested, version-controlled ELT/ETL." },
      { title: "Report transition", desc: "Reports validated against the old system before users move." },
    ],
    workflow: [
      { label: "Inventory", detail: "Map data and dependencies" },
      { label: "Prioritise", detail: "Group work into phases" },
      { label: "Migrate", detail: "Move data and logic" },
      { label: "Reconcile", detail: "Compare old and new results" },
      { label: "Cut over", detail: "Switch users and retire systems" },
    ],
    integrations: ["Snowflake", "Databricks", "dbt", "Airflow", "Apache Spark", "Delta Lake", "Relational databases", "Power BI"],
    governance: [
      "Reconciliation criteria are agreed before migration begins.",
      "Old and new systems can run in parallel until owners sign off.",
      "Each phase includes a rollback plan.",
    ],
    showPartners: true,
    faqs: [
      { q: "Do we have to migrate everything?", a: "No. The assessment often finds data and reports that can be archived or retired." },
      { q: "Will reporting be interrupted?", a: "We plan phased cutovers and parallel running to limit disruption. The detail depends on your systems." },
      { q: "Can you preserve existing business logic?", a: "Yes. We document it, confirm it with its owners and rebuild what is still needed." },
    ],
  },
  {
    slug: "supply-chain-ai",
    name: "Supply Chain AI",
    metaTitle: "Supply Chain AI Development",
    metaDescription:
      "Demand forecasting, inventory optimisation, warehouse AI, shipment tracking, route optimisation and predictive maintenance.",
    headline: "Supply chain AI that helps planners act earlier",
    summary:
      "We build forecasting, inventory and logistics tools that rank what needs attention and explain the recommendation behind it.",
    problems: [
      "Exceptions surface after the cheapest options have gone.",
      "Safety stock is based on static rules.",
      "Planning, warehouse and transport teams work from different data.",
    ],
    builds: [
      { title: "Demand and inventory", desc: "Demand forecasting and inventory optimisation by product and location." },
      { title: "Warehouse AI", desc: "Support for slotting, picking priorities and workload planning." },
      { title: "Logistics intelligence", desc: "Shipment tracking, arrival risk and route optimisation." },
      { title: "Procurement and maintenance", desc: "Supplier risk signals, purchasing support and predictive maintenance." },
    ],
    workflow: [
      { label: "Collect", detail: "ERP, WMS, TMS and sensor data" },
      { label: "Predict", detail: "Demand, delay or failure risk" },
      { label: "Rank", detail: "Exceptions ordered by impact" },
      { label: "Recommend", detail: "Options with reasons" },
      { label: "Act", detail: "A planner approves the change" },
    ],
    integrations: ["ERP systems", "WMS", "TMS", "IoT data", "Snowflake", "Databricks", "Power BI", "REST APIs"],
    governance: [
      "Recommendations show the factors behind them.",
      "Planners approve changes above agreed limits.",
      "Forecast accuracy is tracked so drift is visible.",
    ],
    demoSlug: "regional-logistics-provider",
    faqs: [
      { q: "How much history does forecasting need?", a: "It depends on seasonality and how often products sell. We test the available data before recommending an approach." },
      { q: "Will this replace our ERP or WMS?", a: "No. It works alongside them, reading data and returning approved recommendations." },
      { q: "Which use case should come first?", a: "The one with accessible data and a costly, recurring decision. That is often forecasting or shipment exceptions." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
