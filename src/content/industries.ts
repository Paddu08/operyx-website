export type Industry = {
  slug: string;
  name: string;
  summary: string;
  challenges: string[];
  useCases: { title: string; desc: string }[];
  considerations: string;
  /** Service slugs */
  services: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Documentation, coding support and patient workflows that keep qualified staff in control.",
    challenges: ["Documentation takes time away from patients", "Coding depends on incomplete notes", "Appointment and follow-up calls are manual"],
    useCases: [
      { title: "Clinical documentation", desc: "Draft SOAP notes and summaries for clinician approval." },
      { title: "Revenue cycle support", desc: "ICD-10 assistance, CPT suggestions and claim checks for staff review." },
      { title: "Patient access", desc: "Voice agents for appointments, reminders and routine questions." },
    ],
    considerations: "Patient privacy, consent, clinical responsibility and EHR access shape the design from the first workshop.",
    services: ["healthcare-ai", "voice-ai-development", "ai-workflow-automation"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    summary: "Faster document handling and better-informed decisions across claims, underwriting and renewals.",
    challenges: ["Claims arrive with inconsistent documents", "Underwriters gather data from many sources", "Renewal contact is labour-intensive"],
    useCases: [
      { title: "Claims intake", desc: "Classify documents, extract details and flag missing evidence." },
      { title: "Underwriting assistance", desc: "Summarise submissions and compare them with your guidelines." },
      { title: "Renewal reminders", desc: "Permission-based voice outreach with handover to an adviser." },
    ],
    considerations: "Decisions that affect a customer need clear reasons, human accountability and a record of the evidence used.",
    services: ["ai-workflow-automation", "voice-ai-development", "generative-ai-rag"],
  },
  {
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    summary: "AI and data engineering for customer service, operations and reporting in controlled environments.",
    challenges: ["Onboarding relies on manual document checks", "Policy knowledge is hard to search", "Reporting data sits in separate systems"],
    useCases: [
      { title: "Onboarding documents", desc: "Extract and check information before an analyst reviews it." },
      { title: "Policy assistant", desc: "Help staff find current procedures, with source links." },
      { title: "Reporting data", desc: "Tested pipelines and shared definitions for management reporting." },
    ],
    considerations: "Access control, model explainability, data residency and approval steps are agreed with risk and compliance teams.",
    services: ["generative-ai-rag", "ai-workflow-automation", "data-engineering"],
  },
  {
    slug: "retail",
    name: "Retail",
    summary: "Connect demand, inventory and customer data to make better trading and service decisions.",
    challenges: ["Stock is in the wrong place at the wrong time", "Channels hold different inventory records", "Support demand rises sharply in peak periods"],
    useCases: [
      { title: "Demand forecasting", desc: "Forecast by product and location, including promotions and seasonality." },
      { title: "Stock allocation", desc: "Recommend transfers and fulfilment choices for planner approval." },
      { title: "Customer support", desc: "Answer order, delivery and returns questions by voice or chat." },
    ],
    considerations: "Forecasts are only as good as the stock and sales history behind them, so data checks come first.",
    services: ["supply-chain-ai", "voice-ai-development", "data-engineering"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Use production, supplier and equipment data to plan better and respond sooner.",
    challenges: ["Unplanned downtime disrupts schedules", "Supplier issues are noticed late", "Shop-floor knowledge is hard to share"],
    useCases: [
      { title: "Predictive maintenance", desc: "Identify patterns in sensor and maintenance data that suggest rising failure risk." },
      { title: "Inventory planning", desc: "Recommend stock levels using demand, lead time and supplier risk." },
      { title: "Technical knowledge assistant", desc: "Search manuals, procedures and past fixes in plain language." },
    ],
    considerations: "Machine data quality, network limits and links to ERP or plant systems decide how quickly a use case can go live.",
    services: ["supply-chain-ai", "generative-ai-rag", "data-engineering"],
  },
  {
    slug: "telecommunications",
    name: "Telecommunications",
    summary: "Support high-volume customer service and network operations with voice AI and dependable data.",
    challenges: ["Large volumes of repeat enquiries", "Field and network data is fragmented", "Service agents search several systems per call"],
    useCases: [
      { title: "Voice self-service", desc: "Handle plan, billing and service-status questions, with human handover." },
      { title: "Agent assistance", desc: "Surface account context and troubleshooting steps during a call." },
      { title: "Network data pipelines", desc: "Process large event volumes for monitoring and analysis." },
    ],
    considerations: "Scale, latency and customer authentication need testing under realistic call and event volumes.",
    services: ["voice-ai-development", "agentic-ai-development", "data-engineering"],
  },
  {
    slug: "government",
    name: "Government",
    summary: "Practical AI for citizen services, document-heavy processes and access to public information.",
    challenges: ["Applications and records need manual handling", "Public information is difficult to navigate", "Services must work for many languages and abilities"],
    useCases: [
      { title: "Citizen information assistant", desc: "Answer questions from approved public guidance, with sources." },
      { title: "Application processing", desc: "Check completeness and route cases to the right officer." },
      { title: "Records search", desc: "Find relevant material across large document collections." },
    ],
    considerations: "Accessibility, transparency, procurement rules and data location are treated as core requirements. Officers retain decisions.",
    services: ["generative-ai-rag", "ai-workflow-automation", "custom-ai-development"],
  },
  {
    slug: "travel",
    name: "Travel",
    summary: "Help travellers and service teams handle bookings, changes and disruption.",
    challenges: ["Disruption creates sudden spikes in contact", "Policies differ by supplier and fare", "Customer details sit across booking systems"],
    useCases: [
      { title: "Booking support", desc: "Voice and chat help for bookings, changes and common questions." },
      { title: "Disruption assistance", desc: "Prepare rebooking options for an agent or traveller to confirm." },
      { title: "Demand analysis", desc: "Combine booking and market data to support planning." },
    ],
    considerations: "Live availability, supplier rules and payment steps need reliable integrations and clear confirmation points.",
    services: ["voice-ai-development", "agentic-ai-development", "data-engineering"],
  },
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    summary: "See disruption earlier and give planners ranked, explainable options.",
    challenges: ["Exceptions are discovered too late", "Carrier updates arrive in many formats", "Route and warehouse plans change through the day"],
    useCases: [
      { title: "Shipment exceptions", desc: "Predict arrival risk and rank the shipments that need action." },
      { title: "Route optimisation", desc: "Plan routes around capacity, time windows and changing conditions." },
      { title: "Freight documents", desc: "Extract and check information from bills, invoices and customs papers." },
    ],
    considerations: "Useful recommendations need timely data from carriers, warehouses and ERP systems, plus a named person to act on them.",
    services: ["supply-chain-ai", "ai-workflow-automation", "cloud-data-platforms"],
  },
  {
    slug: "education",
    name: "Education",
    summary: "Improve student services and administration while keeping educators responsible for learning.",
    challenges: ["Staff answer the same questions every term", "Course and policy content is scattered", "Institutional data is difficult to combine"],
    useCases: [
      { title: "Student enquiry assistant", desc: "Answer admissions, timetable and policy questions from approved content." },
      { title: "Administrative automation", desc: "Process forms and route requests to the right team." },
      { title: "Institutional reporting", desc: "Bring enrolment and operational data into shared dashboards." },
    ],
    considerations: "Student privacy, age-appropriate use, accessibility and academic integrity set the boundaries for each use case.",
    services: ["generative-ai-rag", "ai-workflow-automation", "data-engineering"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
