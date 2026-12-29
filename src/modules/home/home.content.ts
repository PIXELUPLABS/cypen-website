import { routes } from "@/config/routes";
import type {
  BlogPost,
  FaqItem,
  FindingRow,
  HowItWorksItem,
  SolutionStep,
} from "./home.types";

/**
 * All copy on the home page, word for word from the design.
 *
 * TODO: the design has no copy for the entries that use this placeholder.
 */
const COPY_TO_COME = "Copy to come.";

export const heroContent = {
  title: "Secure your attack surface against autonomous adversaries.",
};

export const introContent = {
  lead: "Cypen is an AI-powered",
  text: "offensive security platform that continuously tests your internet-facing applications and infrastructure.",
  closing:
    "Give leadership an answer you can stand behind, with proof of what’s exploitable and a clear plan for what to fix first.",
  cta: "Free attack surface assessment",
};

export const proofContent = {
  statement: "Even the best security teams can miss vulnerabilities.",
  finding: {
    id: "CYP-0417",
    title: "Exposure Found",
    rows: [
      { label: "Attack Surface Grew", tone: "neutral" },
      { label: "Data Exposed", tone: "alert" },
      { label: "Cypen Identified", tone: "neutral" },
      { label: "Fixed", tone: "fixed" },
    ] satisfies FindingRow[],
    severity: "High",
  },
};

export const problemContent = {
  eyebrow: "Problem",
  title: "Are we exposed?",
  /** Appears one clause at a time. */
  description: [
    "Your CEO is asking…",
    "But you’re not sure",
    "you can see every system",
    "that could be affected.",
  ],
  sceneAlt:
    "News of a critical flaw, NemesisIIS, breaks. Your CEO calls and asks “Are we exposed?” Your team thinks: Can we see it all? What’s affected? How do we fix it?",
  /** Plays in the same place, after the scene above. */
  slides: [
    {
      title: "Your attack surface is growing.",
      stat: "45%",
      isStatWide: false,
      statText:
        "of AI-generated code introduced risky security flaws. — Veracode",
      text: "AI is making it easier for your colleagues to build new systems, and harder for you to keep track of what’s exposed to the internet.",
    },
    {
      title: "Does this vulnerability take priority?",
      stat: "7.8%",
      isStatWide: true,
      statText:
        "of vulnerabilities only warrant critical priority after validation. — CheckPoint",
      text: "Your current tools tell you a vulnerability is critical, but don’t always give you the evidence to know what needs your attention first.",
    },
    {
      title: "You’re buried in maybes.",
      stat: "89%",
      isStatWide: false,
      statText: "of Qualys findings were not exploitable. — Qualys",
      text: "Your team spends hours sifting through findings, while the questions you’re accountable for still go unanswered.",
    },
  ],
  slidesAlt:
    "A map of your known assets grows as new systems appear at its edge. A critical CVE drops, and every system might be affected. A scanner report then fills with 1,208 findings marked “maybe”, and only one of them is exploitable.",
  report: {
    title: "Scanner report · Tue 09:14",
    unit: "findings",
    counts: [2, 412, 1208],
    chip: "Maybe",
    verdict: "Not Exploitable…",
    scanning: "Scanning…",
    more: "+ 406 more maybes",
    tally: "6 of 6 not exploitable",
    exploitable: {
      id: "CVE-2026-0117",
      host: "app.example.com",
      severity: "High",
      verdict: "Exploitable",
    },
    rows: [
      { id: "CVE-2024-3094", host: "build-01.internal", severity: "High" },
      { id: "CVE-2026-1042", host: "api.example.com", severity: "Critical" },
      { id: "CVE-2025-8812", host: "vpn.example.com", severity: "High" },
      { id: "CVE-2025-2291", host: "cdn.example.com", severity: "Medium" },
      { id: "CVE-2026-0455", host: "staging.example.com", severity: "Medium" },
      { id: "CVE-2025-6603", host: "mail.example.com", severity: "Medium" },
      { id: "CVE-2025-1974", host: "ai-demo.example.com", severity: "Low" },
      { id: "CVE-2026-0117", host: "app.example.com", severity: "High" },
      { id: "CVE-2025-1000", host: "vpn.example.com", severity: "High" },
      { id: "CVE-2026-8919", host: "ai-demo.example.com", severity: "Medium" },
      { id: "CVE-2025-7839", host: "staging.example.com", severity: "Low" },
      { id: "CVE-2026-6759", host: "build-07.internal", severity: "Medium" },
      { id: "CVE-2025-5679", host: "api.example.com", severity: "Low" },
      { id: "CVE-2025-3519", host: "cdn.example.com", severity: "Low" },
    ],
  },
};

export const solutionContent = {
  eyebrow: "Solution",
  title: "Find the flaws before attackers do.",
  steps: [
    {
      name: "Visibility",
      label: "01",
      description:
        "Find internet-facing assets missing from your inventory and keep them in view as your attack surface changes.",
      href: routes.howCypenWorks,
      card: {
        title: "acme.com",
        marker: "*",
        rows: [
          { label: "api.acme.com" },
          { label: "staging.acme.com", isFlagged: true },
          { label: "vpn.acme.com" },
        ],
      },
    },
    {
      name: "Depth",
      label: "One liner",
      description:
        "Cypen reasons and tests like an attacker to identify unintended behaviours in applications. Minor weaknesses are changed into a single exploit path with elevated impact.",
      href: routes.howCypenWorks,
      card: {
        title: "/api/users",
        marker: "{}",
        rows: [
          { label: "GET" },
          { label: "POST", isFlagged: true },
          { label: "PUT" },
        ],
      },
    },
    {
      name: "Remediate",
      label: "03",
      description: COPY_TO_COME,
      href: routes.howCypenWorks,
      card: { title: "", marker: "", rows: [] },
    },
    {
      name: "Continuous",
      label: "04",
      description: COPY_TO_COME,
      href: routes.howCypenWorks,
      card: { title: "", marker: "", rows: [] },
    },
  ] satisfies SolutionStep[],
};

export const howItWorksContent = {
  eyebrow: "How it works",
  title: "Continuous security validation that keeps pace with change.",
  items: [
    { title: "Attack Surface Discovery", description: COPY_TO_COME },
    {
      title: "Intelligence & Reasoning",
      description:
        "Cypen builds an understanding of how your systems should work, using business context to identify potential vulnerabilities worth testing.",
    },
    { title: "Vulnerability Testing", description: COPY_TO_COME },
    { title: "Remediate & Retest", description: COPY_TO_COME },
    { title: "Continuous Validation", description: COPY_TO_COME },
  ] satisfies HowItWorksItem[],
  screenshotAlt:
    "Cypen’s application model screen, listing API routes with their expected behaviour and the hunt leads to test",
};

export const testimonialContent = {
  eyebrow: "Testimonial",
  items: [
    {
      quote:
        "Cypen found a critical in our website and safely exploited. Our pentest firm had already shared the software was out of date, but they said it couldn't be abused. Cypen gave us the evidence to move it up the list.",
      author: "Head of Cyber Security, Healthcare",
    },
    // TODO: demo copy. Replace these two with real testimonials before launch.
    {
      quote:
        "We used to spend days working out which alerts mattered. Cypen shows us what can really be exploited, with the proof attached, so the team starts with the right fix.",
      author: "IT Director, Healthcare",
    },
    {
      quote:
        "When a new vulnerability makes the news, our board wants an answer the same day. Now we can show them what was tested, when, and what the result was.",
      author: "Chief Technology Officer, Healthcare",
    },
  ],
};

export const faqContent = {
  eyebrow: "FAQs",
  title: "Frequently Asked Questions",
  formPlaceholder: "Have more questions?",
  items: [
    {
      question: "What can Cypen test for us?",
      answer:
        "Cypen tests web apps, APIs, network services, SaaS platforms and any other system that is accessible remotely over the internet. You choose which systems Cypen is allowed to test.",
    },
    { question: "How quickly can we get started?", answer: COPY_TO_COME },
    {
      question: "Is Cypen safe to run on production systems?",
      answer: COPY_TO_COME,
    },
    { question: "How do we get our results?", answer: COPY_TO_COME },
    {
      question: "How does Cypen prioritise what needs fixing?",
      answer: COPY_TO_COME,
    },
    { question: "How accurate are Cypen’s findings?", answer: COPY_TO_COME },
  ] satisfies FaqItem[],
};

const placeholderPost = {
  category: "Research",
  meta: "12 Nov | 2 min read",
  title: "Why good security starts with better questions",
  href: routes.blog,
};

export const blogContent = {
  eyebrow: "Blogs",
  posts: [
    {
      ...placeholderPost,
      accent: "lilac",
      image: { src: "/images/home/blog-1.webp", width: 269, height: 269 },
      mobileImage: "/images/home/blog-1-mobile.webp",
    },
    {
      ...placeholderPost,
      accent: "orange",
      image: { src: "/images/home/blog-2.webp", width: 269, height: 161 },
      mobileImage: "/images/home/blog-2-mobile.webp",
    },
    {
      ...placeholderPost,
      accent: "green",
      image: { src: "/images/home/blog-3.webp", width: 269, height: 77 },
      mobileImage: "/images/home/blog-3-mobile.webp",
    },
  ] satisfies BlogPost[],
};
