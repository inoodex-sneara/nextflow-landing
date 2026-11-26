export type Feature = {
  slug: string;
  label: string;
  popular: boolean;
  title: string;
  promise: string;
  description: string;
  detail: string;
  benefits: string[];
  steps: { title: string; description: string }[];
  stats: { value: string; label: string }[];
};

export const features: Feature[] = [
  {
    slug: "subscription-billing",
    label: "Revenue",
    popular: false,
    title: "Subscription Billing",
    promise: "billing that keeps revenue moving",
    description:
      "Automated recurring billing, usage-based metering, and instant invoicing built for SaaS scale.",
    detail:
      "Launch flexible pricing models without engineering overhead. NextFlow keeps subscriptions, usage, invoices, and revenue reporting in one reliable operating system.",
    benefits: [
      "Flexible recurring and usage-based plans",
      "Automatic invoice generation and reminders",
      "Revenue, churn, and MRR reporting",
      "Secure payment provider integrations",
    ],
    steps: [
      {
        title: "Connect your payments",
        description: "Bring your payment setup and plans into one workspace.",
      },
      {
        title: "Set up your billing rules",
        description: "Choose recurring or usage-based pricing for each plan.",
      },
      {
        title: "Track revenue as it grows",
        description: "Review invoices, renewals, and revenue performance.",
      },
    ],
    stats: [
      { value: "99.99%", label: "Billing uptime" },
      { value: "3x", label: "Faster setup" },
    ],
  },
  {
    slug: "customer-onboarding",
    label: "Growth",
    popular: false,
    title: "Customer Onboarding",
    promise: "onboarding that gets customers to value",
    description:
      "Guided workspace setup, automated checklists, and personalized activation flows out of the box.",
    detail:
      "Turn every new signup into an active customer with guided setup, timely checklists, and personalized onboarding journeys that adapt to each team.",
    benefits: [
      "Branded workspace setup flows",
      "Progressive activation checklists",
      "Behavior-based customer journeys",
      "Clear onboarding performance insights",
    ],
    steps: [
      {
        title: "Map the first milestones",
        description: "Choose the key actions that help each customer get started.",
      },
      {
        title: "Guide every new signup",
        description: "Give customers a clear, personalized path through setup.",
      },
      {
        title: "Improve activation",
        description: "Use onboarding insights to spot and remove friction.",
      },
    ],
    stats: [
      { value: "42%", label: "Higher activation" },
      { value: "24/7", label: "Guided support" },
    ],
  },
  {
    slug: "webhook-api-sync",
    label: "Integrations",
    popular: true,
    title: "Webhook & API Sync",
    promise: "seamless sync",
    description:
      "Connect external services in real time with reliable webhooks, retries, and developer-first APIs.",
    detail:
      "Create dependable real-time connections across your stack with developer-friendly APIs, observable webhooks, automatic retries, and clear delivery logs.",
    benefits: [
      "Real-time event and webhook delivery",
      "Automatic retries with backoff",
      "Developer-first REST API",
      "Complete delivery monitoring",
    ],
    steps: [
      {
        title: "Set up a connection",
        description: "Connect an endpoint or service to your workspace.",
      },
      {
        title: "Receive real-time events",
        description: "Keep connected systems updated as activity happens.",
      },
      {
        title: "Automate your workflow",
        description: "Use synced events to trigger the next action automatically.",
      },
    ],
    stats: [
      { value: "<100ms", label: "Event latency" },
      { value: "99.9%", label: "Delivery reliability" },
    ],
  },
  {
    slug: "role-based-access",
    label: "Security",
    popular: false,
    title: "Role-Based Access",
    promise: "secure access for every teammate",
    description:
      "Granular team permissions, SAML SSO, and full audit logs to keep every workspace secure.",
    detail:
      "Give every person the right level of access. NextFlow combines role-based permissions, enterprise identity, and audit visibility to keep work secure.",
    benefits: [
      "Custom roles and granular permissions",
      "SAML SSO and identity providers",
      "Workspace and tenant-level controls",
      "Searchable security audit logs",
    ],
    steps: [
      {
        title: "Create roles for your team",
        description: "Match workspace roles to the way your organization works.",
      },
      {
        title: "Set clear permissions",
        description: "Give each role access to only the tools it needs.",
      },
      {
        title: "Review access activity",
        description: "Use audit logs to keep changes visible and accountable.",
      },
    ],
    stats: [
      { value: "SOC 2", label: "Security-ready" },
      { value: "100%", label: "Audit coverage" },
    ],
  },
  {
    slug: "attendance-reports",
    label: "Reporting",
    popular: false,
    title: "Attendance Reports",
    promise: "reporting you can act on",
    description:
      "Generate and export clear employee attendance reports in real time.",
    detail:
      "Create attendance summaries, timecards, and punch reports for your team, then export them in the format that works for you.",
    benefits: [
      "Timecards and employee punch reports",
      "Who's In/Out and attendance summaries",
      "Abnormal time and overtime reports",
      "PDF and Excel export options",
    ],
    steps: [
      {
        title: "Choose a report",
        description: "Select the attendance view that answers your question.",
      },
      {
        title: "Review team activity",
        description: "See timecards, hours, and attendance patterns together.",
      },
      {
        title: "Export and share",
        description: "Download a clear report for your team or records.",
      },
    ],
    stats: [
      { value: "9", label: "Report types" },
      { value: "2", label: "Export formats" },
    ],
  },
];
