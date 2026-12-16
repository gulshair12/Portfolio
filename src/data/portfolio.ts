export const profile = {
  name: "Muhammad Gulshair",
  shortName: "Gulshair",
  role: "Full Stack Engineer",
  location: "Lahore, Pakistan",
  intro:
    "Full Stack Engineer building modern web applications across the frontend and backend. I focus on creating thoughtful, scalable products that are simple to use, reliable, and built to grow.",
  email: "mgulshair088@gmail.com",
  whatsapp: {
    number: "+92 320 0775896",
    href: "https://wa.me/923200775896",
  },
  github: "https://github.com/gulshair12",
  linkedin: "https://www.linkedin.com/in/gulshair12/",
  resume: {
    href: "/Muhammad_Gulshair_Resume.pdf",
    downloadName: "Muhammad_Gulshair_Resume.pdf",
  },
} as const;

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "JavaScript", "Redux Toolkit", "TanStack Query"],
  },
  {
    title: "UI & Styling",
    skills: [
      "Tailwind CSS",
      "Material UI",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "Accessibility (WCAG)",
    ],
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "TypeScript", "REST APIs", "Authentication"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "Mongoose", "PostgreSQL", "SQL", "Supabase", "Data Modeling"],
  },
  {
    title: "Testing & Quality",
    skills: ["Jest", "Vitest", "React Testing Library", "Playwright", "ESLint", "Prettier"],
  },
  {
    title: "Architecture & Performance",
    skills: [
      "SSR / CSR / SSG",
      "Code Splitting",
      "Lazy Loading",
      "Webpack",
      "Performance Optimization",
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: ["CI/CD", "GitHub Actions", "Docker", "AWS", "Vercel", "Netlify"],
  },
  {
    title: "Version Control & Collaboration",
    skills: ["Git", "GitHub", "GitLab", "Jira", "Trello", "ClickUp"],
  },
  {
    title: "Tools & AI",
    skills: ["VS Code", "Cursor", "Claude Code", "Postman", "Figma"],
  },
];

export type ExperienceItem = {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Full Stack Engineer",
    company: "Rigel AI",
    location: "Lahore, Pakistan",
    period: "2025 – Present",
    highlights: [
      "Building and maintaining production SaaS applications across the frontend and backend using React, Next.js, Node.js, Express.js, and TypeScript.",
      "Working across REST APIs, authentication, application logic, and both SQL and NoSQL databases to deliver complete features from frontend to backend.",
      "Taking ownership of features from development to production while working closely with product and engineering teams to solve problems and improve applications.",
    ],
  },
  {
    id: 2,
    role: "Front-end Developer",
    company: "Createex Inc.",
    location: "Lahore, Pakistan",
    period: "2022 – 2025",
    highlights: [
      "Built and maintained React-based web applications and CMS platforms used by thousands of daily users.",
      "Developed reusable UI components, integrated REST APIs, and worked closely with backend engineers to deliver application features.",
      "Collaborated with designers and product teams to improve usability, responsiveness, accessibility, and overall product quality.",
    ],
  },
];

export type Project = {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  link: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Shay — Coaching Platform",
    description:
      "A coaching platform for managing clients, subscriptions, scheduling, and day-to-day coaching workflows.",
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/shay.jpg",
    link: "https://portal.shayyourlovediva.com",
  },
  {
    id: 2,
    title: "Service Estimate — Automation Platform",
    description:
      "A service estimation and booking platform with visual workflows, automation, and content management.",
    techStack: ["Next.js", "TypeScript", "Node.js", "React Flow"],
    image: "/service.png",
    link: "https://www.service-estimate.com",
  },
  {
    id: 3,
    title: "PermitDesk — Permit Management",
    description:
      "A municipal permit platform that simplifies applications, document review, approvals, and administrative workflows.",
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/permit.jpg",
    link: "https://www.permitdesk.com",
  },
  {
    id: 4,
    title: "M. Azam — Commerce Platform",
    description:
      "A modern commerce platform for managing products, customer inquiries, and online business content.",
    techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/azam.webp",
    link: "https://mazamelectronics.com",
  },
  {
    id: 5,
    title: "Sleek — Relocation Platform",
    description:
      "A relocation platform for generating quotes, capturing leads, and managing booking requests.",
    techStack: ["React.js", "JavaScript", "Node.js", "Express.js"],
    image: "/Sleek_Logo.svg",
    link: "https://charming-meringue-a79e97.netlify.app",
  },
];
