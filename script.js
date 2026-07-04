const projects = [
  {
    id: "locdoc",
    title: "LocDoc Billing Verification Agent",
    category: ["agent"],
    type: "Billing operations",
    accent: "#4ed5c4",
    mark: "LB",
    status: "Near sign-off",
    short:
      "Verifies customer billing information before invoice cycles so invoices reach the correct contact and destination.",
    problem:
      "Billing teams were exposed to stale records, wrong invoice contacts, incorrect addresses, and avoidable AR follow-up.",
    solution:
      "An email-first agent confirms existing billing details, extracts complete updates, writes clean changes back, and routes unclear replies to a human.",
    before: "Manual billing checks, scattered replies, and invoices going to the wrong place.",
    after: "Structured confirmation flow with CRM updates, reminders, and safe human escalation.",
    impact: ["Cleaner billing records", "Less AR follow-up", "Safer outreach"],
    workflow: [
      "Send billing confirmation email",
      "Classify confirmation vs update",
      "Update CRM only when data is complete",
      "Escalate unclear replies",
      "Trigger voice reminder after email follow-up"
    ],
    integrations: ["Email", "CRM", "Airtable", "n8n", "Retell AI", "Google Drive"]
  },
  {
    id: "logicspeak",
    title: "LogicSpeak After-Hours Voice Agent",
    category: ["agent", "support"],
    type: "Voice support",
    accent: "#8cb6ff",
    mark: "LV",
    status: "Production validation",
    short:
      "Answers after-hours calls, creates Autotask tickets, detects emergencies, and escalates to technicians.",
    problem:
      "After-hours calls risked being missed or handled inconsistently, especially when emergency escalation was required.",
    solution:
      "A voice agent answers calls, validates caller context, separates emergency and standard paths, creates tickets, and texts the on-call technician.",
    before: "Manual after-hours intake with inconsistent routing and technician handoff.",
    after: "Always-on voice intake with ticket creation, technician acceptance, and escalation tracking.",
    impact: ["Faster emergency response", "Less missed intake", "Consistent routing"],
    workflow: [
      "Answer after-hours call",
      "Check caller and company context",
      "Confirm emergency and authority",
      "Create standard or emergency ticket",
      "Notify technician and escalate if needed"
    ],
    integrations: ["Retell AI", "Autotask", "Twilio", "Microsoft Teams Phone", "SMS"]
  },
  {
    id: "coi",
    title: "GridSquared COI Agent",
    category: ["agent", "document"],
    type: "Certificate workflow",
    accent: "#f0bd72",
    mark: "CO",
    status: "Testing green",
    short:
      "Runs Certificate of Insurance requests from intake through broker coordination, Dropbox filing, and final delivery.",
    problem:
      "COI work required manual broker chasing, attachment handling, filename control, document filing, and recipient delivery.",
    solution:
      "The agent receives COI requests, forwards attachments to brokers, watches for completed certificates, files them, and sends them back.",
    before: "Team members manually forwarded requests, checked replies, saved files, and notified recipients.",
    after: "Email-driven COI workflow with broker routing, reply classification, Dropbox filing, and delivery.",
    impact: ["Less document chasing", "Cleaner COI filing", "Faster broker coordination"],
    workflow: [
      "Receive COI request and attachments",
      "Forward package to configured brokers",
      "Detect completed COI vs broker question",
      "Save completed files to Dropbox",
      "Email results to listed recipients"
    ],
    integrations: ["Email", "Dropbox", "Broker inboxes", "Attachments", "Human review"]
  },
  {
    id: "r2s",
    title: "R2S EMP Agent",
    category: ["agent", "document"],
    type: "Document drafting",
    accent: "#8fd59b",
    mark: "EM",
    status: "Needs refinement",
    short:
      "Transforms school intake form responses into draft Emergency Management Plan documents for internal review.",
    problem:
      "EMP drafting involved repetitive template population, repeated school details, conditional sections, and consultant cleanup.",
    solution:
      "The agent chooses MACS or non-MACS templates, maps form fields, applies region and bushfire logic, and delivers an editable draft internally.",
    before: "Consultants copied form answers into long templates and cleaned conditional sections manually.",
    after: "Structured draft generation with mapped fields, conditional content, and internal review handoff.",
    impact: ["Faster draft creation", "Less template copying", "More consistent structure"],
    workflow: [
      "Receive school form submission",
      "Select correct EMP template",
      "Map school, contact, region, utility fields",
      "Apply bushfire and BARR logic",
      "Deliver editable draft to internal team"
    ],
    integrations: ["Forms", "Word templates", "SharePoint", "OneDrive", "Microsoft environment"]
  },
  {
    id: "security",
    title: "Security Engineering Ticket Agent",
    category: ["agent", "support"],
    type: "Service ticketing",
    accent: "#df8f68",
    mark: "SE",
    status: "Soft deploy candidate",
    short:
      "Reads service emails, extracts customer and site details, confirms with users, and creates Sedona service tickets.",
    problem:
      "Service teams spent time interpreting vague emails, asking for missing details, searching records, and creating tickets.",
    solution:
      "The agent classifies service emails, extracts entities, asks clarification questions, confirms details, creates tickets, and follows up.",
    before: "Inbox triage, customer lookup, clarification, and ticket creation were handled manually.",
    after: "Email-to-ticket flow with entity matching, confirmation, mapping reuse, and escalation.",
    impact: ["Faster ticket intake", "Fewer missing details", "Better repeat-customer handling"],
    workflow: [
      "Monitor Outlook inbox",
      "Classify service vs non-service",
      "Extract customer, site, system, and problem",
      "Confirm details before ticket creation",
      "Create Sedona ticket and manage follow-up"
    ],
    integrations: ["Outlook", "Sedona", "Airtable", "PostgreSQL", "pgvector", "Email follow-ups"]
  },
  {
    id: "electra",
    title: "Electra AI Agent SaaS Platform",
    category: ["platform"],
    type: "SaaS platform",
    accent: "#c8a4ff",
    mark: "EL",
    status: "Platform build",
    short:
      "A SaaS platform for creating, deploying, managing, billing, and monitoring AI agents for businesses.",
    problem:
      "One-off agents need a management layer for business users, credentials, deployments, billing, notifications, support, and widgets.",
    solution:
      "Electra provides admin and business portals with agent lifecycle management, Stripe billing, credential states, smart scoping, notifications, and widget runtime.",
    before: "Agent projects existed as isolated workflows with separate setup, credentials, billing, and operations.",
    after: "Centralized SaaS platform for agent lifecycle, business self-service, deployments, and monitoring.",
    impact: ["Scalable agent operations", "Business self-service", "Centralized billing"],
    workflow: [
      "Admin creates businesses, packages, and agents",
      "Business users manage team, billing, and credentials",
      "Sandbox and production deployments stay separate",
      "Critical events trigger notifications",
      "Widgets and smart scoping connect public users"
    ],
    integrations: ["NestJS", "MongoDB", "React", "Stripe", "OAuth", "WebSockets", "Smart Scoping"]
  },
  {
    id: "gridless",
    title: "Gridless Solutions",
    category: ["platform"],
    type: "Energy design SaaS",
    accent: "#f6d36f",
    mark: "GS",
    status: "B2B product platform",
    short:
      "An energy and electrical design platform for planning complete home systems with panels, wiring, batteries, inverters, switches, and diagrams.",
    problem:
      "Energy and electrical planning is difficult for homeowners, installers, and businesses because a complete design needs technical components, accurate wiring logic, and clear diagrams.",
    solution:
      "Gridless Solutions gives users a visual workspace for designing full residential energy systems, while businesses can subscribe, manage paid team seats, and use the software for their own client projects.",
    before: "System designs depended on technical users, scattered tools, and manual diagram creation.",
    after:
      "Users and businesses can design complete energy/electrical systems in one product workspace, including a playground for non-technical diagram creation.",
    impact: ["Accessible system design", "B2B subscription model", "Team-based product use"],
    workflow: [
      "User starts a home energy system design",
      "Plan panels, wiring, batteries, inverters, and switches",
      "Create or adjust diagrams in playground mode",
      "Business subscribes to use the platform internally",
      "Business manages team members with paid seats"
    ],
    integrations: [
      "Energy design workspace",
      "Diagram playground",
      "B2B subscriptions",
      "Team seats",
      "Electrical component planning"
    ]
  },
  {
    id: "medicine",
    title: "Medicine Management System",
    category: ["platform"],
    type: "Healthcare operations",
    accent: "#79d7b3",
    mark: "MM",
    status: "Multi-site operations",
    short:
      "A medicine operations platform for inventory, orders, deliveries, disposals, transfers, suppliers, medicine labels, and site-level control.",
    problem:
      "Medicine operations need strict visibility across stock, suppliers, sites, transfers, disposals, labels, and controlled medicine categories.",
    solution:
      "The platform centralizes medicine inventory and operational workflows with role-based access for admins, supervisors, and site users.",
    before:
      "Medicine tracking was split across stock records, site-level handling, supplier coordination, and manual transfer/disposal processes.",
    after:
      "Teams manage medicine lifecycle in one platform, from inventory and orders to delivery, transfer, disposal, labels, and supplier operations.",
    impact: ["Clear stock visibility", "Controlled medicine tracking", "Multi-site governance"],
    workflow: [
      "Admin manages medicine inventory and labels",
      "Sites track orders, deliveries, and stock status",
      "Supervisors monitor operational workflows",
      "Admin transfers medicine between sites",
      "Teams process disposals and supplier records"
    ],
    integrations: [
      "Inventory",
      "Orders",
      "Delivery",
      "Transfers",
      "Disposals",
      "Suppliers",
      "Role management",
      "Medicine labels"
    ]
  }
];

const projectGrid = document.querySelector("#projectGrid");
const projectDetail = document.querySelector("#projectDetail");
const filterButtons = document.querySelectorAll(".filter-button");
let activeProjectId = projects[0].id;
let activeFilter = "all";

function visibleProjects() {
  return projects.filter((project) =>
    activeFilter === "all" ? true : project.category.includes(activeFilter)
  );
}

function renderProjects() {
  projectGrid.innerHTML = visibleProjects()
    .map(
      (project) => `
        <button class="project-card ${project.id === activeProjectId ? "active" : ""}" type="button" data-project="${project.id}" style="--accent: ${project.accent}">
          <span class="project-mark">${project.mark}</span>
          <span class="project-content">
            <span class="project-meta">
              <span>${project.type}</span>
              <b>${project.status}</b>
            </span>
            <h3>${project.title}</h3>
            <p>${project.short}</p>
          </span>
        </button>
      `
    )
    .join("");

  projectGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      activeProjectId = card.dataset.project;
      renderProjects();
      renderDetail();
    });
  });
}

function renderDetail() {
  const project = projects.find((item) => item.id === activeProjectId) || projects[0];

  projectDetail.innerHTML = `
    <span class="status-pill">${project.status}</span>
    <h3>${project.title}</h3>
    <p class="case-summary">${project.short}</p>

    <div class="case-outcome">
      ${project.impact.map((item) => `<span>${item}</span>`).join("")}
    </div>

    <div class="case-grid">
      <div class="case-block">
        <h4>Before</h4>
        <p>${project.before}</p>
      </div>
      <div class="case-block">
        <h4>After</h4>
        <p>${project.after}</p>
      </div>
    </div>

    <div class="case-grid">
      <div class="case-block">
        <h4>Problem</h4>
        <p>${project.problem}</p>
      </div>
      <div class="case-block">
        <h4>Solution</h4>
        <p>${project.solution}</p>
      </div>
    </div>

    <div class="workflow-block">
      <h4>Workflow</h4>
      <ul class="workflow-list">
        ${project.workflow.map((step, index) => `<li><span>${index + 1}</span>${step}</li>`).join("")}
      </ul>
    </div>

    <div class="integration-block">
      <h4>Integrations</h4>
      <div class="tag-list">
        ${project.integrations.map((item) => `<span>${item}</span>`).join("")}
      </div>
    </div>
  `;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));

    const current = projects.find((project) => project.id === activeProjectId);
    const currentStillVisible =
      activeFilter === "all" || current?.category.includes(activeFilter);

    if (!currentStillVisible) {
      activeProjectId = visibleProjects()[0]?.id || projects[0].id;
    }

    renderProjects();
    renderDetail();
  });
});

function setupReveal() {
  const targets = document.querySelectorAll(
    ".value-strip, .section-heading, .project-card, .case-panel, .comparison-grid article, .capability-grid article, .platform-section, .process-list li"
  );

  targets.forEach((target) => target.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((target) => observer.observe(target));
}

renderProjects();
renderDetail();
setupReveal();
