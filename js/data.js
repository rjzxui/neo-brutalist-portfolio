/*
 * ALL SITE CONTENT LIVES HERE.
 * Edit this file and every page (home, projects, certifications) updates.
 */
window.PORTFOLIO = {
  sampleNotice: false,

  person: {
    name: "Rishaan Kala",
    first: "Rishaan",
    brand: "KALA",
    role: "Full Stack Developer",
    tagline:
      "I build web applications, developer tools and automation that turn ambitious ideas into working products.",
    email: "rishaankalaaa@gmail.com",
    github: "https://github.com/rjzxui",
    linkedin: "https://www.linkedin.com/in/rishaankala",
    site: "https://www.rishaankala.space/",
    location: "Mumbai, India",
  },

  // `id` is used for ?tag= filtering on the projects page
  skills: [
    { id: "React", label: "React", icon: "react" },
    { id: "TypeScript", label: "TypeScript", icon: "ts" },
    { id: "Node.js", label: "Node.js", icon: "node" },
    { id: "Tailwind CSS", label: "Tailwind CSS", icon: "tailwind" },
    { id: "Python", label: "Python", icon: "python" },
    { id: "Git", label: "Git", icon: "git" },
  ],

  projects: [
    {
      id: "gearzily",
      title: "Gearzily",
      art: "search",
      color: "purple",
      category: "Web",
      summary: "A live website for showcasing gaming gear and setups.",
      description:
        "Gearzily is a live website for showcasing your gaming gear, discovering setups and building a profile around the way you play.",
      tags: [],
      links: [{ label: "Live site", href: "https://gearzly.makes.fyi" }],
    },
    {
      id: "aerotrace",
      title: "AeroTrace",
      art: "radar",
      color: "pink",
      category: "Aviation",
      summary: "A local flight recorder for Microsoft Flight Simulator.",
      description:
        "A local flight recorder for Microsoft Flight Simulator with real-time telemetry, interactive route mapping, flight analysis, synchronized charts, post-flight reports and SQLite persistence.",
      tags: ["SQLite", "MSFS"],
      links: [{ label: "Source", href: "https://github.com/rjzxui/aerotrace" }],
    },
    {
      id: "gitpusher",
      title: "GitPusher",
      art: "branch",
      color: "lime",
      category: "Tools",
      summary: "A configurable VS Code extension that automates Git workflows.",
      description:
        "A configurable Visual Studio Code extension that automates Git workflows from the status bar or Command Palette, including staging, commits, pull/rebase and optional tests, with safe stops on conflicts or failed checks.",
      tags: ["VS Code", "Git"],
      links: [{ label: "Source", href: "https://github.com/rjzxui/gitpusher" }],
    },
    {
      id: "obsidian-vault-cli",
      title: "Obsidian Vault CLI",
      art: "terminal",
      color: "pink",
      category: "Tools",
      summary: "A TypeScript CLI for managing and automating Obsidian vaults.",
      description:
        "A TypeScript command-line tool for managing and automating Obsidian vaults, with 100+ commands and direct file access.",
      tags: ["TypeScript", "CLI"],
      links: [
        { label: "Source", href: "https://github.com/rjzxui/obsidian-vault-cli" },
      ],
    },
  ],

  // category: Web Development | Frontend | Backend | Database | Tools & Platforms
  certifications: [
    {
      id: "cert-openai-agents",
      issuer: "OpenAI",
      title: "OpenAI Academy: Agents and Workflows",
      date: "2026-10",
      category: "AI",
      description: "Credential ID: ac2b17b1-71e2-48ce-80a3-3f0700d2fd3c",
      tags: ["AI", "Agents", "Workflows"],
      color: "lime",
      url: "",
    },
    {
      id: "cert-aws-genai",
      issuer: "Amazon Web Services (AWS)",
      title: "AWS Educate Introduction to Generative AI (Training Badge)",
      date: "2026-10",
      category: "AI",
      description: "Issued Oct 18, 2026. Expires Apr 18, 2027.",
      tags: ["AI", "AWS"],
      color: "pink",
      url: "",
    },
    {
      id: "cert-claude-101",
      issuer: "Anthropic",
      title: "Claude Academy: Claude 101",
      date: "2026-10",
      category: "AI",
      description: "Credential ID is listed on the resume.",
      tags: ["AI", "Claude"],
      color: "purple",
      url: "",
    },
    {
      id: "cert-linkedin-genai",
      issuer: "LinkedIn",
      title: "Generative AI: From Prompts to Partnership",
      date: "2026-10",
      category: "AI",
      description: "Issued by LinkedIn.",
      tags: ["AI"],
      color: "lime",
      url: "",
    },
    {
      id: "cert-hackday",
      issuer: "Unstop",
      title: "Certificate of Excellence | Top 50 at HACKDAY1.0 HACKATHON",
      date: "2026-09",
      category: "Hackathon",
      description: "Credential ID: HKD10-2026-T005",
      tags: ["Hackathon"],
      color: "pink",
      url: "",
    },
  ],

  // No work experience to list.
  experience: [],

  blog: {
    topics: ["Developer tooling", "Web performance", "Automation", "Flight simulation"],
    posts: [],
  },
};
