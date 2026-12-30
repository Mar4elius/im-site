/**
 * SITE CONTENT — single source of truth
 * ---------------------------------------------------------------------------
 * PLACEHOLDER CONTENT NOTICE
 * This file currently contains placeholder copy for the layout preview.
 *
 * Real / provided by site owner or resume:
 *   - name, role, company, location, email, GitHub and LinkedIn links,
 *     portrait, résumé, work history, education, skills
 *
 * Still placeholder (review before launch):
 *   - availability, intro, SEO description, focus area, about copy,
 *     contact copy
 * ---------------------------------------------------------------------------
 */

export const profile = {
  name: "Igor Marchenko",
  role: "Senior Software Engineer",
  company: "Jobber",
  location: "Edmonton, Alberta, Canada",
  locationShort: "Edmonton, Alberta",
  locality: "Edmonton",
  region: "AB",
  country: "CA",
  email: "imarchenko1@protonmail.com",
  /** Set to an empty string to hide the availability badge. */
  availability: "Open to new opportunities",
  intro:
    "I'm a Senior Software Engineer at Jobber, building thoughtful, reliable software for the web. I care about clear thinking, good craft, and products that make everyday work easier.",
  seoDescription:
    "Igor Marchenko is a Senior Software Engineer at Jobber, based in Edmonton, Alberta, with experience building thoughtful, reliable web software.",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://www.imarchenko.com",
};

export type Social = {
  label: string;
  href: string;
  icon: "linkedin" | "github";
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/igor-marchenko-126b00132/",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/Mar4elius",
    icon: "github",
  },
];

export const glanceItems = [
  { label: "Currently", value: "Senior Software Engineer at Jobber" },
  { label: "Focus", value: "Product engineering across the stack" },
  { label: "Based in", value: "Edmonton, Alberta, Canada" },
];

export const about = {
  heading: "Engineering with care.",
  paragraphs: [
    "I'm Igor, a Senior Software Engineer at Jobber, based in Edmonton, Alberta. I enjoy building reliable, thoughtful software — the kind that feels simple to use and holds up when it matters.",
    "Over the years I've worked across the stack, partnered closely with product and design, and learned that the best engineering is equal parts curiosity, clear communication, and attention to detail. I'm happiest in teams that care about craft and outcomes.",
  ],
  skillGroups: [
    {
      label: "Languages",
      items: ["JavaScript", "TypeScript", "PHP", "Ruby", "SQL"],
    },
    {
      label: "Frameworks & tools",
      items: [
        "Laravel",
        "Ruby on Rails",
        "React",
        "React Native",
        "Vue.js",
        "Tailwind CSS",
        "GraphQL",
        "PostgreSQL",
        "MySQL",
        "AWS",
        "GitHub",
      ],
    },
    {
      label: "AI tools",
      items: [
        "Anthropic Claude",
        "OpenAI GPT",
        "OpenAI Codex",
        "Grok",
        "Gemini",
      ],
    },
  ],
};

export const experience = {
  heading: "Making complex things feel simple.",
  intro:
    "I have over 9 years of experience building web and mobile applications and working with databases. This is my current role — full work history is in my résumé.",
  current: {
    role: "Senior Software Engineer",
    company: "Jobber",
    location: "Edmonton, AB",
    period: "Aug 2021 — Present",
    summary:
      "I'm part of the team that owns the communications system, contributing across the front end and back end to help organizations send their SMS and email communications reliably.",
    highlights: [
      "Build and ship customer-facing features across the stack, balancing usability, performance, and maintainability.",
      "Contribute to technical design and architecture discussions, helping the team choose practical, long-lived solutions.",
      "Raise the bar through thoughtful code reviews, pairing, and sharing context with teammates.",
      "Use AI models like Claude, OpenAI, Grok, and Gemini to speed up daily development and improve code quality.",
      "Partner with Product and Design to shape the product roadmap, delivering high-impact features that solve real customer needs.",
      "Research and share best practices, helping the team stay current and work more effectively.",
      "Mentor teammates at all levels, giving thoughtful feedback and supporting their growth.",
      "Explain complex technical ideas clearly, adapting communication for both technical and non-technical audiences.",
    ],
  },
  earlierNote:
    "Earlier engineering experience from 2018–2021 is summarized in my résumé.",
};

export const contact = {
  body: "I'm open to conversations about senior software engineering roles, thoughtful teams, and interesting problems. Email is the best way to reach me.",
};
