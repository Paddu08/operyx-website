import type { Offering } from "./services";

/** Solution pages share the service template. Supply Chain Intelligence lives at /solutions/supply-chain-ai. */
export const solutions: Offering[] = [
  {
    slug: "enterprise-copilots",
    name: "Enterprise Copilots",
    metaTitle: "Enterprise AI Copilots",
    metaDescription: "AI copilots that help employees find answers, draft content and complete tasks using approved company knowledge.",
    headline: "Copilots that know your business",
    summary: "Give teams an assistant that works from approved knowledge and fits the applications they already use.",
    problems: ["Employees repeat the same searches and questions.", "New starters take time to find the right policy or process.", "Public AI tools lack company context and controls."],
    builds: [
      { title: "Employee knowledge copilot", desc: "Answers on policies, processes and products, with sources." },
      { title: "Sales and service copilot", desc: "Account summaries, reply drafts and next steps." },
      { title: "Operations copilot", desc: "Plain-language access to operational data and procedures." },
    ],
    workflow: [
      { label: "Ask", detail: "An employee makes a request" },
      { label: "Check access", detail: "Role and permissions apply" },
      { label: "Retrieve", detail: "Approved content is found" },
      { label: "Assist", detail: "The copilot answers or drafts" },
      { label: "Confirm", detail: "The employee reviews and acts" },
    ],
    integrations: ["Document storage", "CRM systems", "Help desks", "Collaboration tools", "OpenAI", "AWS Bedrock"],
    governance: ["Existing permissions can carry through to retrieval.", "Sources let users verify an answer.", "Usage and feedback inform improvements."],
    faqs: [
      { q: "Where will employees use it?", a: "In a web app or inside an existing tool, depending on the integrations available." },
      { q: "Can we limit it to one department?", a: "Yes. A single team with a clear need is a good first release." },
    ],
  },
  {
    slug: "document-intelligence",
    name: "Document Intelligence",
    metaTitle: "Document Intelligence Solutions",
    metaDescription: "Classify, extract, validate and route information from invoices, forms, contracts and reports.",
    headline: "Turn documents into usable data",
    summary: "Read, check and route the information inside business documents, with people handling the exceptions.",
    problems: ["Manual entry slows down every downstream step.", "Layouts vary by supplier, customer or region.", "Errors are found late and cost more to correct."],
    builds: [
      { title: "Classification and extraction", desc: "Identify document types and capture the fields that matter." },
      { title: "Validation", desc: "Check values against rules and existing records." },
      { title: "Exception review", desc: "Show reviewers the source beside each extracted value." },
    ],
    workflow: [
      { label: "Upload", detail: "Email, scan or file" },
      { label: "Classify", detail: "Document type is identified" },
      { label: "Extract", detail: "Fields and tables are captured" },
      { label: "Validate", detail: "Rules flag exceptions" },
      { label: "Export", detail: "Clean data reaches your system" },
    ],
    integrations: ["Email", "Document storage", "ERP systems", "CRM systems", "REST APIs"],
    governance: ["Low-confidence fields go to a person.", "Each value can be traced to its source document.", "Retention follows your document policy."],
    faqs: [
      { q: "Can it read scans and handwriting?", a: "Scans usually, handwriting sometimes. We test a sample of your documents before estimating accuracy." },
      { q: "Do we need templates for every layout?", a: "Often not. AI extraction copes with varied layouts, though rules still help with validation." },
    ],
  },
  {
    slug: "clinical-documentation",
    name: "Clinical Documentation",
    metaTitle: "AI Clinical Documentation & Medical Scribe",
    metaDescription: "AI-assisted SOAP notes, discharge summaries and specialty documentation prepared for clinician review.",
    headline: "Less time writing notes, with the clinician still in charge",
    summary: "Prepare structured clinical notes from consultations and approved sources, ready for a clinician to edit and sign.",
    problems: ["Documentation continues after the clinic has closed.", "Note quality varies between departments.", "Discharge summaries wait on manual preparation."],
    builds: [
      { title: "AI medical scribe", desc: "Structured SOAP notes drafted from a consultation." },
      { title: "Discharge summary drafting", desc: "Summaries assembled from the available record." },
      { title: "Specialty templates", desc: "Formats that match how each department documents." },
    ],
    workflow: [
      { label: "Capture", detail: "Consultation with consent" },
      { label: "Transcribe", detail: "Speech becomes text" },
      { label: "Draft", detail: "A structured note is prepared" },
      { label: "Review", detail: "The clinician edits and signs" },
      { label: "File", detail: "The note goes to the record" },
    ],
    integrations: ["EHR systems", "Dictation tools", "Scheduling", "REST APIs"],
    governance: ["No note is final until a clinician approves it.", "Consent and retention rules are agreed before use.", "Privacy requirements are confirmed with your compliance team."],
    demoSlug: "global-healthcare-network",
    faqs: [
      { q: "Can the draft contain mistakes?", a: "Yes, as with any AI-generated draft. Clinician review is a required step in the workflow." },
      { q: "Can templates be customised?", a: "Yes. Templates are designed with the clinicians who will use them." },
    ],
  },
  {
    slug: "revenue-cycle-automation",
    name: "Revenue Cycle Automation",
    metaTitle: "Healthcare Revenue Cycle Automation",
    metaDescription: "AI support for coding review, documentation checks, claim preparation and denial follow-up in healthcare revenue cycles.",
    headline: "Find revenue cycle issues before the claim goes out",
    summary: "Support coding, claim preparation and denial follow-up with AI that prepares the work for your billing team.",
    problems: ["Missing documentation is discovered after submission.", "Coders search long notes for supporting evidence.", "Denials are worked in the order received instead of by priority."],
    builds: [
      { title: "Coding support", desc: "ICD-10 assistance and CPT suggestions linked to supporting text." },
      { title: "Pre-submission checks", desc: "Flags for missing or inconsistent information." },
      { title: "Denial follow-up", desc: "Categorised denials, priorities and draft responses." },
    ],
    workflow: [
      { label: "Read", detail: "Approved clinical note" },
      { label: "Suggest", detail: "Codes with evidence" },
      { label: "Check", detail: "Gaps and conflicts" },
      { label: "Approve", detail: "Coder or biller decides" },
      { label: "Track", detail: "Claim and denial status" },
    ],
    integrations: ["Billing systems", "EHR systems", "Clearinghouse interfaces", "Document storage", "BI tools"],
    governance: ["Qualified staff approve every code and claim.", "Suggestions show the text that supports them.", "Access to patient information is limited by role."],
    demoSlug: "multi-specialty-hospital-group",
    faqs: [
      { q: "Does it submit claims automatically?", a: "Our standard design keeps staff approval before submission." },
      { q: "Can it work with our billing platform?", a: "We review the available interfaces during discovery and confirm what is possible." },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
