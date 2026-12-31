import type { LegalDocument } from "../legal.types";

/** Word for word from https://cypen.ai/privacy. */
export const privacyPolicyContent: LegalDocument = {
  title: "Privacy Policy",
  updated: "Effective date: 12 November 2026",
  path: "/privacy-policy",
  intro: [
    "This policy explains how cypen.ai collects, uses, stores and protects the personal information you share with us when you visit our website, request pricing, sign an engagement, or otherwise get in touch.",
  ],
  sections: [
    {
      id: "who-we-are",
      title: "1. Who we are",
      blocks: [
        {
          type: "paragraph",
          text: "cypen.ai is an AI-accelerated offensive security service offered by Agentic Security Pty Ltd (ABN\u00a042\u00a0701\u00a0054\u00a0506). The personal information controller for this website is Agentic Security Pty Ltd, with an Australian principal place of business. For privacy questions, email [info@cypen.ai](mailto:info@cypen.ai).",
        },
      ],
    },
    {
      id: "what-we-collect",
      title: "2. What we collect",
      blocks: [
        {
          type: "paragraph",
          text: "We collect only the information needed to respond to you, provide pricing, or deliver services:",
        },
        {
          type: "list",
          items: [
            "**Contact details** — name, work email address, optional phone number, and any details you provide in a message or scoping form.",
            "**Quote and engagement data** — engagement type, scope answers, pricing selections, signed quote records, and any purchase order or billing references you provide.",
            "**Technical data** — IP address, browser type, device information, and pages visited. This is collected automatically through server logs and analytics.",
            "**Communications** — emails, support requests, and any other correspondence.",
          ],
        },
      ],
    },
    {
      id: "how-we-use-your-information",
      title: "3. How we use your information",
      blocks: [
        { type: "paragraph", text: "We use your information to:" },
        {
          type: "list",
          items: [
            "Respond to enquiries and provide pricing or scoping information.",
            "Prepare, sign, and manage engagement quotes and statements of work.",
            "Deliver penetration testing and security services.",
            "Process billing and maintain business records.",
            "Improve the website, security, and user experience.",
            "Comply with legal and professional obligations.",
          ],
        },
      ],
    },
    {
      id: "legal-basis-for-processing",
      title: "4. Legal basis for processing",
      blocks: [
        {
          type: "paragraph",
          text: "We process personal information on the basis of our legitimate business interests, the performance of a contract, compliance with legal obligations, or your consent, depending on the context. Where consent is required, you can withdraw it at any time by contacting us.",
        },
      ],
    },
    {
      id: "how-we-share-information",
      title: "5. How we share information",
      blocks: [
        {
          type: "paragraph",
          text: "We do not sell your personal information. We share it only with service providers who help us operate the business (for example, cloud hosting, database, analytics, payment, and electronic signature services), and only under confidentiality and security obligations.",
        },
        {
          type: "paragraph",
          text: "We use Cloudflare Turnstile to protect our forms from automated spam. Cloudflare processes technical browser and network information for this verification. See [Cloudflare’s privacy policy](https://www.cloudflare.com/privacypolicy/).",
        },
        {
          type: "paragraph",
          text: "We use PostHog for website analytics, error monitoring, and session replay. PostHog processes pseudonymous visitor and session identifiers, page and interaction data, device information, and diagnostic data. Form input values are masked in session replays and are not included in our custom analytics events. See [PostHog’s privacy notice](https://posthog.com/privacy).",
        },
        {
          type: "paragraph",
          text: "We may disclose information if required by law, regulation, legal process, or to protect our rights, property, or safety.",
        },
      ],
    },
    {
      id: "security",
      title: "6. Security",
      blocks: [
        {
          type: "paragraph",
          text: "We apply appropriate technical and organisational security measures to protect the information we hold, including access controls, encryption in transit, and secure hosting environments. We also apply the same security discipline to our own infrastructure that we apply to client testing.",
        },
      ],
    },
    {
      id: "data-retention",
      title: "7. Data retention",
      blocks: [
        {
          type: "paragraph",
          text: "We keep your information for as long as needed for the purposes described in this policy, or as required by law, professional standards, or contract. When no longer needed, we delete or anonymise it securely.",
        },
      ],
    },
    {
      id: "cookies-and-tracking",
      title: "8. Cookies and tracking",
      blocks: [
        {
          type: "paragraph",
          text: "Our website uses cookies and browser storage to assign a pseudonymous visitor identifier, understand page views and interactions, diagnose errors, and associate activity with a browser session. Session replay may record how a visitor navigates the site; text entered into form fields is masked. We do not identify visitors in PostHog using their name or email address. You can control cookies and stored site data through your browser settings.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "9. Your rights",
      blocks: [
        {
          type: "paragraph",
          text: "Depending on your location, you may have rights to access, correct, delete, restrict, or export your personal information, or to object to certain processing. To exercise these rights, contact us at [info@cypen.ai](mailto:info@cypen.ai). We will respond within a reasonable timeframe and may need to verify your identity before acting.",
        },
      ],
    },
    {
      id: "third-party-links",
      title: "10. Third-party links",
      blocks: [
        {
          type: "paragraph",
          text: "This website may contain links to third-party sites. We are not responsible for the privacy practices or content of those sites. We encourage you to read their privacy policies before submitting information.",
        },
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "11. Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this policy from time to time. The effective date at the top of this page will be revised accordingly. We encourage you to review the policy periodically.",
        },
      ],
    },
    {
      id: "contact-us",
      title: "12. Contact us",
      blocks: [
        {
          type: "paragraph",
          text: "If you have questions about this privacy policy or how we handle your information, please contact us at [info@cypen.ai](mailto:info@cypen.ai).",
        },
      ],
    },
  ],
};
