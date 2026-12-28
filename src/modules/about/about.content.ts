export const heroContent = {
  title: "About Cypen",
  text: "Every organisation should be able to answer one simple question.",
  question: "“Are we exposed?”",
};

export const missionContent = {
  statement:
    "Cypen is an Australian cyber security platform which continuously discovers, validates and remediates vulnerabilities across your attack surface.",
  mission:
    "Our mission is to give security teams the confidence to answer that question, whenever it’s asked.",
};

/** `\u00a0` keeps two words together, so titles break as designed. */
export const beliefsContent = {
  title: "What we believe",
  items: [
    {
      icon: { src: "/images/about/continuous.svg", width: 50.2 },
      title: "Security testing should\u00a0be continuous.",
      text: "Your attack surface changes continuously. Your security testing should too.",
    },
    {
      icon: { src: "/images/about/evidence.svg", width: 50 },
      title: "Every finding should be\u00a0backed by evidence.",
      text: "Your team shouldn’t have to sift through thousands of alerts and false positives to determine what’s actually exploitable and what needs fixing first.",
    },
    {
      icon: { src: "/images/about/fix.svg", width: 50.2 },
      title: "Finding a vulnerability is only half the job.",
      text: "Security products should help you fix vulnerabilities as quickly as possible, working within the tools and workflows your team already uses.",
    },
  ],
};

export const investorsContent = {
  title: ["Backed by", "experienced investors."],
  text: "We’re supported by investors who share our vision for the future of cyber security, and bring experience building and scaling technology companies.",
  comingSoon: "Coming Soon",
};

export const demoContent = {
  eyebrow: "Demo",
  title: "Get proof of what attackers can exploit.",
  lead: "Discover how Cypen",
  text: "continuously finds, validates and helps you fix vulnerabilities across your attack surface.",
};
