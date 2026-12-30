/**
 * SITE CONTENT — single source of truth
 * ---------------------------------------------------------------------------
 * PLACEHOLDER CONTENT NOTICE
 * This file currently contains placeholder copy for the layout preview.
 *
 * Real / carried over from the old site (verify before launch):
 *   - name, role, company, location, email, GitHub and LinkedIn links, portrait
 *
 * Placeholder (replace before launch):
 *   - availability, intro, SEO description, focus area, about copy, skills,
 *     role dates, experience summary and highlights, contact copy
 *
 * Other placeholder assets:
 *   - public/resume.pdf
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
  email: "marauman@gmail.com",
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
      items: ["TypeScript", "JavaScript", "SQL", "Ruby", "PHP"],
    },
    {
      label: "Frameworks & tools",
      items: [
        "React",
        "Node.js",
        "Ruby on Rails",
        "PostgreSQL",
        "GraphQL",
        "Anthropic Claude",
        "OpenAI GPT",
      ],
    },
    {
      label: "Strengths",
      items: [
        "System design",
        "Technical leadership",
        "Mentoring",
        "Cross-functional delivery",
      ],
    },
  ],
};

export const experience = {
  heading: "Making complex things feel simple.",
  intro:
    "A snapshot of where I work and what I focus on. Full work history is in my résumé.",
  current: {
    role: "Senior Software Engineer",
    company: "Jobber",
    location: "Edmonton, AB",
    period: "2022 — Present",
    summary:
      "Building reliable product experiences with a team that helps small businesses succeed.",
    highlights: [
      "Build and ship customer-facing features across the stack, balancing usability, performance, and maintainability.",
      "Contribute to technical design and architecture discussions, helping the team choose practical, long-lived solutions.",
      "Raise the bar through thoughtful code reviews, pairing, and sharing context with teammates.",
    ],
  },
  earlierNote:
    "Earlier engineering experience from 2018–2022 is summarized in my résumé.",
};

export const contact = {
  body: "I'm open to conversations about senior software engineering roles, thoughtful teams, and interesting problems. Email is the best way to reach me.",
};
