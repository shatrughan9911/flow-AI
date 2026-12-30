export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tabLabel: string;
  shortTagline: string;
  keywords: [string, string, string];
  flowNodes: [string, string, string];
  summary: string;
  description: string;
  iconName:
    | "Workflow"
    | "BrainCircuit"
    | "Code2"
    | "Users"
    | "ReceiptText"
    | "Share2";
  capabilities: string[];
  deliverableNote: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  focus: string;
  iconName:
    | "Building2"
    | "Rocket"
    | "ShoppingBag"
    | "GraduationCap"
    | "Calculator"
    | "Home"
    | "Briefcase";
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  output: string;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface TechCategory {
  category: string;
  items: { name: string; role: string }[];
}

export interface IllustrativeProject {
  id: string;
  category: string;
  title: string;
  problem: string;
  solution: string;
  benefit: string;
  stackTags: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Our Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_PRINCIPLES = [
  {
    number: "01",
    title: "Simplify operations.",
    description:
      "Replace fragmented spreadsheets, disconnected inbox threads, and manual handoffs with clear, cohesive operational systems.",
  },
  {
    number: "02",
    title: "Automate repetitive work.",
    description:
      "Eliminate recurring data entry, status chasing, and routine document generation so teams can focus on high-value decisions.",
  },
  {
    number: "03",
    title: "Empower business growth.",
    description:
      "Build reliable, maintainable digital foundations that adapt smoothly as transaction volume, staff, and customer demand increase.",
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "office-automation",
    number: "01",
    title: "OFFICE & BUSINESS PROCESS AUTOMATION",
    shortTitle: "Office & Business Process Automation",
    tabLabel: "Office Automation",
    shortTagline: "Automate spreadsheets, document creation, and scheduled reports.",
    keywords: ["Sheet Sync", "Auto Reports", "Document Gen"],
    flowNodes: ["Raw Sheets", "Clean & Merge", "Auto Report"],
    summary:
      "Streamline recurring administrative tasks, spreadsheet pipelines, and scheduled reporting into dependable automated routines.",
    description:
      "We convert time-consuming back-office spreadsheets, manual data transfers, and repetitive document tasks into structured, error-resistant workflows.",
    iconName: "Workflow",
    capabilities: [
      "Office workflow automation",
      "Excel and Google Sheets automation",
      "Data entry and processing",
      "Document generation",
      "Automated reporting",
      "Administrative workflow automation",
    ],
    deliverableNote:
      "Ideal for operations teams spending hours each week reconciling sheets, formatting reports, and copying records between files.",
  },
  {
    id: "ai-automation",
    number: "02",
    title: "AI & INTELLIGENT AUTOMATION",
    shortTitle: "AI & Intelligent Automation",
    tabLabel: "AI Workflows",
    shortTagline: "Deploy AI assistants, inbox triage, and document extraction.",
    keywords: ["AI Assistants", "Smart Triage", "Doc Extraction"],
    flowNodes: ["Inbound Mail", "AI Extract", "Verified Route"],
    summary:
      "Deploy practical AI assistants, document extraction pipelines, and intelligent triage built for real operational reliability.",
    description:
      "We integrate targeted AI capabilities directly into your business workflows—handling unstructured emails, PDFs, and customer enquiries with human-in-the-loop oversight.",
    iconName: "BrainCircuit",
    capabilities: [
      "AI-powered business assistants",
      "AI chatbots",
      "Automated email processing",
      "Intelligent document extraction",
      "Customer support automation",
      "AI workflow integration",
    ],
    deliverableNote:
      "Designed around verifiable guardrails, clean data routing, and practical time savings rather than experimental novelty.",
  },
  {
    id: "web-software",
    number: "03",
    title: "WEB & CUSTOM SOFTWARE DEVELOPMENT",
    shortTitle: "Web & Custom Software Development",
    tabLabel: "Custom Software",
    shortTagline: "Build custom web apps, portals, and internal dashboards.",
    keywords: ["Web Apps", "Admin Portals", "Custom APIs"],
    flowNodes: ["Client Portal", "Business Logic", "Database Sync"],
    summary:
      "Modern corporate websites, tailored internal portals, and database-driven web applications engineered around your exact workflow.",
    description:
      "When off-the-shelf software forces awkward workarounds, we design and build fast, responsive web applications and internal dashboards tailored to how your business operates.",
    iconName: "Code2",
    capabilities: [
      "Business websites",
      "Landing pages",
      "Custom web applications",
      "Admin dashboards",
      "Internal business portals",
      "Database-driven applications",
    ],
    deliverableNote:
      "Built with clean architecture, role-based access structure, and responsive interfaces across desktop and mobile.",
  },
  {
    id: "crm-management",
    number: "04",
    title: "CRM & BUSINESS MANAGEMENT",
    shortTitle: "CRM & Business Management",
    tabLabel: "CRM Systems",
    shortTagline: "Centralise leads, follow-ups, tasks, and sales visibility.",
    keywords: ["Lead Tracking", "Follow-ups", "Sales Dashboards"],
    flowNodes: ["Lead Capture", "Auto Follow-up", "Pipeline View"],
    summary:
      "Centralise customer records, lead pipelines, automated follow-ups, and executive visibility in one structured workspace.",
    description:
      "Stop losing enquiries across personal phones and scattered spreadsheets. We implement tailored CRM structures and automated follow-up sequences that keep every lead accountable.",
    iconName: "Users",
    capabilities: [
      "Customer management",
      "Lead tracking",
      "Sales management",
      "Follow-up automation",
      "Task management",
      "Business reporting dashboards",
    ],
    deliverableNote:
      "Gives leadership clear pipeline visibility while reducing manual CRM updates for sales and account teams.",
  },
  {
    id: "hr-payroll-finance",
    number: "05",
    title: "HR, PAYROLL & FINANCE AUTOMATION",
    shortTitle: "HR, Payroll & Finance Automation",
    tabLabel: "HR & Finance",
    shortTagline: "Automate attendance, leave approvals, payroll, and billing.",
    keywords: ["Leave & Time", "Payroll Prep", "Invoice Alerts"],
    flowNodes: ["Attendance Log", "Payroll Rules", "Invoice Alert"],
    summary:
      "Automate employee records, leave tracking, payroll data preparation, invoice creation, and structured payment reminders.",
    description:
      "Bring consistency and audit-friendly accuracy to recurring people and finance workflows—reducing spreadsheet mistakes during monthly payroll and billing cycles.",
    iconName: "ReceiptText",
    capabilities: [
      "Employee management",
      "Attendance management",
      "Leave management",
      "Payroll data processing",
      "Invoice generation",
      "Billing and payment reminders",
    ],
    deliverableNote:
      "Engineered to connect attendance, approvals, and billing rules into clear monthly outputs.",
  },
  {
    id: "integration-communication",
    number: "06",
    title: "INTEGRATION & COMMUNICATION AUTOMATION",
    shortTitle: "Integration & Communication Automation",
    tabLabel: "Integrations",
    shortTagline: "Connect WhatsApp, email, Workspace, Microsoft 365, and APIs.",
    keywords: ["WhatsApp API", "Email Flows", "M365 & Google"],
    flowNodes: ["App Event", "API Bridge", "Instant Notify"],
    summary:
      "Connect WhatsApp Business, email, Google Workspace, Microsoft 365, and third-party APIs into unified event-driven flows.",
    description:
      "Bridge the communication tools your staff and clients already rely on with your backend systems—automating alerts, confirmations, and cross-platform data syncing.",
    iconName: "Share2",
    capabilities: [
      "WhatsApp Business automation",
      "Email automation",
      "Google Workspace integration",
      "Microsoft 365 integration",
      "API integration",
      "Third-party software connectivity",
    ],
    deliverableNote:
      "Eliminates double entry between communication channels and operational databases.",
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "corporate-offices",
    name: "Corporate Offices",
    focus: "Internal approvals, executive reporting, and cross-departmental workflow orchestration.",
    iconName: "Building2",
  },
  {
    id: "startups-smes",
    name: "Startups & SMEs",
    focus: "Lean CRM systems, automated customer onboarding, and custom operational portals that scale with small teams.",
    iconName: "Rocket",
  },
  {
    id: "retail-businesses",
    name: "Retail Businesses",
    focus: "Order alerts, WhatsApp customer updates, inventory sheet syncing, and automated billing summaries.",
    iconName: "ShoppingBag",
  },
  {
    id: "educational-institutions",
    name: "Educational Institutions",
    focus: "Admissions enquiry routing, student record portals, attendance tracking, and automated parent communication.",
    iconName: "GraduationCap",
  },
  {
    id: "accounting-firms",
    name: "Accounting Firms",
    focus: "Document collection reminders, invoice data extraction, recurring reconciliation sheets, and client portals.",
    iconName: "Calculator",
  },
  {
    id: "real-estate",
    name: "Real Estate Companies",
    focus: "Lead capture from portals, automated viewing follow-ups, agent assignment, and commission tracking.",
    iconName: "Home",
  },
  {
    id: "professional-services",
    name: "Professional Service Providers",
    focus: "Proposal generation, milestone task automation, time-to-invoice pipelines, and client status dashboards.",
    iconName: "Briefcase",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Operational Discovery",
    description:
      "Understand the customer's business and existing operations—mapping teams, tools, communication channels, and daily bottlenecks.",
    output: "Current-state workflow map & priorities",
  },
  {
    number: "02",
    title: "Analyse",
    subtitle: "Bottleneck Analysis",
    description:
      "Identify repetitive tasks and opportunities for improvement—pinpointing manual handoffs, duplicate data entry, and error-prone steps.",
    output: "Automation feasibility & impact assessment",
  },
  {
    number: "03",
    title: "Design",
    subtitle: "Solution Architecture",
    description:
      "Plan the right automation or digital solution—selecting clean data schemas, integration boundaries, and intuitive user interfaces.",
    output: "System blueprint & milestone specification",
  },
  {
    number: "04",
    title: "Develop",
    subtitle: "Engineering & QA",
    description:
      "Build, integrate and test the solution—connecting APIs, AI models, databases, and dashboards with thorough edge-case validation.",
    output: "Tested production-ready deployment",
  },
  {
    number: "05",
    title: "Optimise",
    subtitle: "Continuous Refinement",
    description:
      "Provide ongoing support and improvements—monitoring reliability, refining workflows as teams grow, and adding new capabilities.",
    output: "Ongoing support & iterative enhancements",
  },
];

export const WHY_CHOOSE_BENEFITS: BenefitItem[] = [
  {
    number: "01",
    title: "Tailored business solutions",
    description:
      "Every workflow and software interface is designed around how your organisation actually operates—never forcing generic rigid templates.",
  },
  {
    number: "02",
    title: "Intelligent automation",
    description:
      "Combine deterministic rule-based integrations with targeted AI processing to handle both structured records and unstructured inputs.",
  },
  {
    number: "03",
    title: "Modern technology",
    description:
      "Built on clean, maintainable web frameworks, reliable relational databases, and industry-standard APIs with clear documentation.",
  },
  {
    number: "04",
    title: "Reduced repetitive workloads",
    description:
      "Free skilled staff from copying spreadsheets, formatting recurring documents, and sending routine status updates manually.",
  },
  {
    number: "05",
    title: "Scalable digital systems",
    description:
      "Architectures built to handle expanding client lists, higher document volumes, and additional departments without rebuilding from scratch.",
  },
  {
    number: "06",
    title: "Ongoing technical support",
    description:
      "Dependable post-launch maintenance, monitoring, and iterative enhancements so your automated systems remain resilient over time.",
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    category: "Application & Web Engineering",
    items: [
      { name: "TypeScript", role: "Type-safe full-stack engineering" },
      { name: "React", role: "Interactive interface components" },
      { name: "Next.js", role: "Modern full-stack web applications" },
      { name: "Node.js", role: "API services & background workers" },
      { name: "Python", role: "Data processing & AI pipelines" },
      { name: "PostgreSQL", role: "Structured relational data storage" },
    ],
  },
  {
    category: "Workflow & Workplace Automation",
    items: [
      { name: "n8n", role: "Self-hostable workflow orchestration" },
      { name: "Make", role: "Visual multi-app integration flows" },
      { name: "Zapier", role: "Rapid SaaS trigger automation" },
      { name: "Power Automate", role: "Microsoft 365 & enterprise flows" },
      { name: "Google Apps Script", role: "Workspace & Sheets automation" },
    ],
  },
  {
    category: "Intelligence & Analytics",
    items: [
      { name: "OpenAI APIs", role: "Document parsing, triage & assistants" },
      { name: "Power BI", role: "Executive reporting & visual analytics" },
    ],
  },
];

export const ILLUSTRATIVE_PROJECTS: IllustrativeProject[] = [
  {
    id: "excel-reporting",
    category: "Office Automation",
    title: "Automated Excel Reporting System",
    problem:
      "Operations teams spend hours every week merging multi-branch spreadsheets, cleaning formatting errors, and emailing manual PDF summaries.",
    solution:
      "An automated ingestion and validation pipeline using Python or Google Apps Script / Power Automate that consolidates files and generates formatted management reports on schedule.",
    benefit:
      "Consistent reporting structure, fewer manual copy-paste errors, and faster weekly visibility for department leads.",
    stackTags: ["Python", "Power Automate", "Excel / Sheets"],
  },
  {
    id: "employee-dashboard",
    category: "HR & Operations",
    title: "Employee Management Dashboard",
    problem:
      "Attendance logs, leave requests, and staff records sit across separate sheets and chat messages, delaying monthly payroll preparation.",
    solution:
      "A unified internal web portal with role-based leave approvals, structured attendance tracking, and clean monthly payroll export sheets.",
    benefit:
      "Centralised HR visibility, transparent approval trails, and smoother month-end payroll coordination.",
    stackTags: ["Next.js", "PostgreSQL", "Role-Based Portal"],
  },
  {
    id: "ai-support-workflow",
    category: "AI & Support",
    title: "AI-Powered Customer Support Workflow",
    problem:
      "Support inboxes receive high volumes of repetitive status questions and unstructured enquiries that slow down urgent client responses.",
    solution:
      "An intelligent triage workflow that classifies incoming messages, drafts context-aware replies from approved company knowledge, and routes complex tickets to staff.",
    benefit:
      "Faster initial response consistency while keeping human specialists in full control of nuanced customer cases.",
    stackTags: ["OpenAI APIs", "n8n", "Email / Helpdesk"],
  },
  {
    id: "invoice-processing",
    category: "Finance Automation",
    title: "Automated Invoice Processing",
    problem:
      "Finance staff manually re-key vendor PDFs and generate client invoices one by one, creating bottlenecks around billing cycles.",
    solution:
      "Automated document extraction paired with structured validation rules, invoice template generation, and scheduled payment reminder workflows.",
    benefit:
      "Reduced manual data entry, cleaner billing records, and timely follow-up on upcoming or overdue invoices.",
    stackTags: ["Python", "OpenAI APIs", "PDF Generation"],
  },
  {
    id: "business-crm",
    category: "CRM & Sales",
    title: "Business CRM Dashboard",
    problem:
      "Enquiries arrive via website forms, email, and referrals without unified tracking, making follow-up accountability difficult.",
    solution:
      "A custom CRM dashboard capturing leads automatically, assigning follow-up tasks, logging touchpoints, and surfacing pipeline stage summaries.",
    benefit:
      "Clearer lead ownership, structured follow-up discipline, and an organised view of active opportunities.",
    stackTags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "whatsapp-automation",
    category: "Communication",
    title: "WhatsApp Notification Automation",
    problem:
      "Staff manually message customers one by one for appointment confirmations, order status updates, and payment reminders.",
    solution:
      "Event-driven WhatsApp Business API integration triggered directly from CRM, booking, or billing status changes with auditable delivery logs.",
    benefit:
      "Timely, consistent customer communication without repetitive manual messaging by operations staff.",
    stackTags: ["WhatsApp Business API", "Make / n8n", "Webhooks"],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services does FLOW AI provide?",
    answer:
      "FLOW AI delivers end-to-end business automation and digital solutions across six core areas: office & business process automation, AI & intelligent workflows, custom web and internal software development, CRM & business management systems, HR/payroll & finance automation, and communication integrations such as WhatsApp Business, email, Google Workspace, and Microsoft 365.",
  },
  {
    question: "Can you automate our existing office processes?",
    answer:
      "Yes. We start by mapping how your team currently handles spreadsheets, emails, documents, and approvals. Instead of forcing you to abandon familiar tools overnight, we automate repetitive data movement, reporting, and notifications around your existing processes—and upgrade components only where it creates clear operational value.",
  },
  {
    question: "Do you develop custom software?",
    answer:
      "Yes. When standard tools or spreadsheets can no longer support your workflow cleanly, we design and build custom business websites, client portals, admin dashboards, and database-driven web applications tailored to your exact operational rules.",
  },
  {
    question: "Can you integrate WhatsApp and email automation?",
    answer:
      "Yes. We build structured communication workflows connecting WhatsApp Business APIs and email systems with your CRM, booking tools, spreadsheets, or billing platforms—enabling automated confirmations, reminders, enquiry routing, and status alerts.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Absolutely. Startups and growing SMEs often gain the highest leverage from early automation—eliminating manual admin work before it forces unnecessary overhead, and establishing clean CRM, reporting, and billing foundations.",
  },
  {
    question: "Can you customise solutions for enterprises?",
    answer:
      "Yes. For larger organisations, we design modular integrations and custom internal software with role-based access, structured database schemas, audit trails, and compatibility with enterprise ecosystems such as Microsoft 365, Power Automate, Power BI, and PostgreSQL.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes. Every engagement can include ongoing monitoring, bug resolution, API updates, and iterative workflow improvements as your business requirements evolve.",
  },
];
