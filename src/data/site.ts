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

export type ExperienceRole = {
  role: string;
  company: string;
  location: string;
  period: string;
  initials: string;
  summary?: string;
  highlights: string[];
  technologies: string[];
};

export const experience = {
  heading: "Making complex things feel simple.",
  intro:
    "I have over 9 years of experience building web and mobile applications and working with databases. Here is a short overview of my roles — full details are in my résumé.",
  current: {
    role: "Senior Software Engineer",
    company: "Jobber",
    location: "Edmonton, AB",
    period: "Aug 2021 — Present",
    initials: "J",
    summary:
      "I build reliable product experiences with a team that helps small businesses succeed.",
    highlights: [
      "Build and ship customer-facing features across the stack, balancing usability, performance, and maintainability.",
      "Contribute to technical design and architecture discussions, helping the team choose practical, long-lived solutions.",
      "Raise the bar through thoughtful code reviews, pairing, and sharing context with teammates.",
      "Use AI models like Claude, OpenAI, Grok, and Gemini in daily development work.",
      "Partner with Product and Design to shape the product roadmap and deliver features that solve customer needs.",
      "Research and share best practices with the team.",
      "Mentor teammates at all levels and support their growth.",
      "Explain complex technical ideas clearly to technical and non-technical people.",
    ],
    technologies: [
      "Ruby on Rails",
      "React",
      "GraphQL",
      "PostgreSQL",
      "GitHub",
      "Claude",
      "Codex",
    ],
  } satisfies ExperienceRole,
  earlier: [
    {
      role: "Full Stack Developer",
      company: "Paper Leaf",
      location: "Edmonton, AB",
      period: "Feb 2021 — Mar 2021",
      initials: "PL",
      highlights: [
        "Built small modules for existing systems to add new features for clients.",
        "Maintained and updated website plugins.",
        "Joined client meetings and helped with project planning.",
        "Tested websites, documented bugs, and reported them to the project manager.",
      ],
      technologies: ["PHP", "Laravel", "MySQL", "Sass", "Bootstrap", "GitHub"],
    },
    {
      role: "Full Stack Developer",
      company: "PDERAS Consulting Group",
      location: "Edmonton, AB",
      period: "Oct 2018 — Feb 2021",
      initials: "PCG",
      highlights: [
        "Built front-end and back-end code to meet customer requirements.",
        "Designed, tested, and supported four live web applications.",
        "Added new modules and components to existing systems.",
        "Researched tools and technologies to find the best solution for each task.",
        "Wrote and updated project documentation.",
        "Helped teammates on several projects.",
      ],
      technologies: [
        "PHP",
        "Laravel",
        "MySQL",
        "JavaScript",
        "Vue.js",
        "Tailwind CSS",
        "Sass",
        "GitHub",
      ],
    },
    {
      role: "Systems Support (Co-op)",
      company: "Imperial Oil Strathcona Refinery",
      location: "Edmonton, AB",
      period: "May 2017 — Aug 2017",
      initials: "IO",
      highlights: [
        "Wrote SQL queries to add, read, update, and delete data in Access databases.",
        "Designed database models and rules using ER diagrams.",
        "Built forms to create, view, update, and delete records.",
        "Built reports based on client requirements.",
        "Met with clients to gather requirements for new databases.",
        "Wrote documentation, tested code, and fixed bugs.",
      ],
      technologies: ["VB.NET", "Microsoft Access"],
    },
  ] satisfies ExperienceRole[],
  education: {
    school: "Northern Alberta Institute of Technology (NAIT)",
    location: "Edmonton, AB",
    program: "Digital Media and IT (DMIT) — Computer Software Development",
    period: "Sep 2015 — Apr 2018",
  },
};

export const contact = {
  body: "I'm open to conversations about senior software engineering roles, thoughtful teams, and interesting problems. Email is the best way to reach me.",
};
