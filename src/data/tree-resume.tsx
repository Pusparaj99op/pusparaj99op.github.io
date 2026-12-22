import type { ReactNode } from "react";
import { Icons } from "@/components/tree/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/tree/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/tree/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/tree/ui/svgs/typescript";
import { Nodejs } from "@/components/tree/ui/svgs/nodejs";
import { Python } from "@/components/tree/ui/svgs/python";
import { Postgresql } from "@/components/tree/ui/svgs/postgresql";
import { Docker } from "@/components/tree/ui/svgs/docker";
import { Csharp } from "@/components/tree/ui/svgs/csharp";
import { projects, getProjectCover, type Project } from "@/data/projects";
import { SOCIAL_LINKS } from "@/data/social";

export type SkillIcon = typeof ReactLight;

export interface ResumeSkill {
  name: string;
  icon?: SkillIcon;
}

export interface ResumeWorkItem {
  company: string;
  href: string;
  badges: string[];
  location: string;
  title: string;
  logoUrl: string;
  start: string;
  end: string;
  description: string;
}

export interface ResumeEducationItem {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  start: string;
  end: string;
}

export interface ResumeProjectLink {
  type: string;
  href: string;
  icon: ReactNode;
}

export interface ResumeProjectItem {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  isPrivate?: boolean;
  description: string;
  technologies: string[];
  links: ResumeProjectLink[];
  image: string;
  video: string;
}

export interface ResumeMilestoneItem {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: { title: string; icon: ReactNode; href: string }[];
}

export interface ResumeMetric {
  label: string;
  value: string;
}

export interface ResumeProfileData {
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  trackBadge?: string;
  headline?: string;
  description: string;
  summary: string;
  avatarUrl: string;
  metrics?: ResumeMetric[];
  skills: ResumeSkill[];
  workHeading?: string;
  work: ResumeWorkItem[];
  education: ResumeEducationItem[];
  projectsBadge?: string;
  projectsHeading?: string;
  projectsSubtitle?: string;
  projects: ResumeProjectItem[];
  milestonesBadge?: string;
  milestonesHeading?: string;
  milestonesSubtitle?: string;
  hackathons: ResumeMilestoneItem[];
  contactHeading?: string;
  contactCopy?: string;
  navbar: { href: string; icon: typeof HomeIcon; label: string }[];
  contact: {
    email: string;
    tel: string;
    social: {
      GitHub: { name: string; url: string; icon: typeof Icons.github; navbar: boolean };
      LinkedIn: { name: string; url: string; icon: typeof Icons.linkedin; navbar: boolean };
      X: { name: string; url: string; icon: typeof Icons.x; navbar: boolean };
      email: { name: string; url: string; icon: typeof Icons.email; navbar: boolean };
    };
  };
}

export function mapProjectToResumeItem(project: Project): ResumeProjectItem {
  const links: ResumeProjectLink[] = [];
  if (project.visibility === "public" && project.github) {
    links.push({
      type: "Source",
      href: project.github,
      icon: <Icons.github className="size-3" />,
    });
  }
  if (project.live) {
    links.push({
      type: "Website",
      href: project.live,
      icon: <Icons.globe className="size-3" />,
    });
  }

  return {
    title: project.title,
    href: `/projects/${project.slug}/`,
    dates: project.year,
    active: true,
    isPrivate: project.visibility === "private",
    description: project.description,
    technologies: project.stack,
    links,
    image: getProjectCover(project),
    video: "",
  };
}

const SKILLS: ResumeSkill[] = [
  { name: "React", icon: ReactLight },
  { name: "Next.js", icon: NextjsIconDark },
  { name: "TypeScript", icon: Typescript },
  { name: "Node.js", icon: Nodejs },
  { name: "Python", icon: Python },
  { name: "C# / .NET", icon: Csharp },
  { name: "PostgreSQL", icon: Postgresql },
  { name: "Docker", icon: Docker },
  { name: "PyTorch / CV" },
  { name: "Flutter / Dart" },
  { name: "Firebase" },
  { name: "Redis" },
  { name: "FastAPI" },
  { name: "Quantower API" },
  { name: "MetaTrader 5" },
  { name: "Dhan API" },
  { name: "Binance API" },
  { name: "GSAP & Three.js" },
];

export const BASE_CONTACT: ResumeProfileData["contact"] = {
  email: SOCIAL_LINKS.emailAddress,
  tel: "",
  social: {
    GitHub: {
      name: "GitHub",
      url: SOCIAL_LINKS.github,
      icon: Icons.github,
      navbar: true,
    },
    LinkedIn: {
      name: "LinkedIn",
      url: SOCIAL_LINKS.linkedin,
      icon: Icons.linkedin,
      navbar: true,
    },
    X: {
      name: "X",
      url: SOCIAL_LINKS.x,
      icon: Icons.x,
      navbar: true,
    },
    email: {
      name: "Send Email",
      url: SOCIAL_LINKS.email,
      icon: Icons.email,
      navbar: true,
    },
  },
};

export const BASE_EDUCATION: ResumeEducationItem[] = [
  {
    school: "B.Tech Computer Science Engineering",
    href: "#education",
    degree: "Algorithms, systems design, computer vision, and quantitative computing",
    logoUrl: "",
    start: "2024",
    end: "Present",
  },
];

export const BASE_MILESTONES: ResumeMilestoneItem[] = [
  {
    title: "AIR 7616 — JEE Advanced 2024",
    dates: "2024",
    location: "India",
    description:
      "Ranked All India Rank 7616 in JEE Advanced 2024, one of India's most competitive engineering entrance exams.",
    image: "/tree/milestones/jee.svg",
    links: [],
  },
  {
    title: "NISM Series 8 Certified",
    dates: "2024",
    location: "National Institute of Securities Markets",
    description:
      "Certified in equity derivatives, validating deep knowledge of Indian derivatives markets and risk management.",
    image: "/tree/milestones/nism.svg",
    links: [],
  },
  {
    title: "FIDE Rated Chess Player",
    dates: "",
    location: "State Level",
    description: "Holds an official FIDE chess rating.",
    image: "/tree/milestones/fide.svg",
    links: [],
  },
  {
    title: "100+ Repositories (Public & Private)",
    dates: "",
    location: "GitHub",
    description:
      "Production trading systems, computer vision pipelines, FinTech mobile apps, and web products across public and private repositories.",
    image: "/tree/milestones/github.svg",
    links: [
      {
        title: "GitHub",
        icon: <Icons.github className="h-4 w-4" />,
        href: `${SOCIAL_LINKS.github}?tab=repositories`,
      },
    ],
  },
];

export const DATA: ResumeProfileData = {
  name: "Pranay Krupakar Gajbhiye",
  initials: "PG",
  url: "https://pranaygajbhiye.me",
  location: "Nagpur, India",
  locationLink: "https://www.google.com/maps/place/Nagpur",
  trackBadge: "Master Overview",
  description:
    "Full Stack Developer, AI/ML Systems Builder & Quantitative Trader. Founder of Zorvain Street and BlackObsidian (AMC).",
  summary:
    "I build algorithmic trading systems, applied AI/CV pipelines, and scalable full-stack products. I founded [Zorvain Street](https://zorvainsteet-com.vercel.app/), a quantitative proprietary trading firm building autonomous systems for Nifty 50, CME futures, XAUUSD, and crypto derivatives, and BlackObsidian, an asset management company focused on systematic portfolio strategies. I'm pursuing a [B.Tech in Computer Science](#education), I'm NISM Series 8 certified, and I secured AIR 7616 in JEE Advanced 2024.",
  avatarUrl: "/tree/pranay.webp",
  skills: SKILLS,
  navbar: [{ href: "/", icon: HomeIcon, label: "Main site" }],
  contact: BASE_CONTACT,
  work: [
    {
      company: "Zorvain Street",
      href: SOCIAL_LINKS.zorvainStreet,
      badges: [],
      location: "Nagpur, India",
      title: "Founder & Quantitative Systems Lead",
      logoUrl: "/tree/logos/zorvainstreet.png",
      start: "2024",
      end: "Present",
      description:
        "Founded a proprietary algorithmic trading firm engineering autonomous derivatives systems, C# Quantower order-flow indicators, and pre-trade risk infrastructure across Nifty 50, CME futures, XAUUSD, and crypto markets.",
    },
    {
      company: "BlackObsidian (AMC)",
      href: "",
      badges: [],
      location: "Nagpur, India",
      title: "Founder",
      logoUrl: "/tree/logos/blackobsidian.svg",
      start: "2024",
      end: "Present",
      description:
        "Established an asset management company focused on systematic portfolio strategies, delta-neutral hedging, and quantitative risk governance.",
    },
    {
      company: "Devnovate",
      href: "",
      badges: [],
      location: "UAE (Remote)",
      title: "International UAE Team Manager",
      logoUrl: "/tree/logos/devnovate.png",
      start: "2024",
      end: "Present",
      description:
        "Led the UAE international team for Devnovate, coordinating cross-border hackathon and innovation initiatives.",
    },
  ],
  education: BASE_EDUCATION,
  projects: projects.map(mapProjectToResumeItem),
  hackathons: BASE_MILESTONES,
};
