import type { Portfolio } from "./types";

export interface TemplatePreset {
  id: string;
  label: string;
  description: string;
  data: Portfolio;
}

export const templatePresets: TemplatePreset[] = [
  {
    id: "developer",
    label: "Software Developer",
    description:
      "Clean and technical. Highlights projects, skills, and engineering experience.",
    data: {
      name: "Alex Chen",
      title: "Full-Stack Developer",
      bio: "I build fast, accessible web applications with modern tooling. Focused on TypeScript, React, and cloud-native architectures. Open-source contributor and lifelong learner.",
      links: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        website: "https://example.com",
      },
      experience: [
        {
          company: "Acme Corp",
          role: "Senior Software Engineer",
          period: "2023 - Present",
          description:
            "Leading frontend architecture for a SaaS platform serving 50K+ users. Migrated legacy codebase to Next.js, improving load times by 40%.",
        },
        {
          company: "StartupCo",
          role: "Software Engineer",
          period: "2021 - 2023",
          description:
            "Built REST and GraphQL APIs in Node.js. Designed CI/CD pipelines and managed AWS infrastructure.",
        },
      ],
      projects: [
        {
          name: "DevDash",
          description:
            "Open-source developer dashboard aggregating GitHub, Linear, and Slack activity.",
          tags: ["Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          name: "PkgLint",
          description:
            "CLI tool that audits package.json files for security and best practices.",
          tags: ["Node.js", "CLI", "Open Source"],
        },
      ],
      skills: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "Docker",
        "GraphQL",
      ],
    },
  },
  {
    id: "designer",
    label: "Designer & Creative",
    description:
      "Visual and expressive. Showcases design work, creative projects, and process.",
    data: {
      name: "Maya Torres",
      title: "Product Designer",
      bio: "Designing intuitive digital experiences at the intersection of research and craft. I believe great design is invisible — it just works. Previously at a design studio, now freelancing for startups.",
      links: {
        linkedin: "https://linkedin.com",
        website: "https://example.com",
        instagram: "https://instagram.com",
      },
      experience: [
        {
          company: "Freelance",
          role: "Product Designer",
          period: "2024 - Present",
          description:
            "Partnering with early-stage startups to define product strategy, design systems, and ship user-tested interfaces.",
        },
        {
          company: "Pixel Studio",
          role: "UI/UX Designer",
          period: "2022 - 2024",
          description:
            "Led redesign of an e-commerce platform, increasing conversion by 25%. Created and maintained a component library in Figma.",
        },
      ],
      projects: [
        {
          name: "Forma Design System",
          description:
            "A comprehensive design system with 80+ components, tokens, and usage guidelines.",
          tags: ["Figma", "Design Systems", "Documentation"],
        },
        {
          name: "ClearPath App",
          description:
            "Onboarding redesign for a fintech app that reduced drop-off by 35%.",
          tags: ["UX Research", "Prototyping", "Mobile"],
        },
      ],
      skills: [
        "Figma",
        "Prototyping",
        "Design Systems",
        "User Research",
        "Interaction Design",
        "Framer",
        "HTML/CSS",
      ],
    },
  },
  {
    id: "marketer",
    label: "Marketing Professional",
    description:
      "Results-driven and polished. Emphasizes campaigns, metrics, and brand strategy.",
    data: {
      name: "Jordan Blake",
      title: "Growth Marketing Manager",
      bio: "Data-driven marketer who turns insights into growth. I specialize in content strategy, SEO, and paid acquisition. I've helped startups go from zero to their first million in ARR.",
      links: {
        linkedin: "https://linkedin.com",
        twitter: "https://x.com",
        website: "https://example.com",
      },
      experience: [
        {
          company: "ScaleUp Inc.",
          role: "Growth Marketing Manager",
          period: "2023 - Present",
          description:
            "Own the full acquisition funnel. Grew organic traffic 3x in 12 months through content and technical SEO. Manage a six-figure ad budget across Google and Meta.",
        },
        {
          company: "BrandWorks Agency",
          role: "Content Strategist",
          period: "2021 - 2023",
          description:
            "Developed content strategies for B2B SaaS clients. Produced case studies, whitepapers, and email sequences that drove qualified pipeline.",
        },
      ],
      projects: [
        {
          name: "Zero-to-Launch Playbook",
          description:
            "A go-to-market framework used by 3 startups to reach $1M ARR within 18 months.",
          tags: ["GTM Strategy", "Content", "SEO"],
        },
        {
          name: "Newsletter Growth Engine",
          description:
            "Built a subscriber acquisition system that grew a B2B newsletter from 0 to 15K subscribers.",
          tags: ["Email Marketing", "Automation", "Analytics"],
        },
      ],
      skills: [
        "SEO",
        "Content Strategy",
        "Google Ads",
        "Analytics",
        "Email Marketing",
        "CRM",
        "Copywriting",
      ],
    },
  },
  {
    id: "student",
    label: "Student & New Grad",
    description:
      "Fresh and focused. Perfect for showcasing coursework, internships, and side projects.",
    data: {
      name: "Sam Rivera",
      title: "Computer Science Student",
      bio: "Final-year CS student passionate about building things that matter. Looking for full-time opportunities in software engineering. I love hackathons, open source, and learning in public.",
      links: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
      },
      experience: [
        {
          company: "TechCorp",
          role: "Software Engineering Intern",
          period: "Summer 2025",
          description:
            "Built internal tooling with React and Python. Automated a reporting workflow that saved the team 5 hours per week.",
        },
        {
          company: "University CS Department",
          role: "Teaching Assistant",
          period: "2024 - 2025",
          description:
            "TA for Data Structures & Algorithms. Held office hours, graded assignments, and mentored 40+ students.",
        },
      ],
      projects: [
        {
          name: "CampusConnect",
          description:
            "A social platform for university clubs and events. Won Best Hack at HackState 2024.",
          tags: ["React", "Firebase", "Hackathon"],
        },
        {
          name: "StudyBuddy CLI",
          description:
            "A terminal-based flashcard app with spaced repetition. 200+ GitHub stars.",
          tags: ["Python", "CLI", "Open Source"],
        },
      ],
      skills: [
        "Python",
        "JavaScript",
        "React",
        "Java",
        "Git",
        "SQL",
        "Data Structures",
        "Algorithms",
      ],
    },
  },
];
