import type { ReportSection } from "./report.types";

export const downloadLabel = "Download the full sample report";

/** The form in the viewer, which the button in the hero leads to. */
export const downloadFormId = "download-report";

export const heroContent = {
  title: "Sample Penetration Test\u00a0Report",
  subtitle: "Know what’s exploitable and what to fix first.",
  paragraphs: [
    "Cypen's AI security agents test your applications, infrastructure, cloud environments and SaaS platforms to uncover vulnerabilities and demonstrate their real-world impact.",
    "Get a detailed report your engineers can act on, your customers can review and your auditors can use as evidence.",
    "ISO 27001 - SOC 2 - PCI-DSS",
  ],
};

export const audiencesContent = {
  title: "One report. Three audiences.",
  items: [
    {
      image: "/images/report/engineers.webp",
      phoneImage: "/images/report/engineers-mobile.webp",
      label: "For your engineers",
      title: ["Know what to fix", "and how to fix it."],
      text: "Give your engineers the evidence to reproduce each finding, understand its impact and implement the recommended fix.",
    },
    {
      image: "/images/report/customers.webp",
      phoneImage: "/images/report/customers-mobile.webp",
      label: "For your customers",
      title: ["Give them confidence", "in your security."],
      text: "When an enterprise customer asks for your latest penetration test, you have a clear executive summary and an attestation ready to share.",
    },
    {
      image: "/images/report/auditors.webp",
      phoneImage: "/images/report/auditors-mobile.webp",
      label: "For your auditors",
      title: ["Provide evidence", "of security testing."],
      text: "Give your auditors a record of what was tested, how it was tested, what was found and how findings were addressed.",
    },
  ],
};

export const exploreContent = {
  title: ["Explore a", "sample report."],
  text: "See exactly what you’ll receive from a Cypen continuous penetration test report, from the executive summary through to individual findings and remediation guidance.",
};

/** The nine tabs of the viewer. The design opens on the second. */
export const reportSections: readonly ReportSection[] = [
  {
    title: "Document Controls",
    image: "/images/report/sheet-document-controls.webp",
    audience: "For leadership",
    contents: ["Report", "Table of contents", "Version history"],
  },
  {
    title: "Executive Summary",
    image: "/images/report/sheet-executive-summary.webp",
    phoneImage: "/images/report/sheet-executive-summary-mobile.webp",
    audience: "For leadership and customers",
    text: "Understand the overall risk to your organisation, the most significant findings and what we recommend addressing first, without having to read the technical details.",
    contents: [
      "Overall Risk",
      "Security Assessment",
      "Compliance Considerations",
      "Priority Recommendations",
    ],
  },
  {
    title: "Technical Summary",
    image: "/images/report/sheet-technical-summary.webp",
    audience: "For engineers",
    text: "This section details what was tested, where vulnerabilities were found and how risk is distributed across Acme’s systems.",
    contents: [
      "Pentest Scope",
      "Findings by Severity",
      "Findings by Risk Category",
      "OWASP Top 10 Coverage",
    ],
  },
  {
    title: "Remediation Plan",
    image: "/images/report/sheet-remediation-plan.webp",
    audience: "For engineers",
    text: "This plan sets out what needs fixing first, what can wait and which actions will most reduce Acme’s exposure.",
    contents: [
      "Recommended Remediation Actions",
      "Risk-Based Priorities",
      "Suggested Remediation Timeframes",
    ],
  },
  {
    title: "Finding Example #1",
    image: "/images/report/sheet-finding-1.webp",
    audience: "For engineers",
    text: "Unrestricted File Upload Leading to Code Execution",
    contents: [
      "Vulnerability Description",
      "Affected Assets",
      "Technical Impact",
    ],
  },
  {
    title: "Finding Example #2",
    image: "/images/report/sheet-finding-2.webp",
    audience: "For engineers",
    text: "Server-Side Request Forgery in Link Preview",
    contents: [
      "Reproductive Evidence",
      "Remediation Recommendations",
      "Relevant Standards",
      "Further Reading",
    ],
  },
  {
    title: "Testing Methodology",
    image: "/images/report/sheet-testing-methodology.webp",
    audience: "Method & close-out",
    text: "This appendix describes how the assessment was conducted, which techniques were used and what activities were performed throughout testing.",
    contents: ["Testing Phases", "Activities Performed"],
  },
  {
    title: "Risk Rating",
    image: "/images/report/sheet-risk-rating.webp",
    audience: "For leadership",
    text: "This appendix explains how each finding was rated and how its technical severity relates to the risk it poses to Acme.",
    contents: [
      "Tactical vs Organisational Risk",
      "Likelihood and Consequence",
      "CVSS and EPSS Definitions",
      "Risk Matrix",
    ],
  },
  {
    title: "Cleanup Actions",
    image: "/images/report/sheet-cleanup-actions.webp",
    audience: "Method & close-out",
    text: "This appendix lists any temporary changes or testing artefacts that remain in Acme’s environment and what needs to be done to remove them.",
    contents: ["Outstanding Cleanup Actions", "Remaining Testing Artefacts"],
  },
];

export const platformContent = {
  eyebrow: "The Cypen Platform",
  title: ["All your reports", "and findings in one place."],
  paragraphs: [
    "Access every penetration test, report and finding directly from your Cypen dashboard.",
    "See when testing took place, what was discovered and how remediation is progressing across your organisation.",
  ],
  imageAlt:
    "The Cypen dashboard, listing the internet-facing assets found for a company and which of them need review.",
  features: [
    "Access current and previous reports",
    "Review your testing history and timeline",
    "Track findings through to remediation",
    "Manage one-off and continuous assessments",
  ],
};
