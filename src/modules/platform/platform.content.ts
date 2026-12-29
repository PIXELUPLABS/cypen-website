/** All copy on the How Cypen Works page, word for word from the design. */

export const heroContent = {
  title: ["Find vulnerabilities", "sooner and fix them faster."],
  text: "Cypen’s offensive security agent swarms continuously test your applications and infrastructure as they change. Uncover vulnerabilities deep within your systems before attackers do.",
  sampleReport: "See a sample report",
  screenshotAlt:
    "The Cypen platform showing its model of an application: 214 expected behaviours, 142 routes and 6 hunt leads ready to test.",
} as const;

export const optionsContent = {
  eyebrow: "Problem",
  title: "Choose what to test",
  options: [
    {
      image: "attack-surface",
      title: "Continuous Attack Surface Pentesting",
      text: "Discover and test everything an attacker could reach across your organisation’s internet facing systems.",
      imageAlt:
        "A server linked to four internet-facing systems: ai-demo.acme.com, staging-3.acme.com, files.acme.cloud and www.acme.com.",
    },
    {
      image: "web-application",
      title: "Continuous Web Application Pentesting",
      text: "Uncover vulnerabilities deep within your critical applications through authenticated and unauthenticated testing.",
      imageAlt:
        "An application tested before and after signing in. The signed-in side has a broken access control finding.",
    },
  ],
} as const;

export const stepsContent = {
  eyebrow: "Problem",
  title: "How continuous pentesting works",
  steps: [
    {
      image: "step-discover",
      title: "Discover what’s exposed",
      text: "Cypen maps your internet-facing assets, from domains and IP addresses, to the services running on them. It then explores each target in depth, modelling all intended permissions, auth flows, and application features.",
      imageAlt:
        "An organisation linked to its internet-facing assets, one of them explored for permissions, auth flows and features.",
    },
    {
      image: "step-find",
      title: "Find what’s exploitable",
      text: "Cypen deploys thousands of agents in parallel, each with their own offensive workstation. They hunt security leads and find novel vulnerabilities, including newly disclosed CVEs.",
      imageAlt:
        "Agents testing around the edge of files.acme.cloud and getting in through a novel vulnerability and a new CVE.",
    },
    {
      image: "step-fix",
      title: "Fix what matters most",
      text: "Prioritise vulnerabilities that could lead to a breach. Only findings with demonstrated impact, and reproducible evidence reach your team. Receive exact remediation guidance, and retest immediately after the fix is deployed.",
      imageAlt:
        "Four of many findings have demonstrated impact, and are ranked from one to four.",
    },
    {
      image: "step-test",
      title: "Test what’s changed",
      text: "Alongside scheduled testing, Cypen automatically tests for new exposures whenever it detects changes to your attack surface, such as a new host, application feature or API endpoint.",
      imageAlt: "A new API endpoint appears and a pentest run starts.",
    },
  ],
} as const;

export type Step = (typeof stepsContent)["steps"][number];

export const risksContent = {
  eyebrow: "Problem",
  title: "What Cypen finds",
  text: "From newly disclosed vulnerabilities to complex business logic flaws unique to your applications, Cypen uncovers weaknesses and maps them to 6 key risk categories.",
  risks: [
    {
      icon: "identity",
      title: "Identity & Access Control",
      text: "Uncover weaknesses in user authentication, session management and permissions.",
      examples: [
        "Broken access controls, IDORs, and privilege escalation",
        "Auth and MFA bypasses",
        "Cross-tenant isolation failures",
      ],
    },
    {
      icon: "patch",
      title: "Patch & Configuration Management",
      text: "Identify exploitable software vulnerabilities and insecure configurations",
      examples: [
        "Newly disclosed critical CVEs",
        "AWS, GCP and Azure misconfigurations",
        "SaaS misconfigurations",
      ],
    },
    {
      icon: "logic",
      title: "Logic & Input Validation",
      text: "Discover flaws in how your applications process inputs, enforce business rules and handle complex workflows.",
      examples: [
        "Logic flaws, workflow bypasses and race conditions",
        "SQL, NoSQL and command injection",
        "Cross-site Scripting (XSS) and Server-side Request Forgery (SSRF)",
      ],
    },
    {
      icon: "data",
      title: "Data Protection & Cryptography",
      text: "Identify where sensitive information is exposed, or inadequately protected.",
      examples: [
        "Sensitive PII exposure",
        "Exposed credentials, secrets and backups",
        "Insecure randomness",
      ],
    },
    {
      icon: "network",
      title: "Network Security & Segmentation",
      text: "Uncover exposures that allow access beyond intended security boundaries.",
      examples: [
        "Exposed admin interfaces",
        "Unauthorised access to databases and internal services",
        "Segmentation restriction issues",
      ],
    },
    {
      icon: "surface",
      title: "Attack Surface & Asset Management",
      text: "Discover unknown, unmanaged and unintentionally exposed assets.",
      examples: [
        "Shadow IT and Shadow AI",
        "Undocumented API endpoints",
        "Forgotten assets",
      ],
    },
  ],
} as const;

export type Risk = (typeof risksContent)["risks"][number];

export const findingContent = {
  eyebrow: "Problem",
  title: "What’s in every finding",
  screenshotAlt:
    "The Cypen platform’s attack surface view: 57 assets discovered, 12 of them not in the inventory and in need of review.",
  items: [
    "Severity level",
    "Risk category",
    "CVSS and EPSS rating",
    "Finding description",
    "Affected assets",
    "Exploit evidence",
    "Business impact",
    "Copy-paste remediation for AI tools",
    "MCP server integration",
    "Export to PDF report",
  ],
} as const;

export const safetyContent = {
  eyebrow: "Solution",
  title: "Safety & Control",
  scope: {
    title: "Set the scope",
    text: "An outbound egress policy blocks testing outside the set scope.",
    imageAlt:
      "Two api.acme.com systems inside the scope. The way to vendor.io, outside it, is blocked.",
  },
  schedule: {
    title: "Choose when testing runs",
    text: "Set the hours and choose a daily, weekly or monthly schedule.",
    imageAlt: "A calendar with testing on the weekdays of the first two weeks.",
  },
  trace: {
    title: "Trace testing activity",
    text: "Tag Cypen’s web traffic with a custom HTTP header.",
    imageAlt: "A web request with the header X-Cypen-Test: acme-prod.",
  },
  impact: {
    title: "Minimal impact",
    text: "Cypen confirms exploitability without unnecessary lateral movement or data exfiltration.",
    imageAlt:
      "Once exploitability is confirmed, lateral movement and data exfiltration are both stopped.",
  },
  review: {
    title: "Independent safety",
    text: "A separate safety review checks every action before an agent runs it, blocking disruptive activity.",
    imageAlt:
      "A safety review of four actions. Three are allowed and DROP TABLE users is blocked.",
  },
  design: {
    title: "Secure by design",
    text: "Every pentest is run in a dedicated, network-isolated environment. Cypen is aligned with ISO 27001 and ISO 42001.",
    button: "Visit trust hub",
    imageAlt:
      "Badges for ISO 27001, information security, and ISO 42001, AI management.",
  },
} as const;

export const codingAgentsContent = {
  eyebrow: "Problem",
  title: ["Accelerate remediation", "with your AI coding agents"],
  text: "Connect your AI coding assistants and agent workflows to Cypen via the Model Context Protocol (MCP).",
  imageAlt:
    "Cypen sends new assets, findings, remediation steps and retest results through MCP to Claude Code, Codex and Cursor.",
} as const;

export const integrationsContent = {
  title: ["Integrate Cypen into", "your security operations"],
  text: "Bring verified findings from Cypen into the tools your security team already uses.",
  integrations: [
    {
      logo: "sentinel",
      name: "Microsoft Sentinel",
      text: "Send verified findings directly into your SIEM.",
    },
    {
      logo: "teams",
      name: "Microsoft Teams",
      text: "Share findings and remediation updates with your team.",
    },
    {
      logo: "slack",
      name: "Slack",
      text: "Receive instant notifications when critical vulnerabilities are confirmed.",
    },
  ],
  comingSoon: "Coming soon",
  request: {
    title: "Need another integration?",
    text: "Tell us which tool you use and how you work. We’ll build the integration you need.",
  },
} as const;
