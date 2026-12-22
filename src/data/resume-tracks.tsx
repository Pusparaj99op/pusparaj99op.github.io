import { HomeIcon } from "lucide-react";
import { Icons } from "@/components/tree/icons";
import { ReactLight } from "@/components/tree/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/tree/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/tree/ui/svgs/typescript";
import { Nodejs } from "@/components/tree/ui/svgs/nodejs";
import { Python } from "@/components/tree/ui/svgs/python";
import { Postgresql } from "@/components/tree/ui/svgs/postgresql";
import { Docker } from "@/components/tree/ui/svgs/docker";
import { Csharp } from "@/components/tree/ui/svgs/csharp";
import { projects } from "@/data/projects";
import { SOCIAL_LINKS } from "@/data/social";
import {
  BASE_CONTACT,
  BASE_EDUCATION,
  BASE_MILESTONES,
  mapProjectToResumeItem,
  type ResumeProfileData,
  type ResumeProjectItem,
} from "@/data/tree-resume";

export type ResumeTrackSlug =
  | "full-stack"
  | "ai-ml"
  | "quant"
  | "zorvain-street"
  | "blackobsidian";

export const RESUME_TRACK_SLUGS: ResumeTrackSlug[] = [
  "full-stack",
  "ai-ml",
  "quant",
  "zorvain-street",
  "blackobsidian",
];

export const RESUME_TRACK_NAV = [
  { label: "Overview", href: "/tree/", slug: "overview" },
  { label: "Full Stack", href: "/tree/full-stack/", slug: "full-stack" },
  { label: "AI / ML", href: "/tree/ai-ml/", slug: "ai-ml" },
  { label: "Quant", href: "/tree/quant/", slug: "quant" },
  { label: "Zorvain Street", href: "/tree/zorvain-street/", slug: "zorvain-street" },
  { label: "BlackObsidian", href: "/tree/blackobsidian/", slug: "blackobsidian" },
] as const;

function pickProjects(slugs: string[]): ResumeProjectItem[] {
  return slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map(mapProjectToResumeItem);
}

const SHARED_BASE = {
  name: "Pranay Krupakar Gajbhiye",
  initials: "PG",
  url: "https://pranaygajbhiye.me",
  location: "Nagpur, India",
  locationLink: "https://www.google.com/maps/place/Nagpur",
  avatarUrl: "/tree/pranay.webp",
  navbar: [{ href: "/", icon: HomeIcon, label: "Main site" }],
  contact: BASE_CONTACT,
  education: BASE_EDUCATION,
};

export const RESUME_TRACKS: Record<ResumeTrackSlug, ResumeProfileData> = {
  "full-stack": {
    ...SHARED_BASE,
    trackBadge: "Full Stack Developer Resume",
    headline: "Pranay Gajbhiye — Full Stack Developer",
    description:
      "Full Stack & Product Systems Engineer shipping Next.js web platforms, Firebase/PostgreSQL backends, FastAPI services, and Flutter mobile apps.",
    summary:
      "I architect and ship end-to-end digital products across web, mobile, and real-time backends — from **LetsConnect** (Next.js + Firebase/Firestore PWA & Android platform with locked-until-reply accountability flows) and **Project Bougainville** (FastAPI + Vite reception dashboard for live multi-camera venue operations) to **CardMax** and **Dhangoda Pay** in Flutter. I prioritize fast load budgets (<= 2.5s LCP on 4G), strict TypeScript contracts, automated test suites, and clean user ergonomics.",
    skills: [
      { name: "Next.js", icon: NextjsIconDark },
      { name: "React", icon: ReactLight },
      { name: "TypeScript", icon: Typescript },
      { name: "Node.js", icon: Nodejs },
      { name: "Python / FastAPI", icon: Python },
      { name: "PostgreSQL", icon: Postgresql },
      { name: "Docker", icon: Docker },
      { name: "Firebase & Firestore" },
      { name: "Flutter / Dart" },
      { name: "Tailwind CSS" },
      { name: "Vitest & Testing" },
      { name: "GSAP & Framer Motion" },
      { name: "REST & WebSockets" },
      { name: "Vercel & CI/CD" },
    ],
    work: [
      {
        company: "Zorvain Street",
        href: SOCIAL_LINKS.zorvainStreet,
        badges: [],
        location: "Nagpur, India",
        title: "Founder & Full Stack Systems Engineer",
        logoUrl: "/tree/logos/zorvainstreet.png",
        start: "2024",
        end: "Present",
        description:
          "Architected the Zorvain Street web platform (Next.js, TypeScript, Tailwind CSS, Framer Motion) alongside internal web control planes for live strategy monitoring, parameter sweeps, and kill-switch execution.",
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
          "Managed cross-border engineering and product delivery for Devnovate's UAE innovation programs and technical hackathons.",
      },
      {
        company: "BlackObsidian (AMC)",
        href: "",
        badges: [],
        location: "Nagpur, India",
        title: "Founder & Platform Architect",
        logoUrl: "/tree/logos/blackobsidian.svg",
        start: "2024",
        end: "Present",
        description:
          "Designed portfolio analytics dashboards, unified PostgreSQL position ledgers, and automated reporting pipelines.",
      },
    ],
    projectsBadge: "Full Stack & Product Systems",
    projectsHeading: "Shipped Web & Mobile Engineering",
    projectsSubtitle:
      "Production web platforms, mobile apps, and real-time control planes spanning public and private repositories.",
    projects: [
      ...pickProjects([
        "letsconnect-now",
        "project-bougainville",
        "dhangoda-pay",
        "cardmax",
        "tradeform",
        "open-terminal",
      ]),
      {
        title: "Veldar — Autonomous Service & x402 Settlement",
        href: "https://veldar-gray.vercel.app",
        dates: "2026",
        active: true,
        isPrivate: false,
        description:
          "Multi-step agentic service workflow platform handling discovery, quotes, x402 payments, conditional fulfillment, verification, and final settlement with visible budgets and approvals.",
        technologies: ["Next.js", "TypeScript", "x402", "Vercel"],
        links: [
          {
            type: "Source",
            href: `${SOCIAL_LINKS.github}/CodeRush2.0_CoDevians_INF-03`,
            icon: <Icons.github className="size-3" />,
          },
          {
            type: "Website",
            href: "https://veldar-gray.vercel.app",
            icon: <Icons.globe className="size-3" />,
          },
        ],
        image: "/images/projects/execution-pipeline.jpg",
        video: "",
      },
    ],
    hackathons: BASE_MILESTONES,
  },

  "ai-ml": {
    ...SHARED_BASE,
    trackBadge: "AI / ML Engineer Resume",
    headline: "Pranay Gajbhiye — AI / ML Engineer",
    description:
      "Applied AI, Computer Vision & Agentic Systems Engineer building offline CUDA vision pipelines, voice-biomarker models, and MCP agent workflows.",
    summary:
      "I engineer practical machine learning and computer vision systems designed to run reliably under real hardware constraints. Recent builds include **Project Bougainville** (offline multi-camera CUDA PyTorch + YOLO FP16 + InsightFace & OSNet face/clothing re-identification for banquet halls), **CardiAct.AI** (passive cardiac risk prediction from voice biomarkers and activity patterns), **HookPlus** (short-form video retention intelligence), and **BlackArch-AI** (scope-gated MCP server and agent workflows).",
    skills: [
      { name: "Python", icon: Python },
      { name: "PyTorch (CUDA / FP16)" },
      { name: "YOLO & TensorRT" },
      { name: "InsightFace & OSNet Re-ID" },
      { name: "Computer Vision (RTSP)" },
      { name: "Voice Biomarkers / Audio ML" },
      { name: "LLM Agents & MCP Servers" },
      { name: "Ollama / Local LLMs" },
      { name: "FastAPI & Uvicorn" },
      { name: "NumPy & SciPy" },
      { name: "n8n AI Automation" },
      { name: "TypeScript", icon: Typescript },
      { name: "Docker", icon: Docker },
    ],
    work: [
      {
        company: "Zorvain Street",
        href: SOCIAL_LINKS.zorvainStreet,
        badges: [],
        location: "Nagpur, India",
        title: "Founder & Applied ML / Quant Researcher",
        logoUrl: "/tree/logos/zorvainstreet.png",
        start: "2024",
        end: "Present",
        description:
          "Built neural-network signal prototypes (NeuroGold, NeuroBTC) and local LLM-assisted trading interfaces (Ollama Qwen + MetaTrader 5 bridge) alongside statistical validation frameworks.",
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
          "Coordinated international AI & developer innovation sprints across UAE and India teams.",
      },
    ],
    projectsBadge: "Applied AI & Computer Vision",
    projectsHeading: "Vision, Biomarker & Agent Systems",
    projectsSubtitle:
      "End-to-end computer vision pipelines, applied predictive models, and autonomous agent architectures.",
    projects: [
      ...pickProjects(["project-bougainville", "cardiact-ai", "hookplus-tech", "tradeform"]),
      {
        title: "BlackArch-AI — Scope-Gated Security MCP",
        href: `${SOCIAL_LINKS.github}/blackarch-AI`,
        dates: "2026",
        active: true,
        isPrivate: false,
        description:
          "Scope-gated Model Context Protocol (MCP) server and agent skill suite for structured red/blue-team security workflows on BlackArch Linux.",
        technologies: ["Python", "MCP", "Claude Skills", "Linux"],
        links: [
          {
            type: "Source",
            href: `${SOCIAL_LINKS.github}/blackarch-AI`,
            icon: <Icons.github className="size-3" />,
          },
        ],
        image: "/images/projects/hedging-risk-matrix.jpg",
        video: "",
      },
      {
        title: "NeuroGold & NeuroBTC Neural Scalpers",
        href: `${SOCIAL_LINKS.github}?tab=repositories`,
        dates: "2025",
        active: true,
        isPrivate: true,
        description:
          "Experimental neural-network scalping models trained for XAUUSD and BTCUSD raw-ECN microstructure data with strict drawdown evaluation.",
        technologies: ["Python", "C#", "Neural Networks", "Raw ECN"],
        links: [],
        image: "/images/projects/volatility-surface.jpg",
        video: "",
      },
    ],
    hackathons: BASE_MILESTONES,
  },

  quant: {
    ...SHARED_BASE,
    trackBadge: "Quantitative Developer & Trader Resume",
    headline: "Pranay Gajbhiye — Quantitative Developer & Trader",
    description:
      "Quantitative Developer & Derivatives Trader (NISM Series 8) building options pricing engines, C# Quantower order-flow tools, and low-latency execution systems.",
    summary:
      "I design systematic trading infrastructure, options volatility engines, and order-flow analytics across Indian index derivatives (Nifty 50), CME futures (MGC/GC/MES via Quantower & Rithmic), XAUUSD (MetaTrader 5), and crypto options (Binance). Founder of **Zorvain Street** and **BlackObsidian (AMC)**, NISM Series 8 certified, AIR 7616 in JEE Advanced 2024, and FIDE-rated chess player.",
    skills: [
      { name: "Python", icon: Python },
      { name: "C# / .NET 8–10", icon: Csharp },
      { name: "MQL5 / MetaTrader 5" },
      { name: "Quantower API & Rithmic" },
      { name: "Options Greeks & BSM" },
      { name: "Implied Volatility Surfaces" },
      { name: "Order Flow / Footprint / CVD" },
      { name: "Dhan API (Nifty 50)" },
      { name: "Binance Options & CCXT" },
      { name: "NumPy / SciPy / Pandas" },
      { name: "AsyncIO & Redis" },
      { name: "PostgreSQL", icon: Postgresql },
      { name: "Pre-Trade Risk Controls" },
    ],
    work: [
      {
        company: "Zorvain Street",
        href: SOCIAL_LINKS.zorvainStreet,
        badges: [],
        location: "Nagpur, India",
        title: "Founder & Quantitative Trader",
        logoUrl: "/tree/logos/zorvainstreet.png",
        start: "2024",
        end: "Present",
        description:
          "Built proprietary execution systems for Nifty 50 options, CME Micro Gold/S&P futures (Quantower C#/.NET), XAUUSD MT5 EAs, and crypto derivatives with deterministic pre-trade exposure caps and automated kill switches.",
      },
      {
        company: "BlackObsidian (AMC)",
        href: "",
        badges: [],
        location: "Nagpur, India",
        title: "Founder & Portfolio Strategist",
        logoUrl: "/tree/logos/blackobsidian.svg",
        start: "2024",
        end: "Present",
        description:
          "Designed systematic multi-asset portfolio models, delta-neutral hedging loops, and Greek-level P&L attribution pipelines.",
      },
    ],
    projectsBadge: "Quantitative Finance & Execution",
    projectsHeading: "Derivatives, Order-Flow & Risk Systems",
    projectsSubtitle:
      "Live options engines, C# Quantower order-flow indicators, and empirical volatility research across public and private repos.",
    projects: [
      ...pickProjects([
        "nifty-option-trading-system",
        "binance-ethereum-option-algo",
        "black-scholes-on-bitcoin",
        "crypto",
      ]),
      {
        title: "Footprint Pro & CVD for Quantower",
        href: `${SOCIAL_LINKS.github}?tab=repositories`,
        dates: "2026",
        active: true,
        isPrivate: true,
        description:
          "Custom C# / .NET 10 order-flow footprint and Cumulative Volume Delta (CVD) sub-panel indicator suite for CME futures on Rithmic tick data with aggressor bid/ask, delta, and whale detection.",
        technologies: ["C#", ".NET 10", "Quantower API", "Rithmic Tick Data"],
        links: [],
        image: "/images/projects/execution-pipeline.jpg",
        video: "",
      },
      {
        title: "100-Ticks Trade Indicator (ICT)",
        href: `${SOCIAL_LINKS.github}/100-Ticks-Trade-Indicator-ICT`,
        dates: "2026",
        active: true,
        isPrivate: false,
        description:
          "High-resolution .NET 8 C# indicator implementing ICT market-structure methodology on 100-tick futures bars.",
        technologies: ["C#", ".NET 8", "Tick Data", "ICT"],
        links: [
          {
            type: "Source",
            href: `${SOCIAL_LINKS.github}/100-Ticks-Trade-Indicator-ICT`,
            icon: <Icons.github className="size-3" />,
          },
        ],
        image: "/images/projects/volatility-surface.jpg",
        video: "",
      },
    ],
    hackathons: BASE_MILESTONES,
  },

  "zorvain-street": {
    ...SHARED_BASE,
    trackBadge: "Zorvain Street — Founder & Executive Track",
    headline: "Zorvain Street — Proprietary Algorithmic Trading",
    description:
      "Founder & Quantitative Systems Lead at Zorvain Street — identifying structural market inefficiencies through quantitative research and low-latency execution.",
    summary:
      "**Zorvain Street** ([zorvainsteet-com.vercel.app](https://zorvainsteet-com.vercel.app/)) is a proprietary algorithmic trading firm built on a single engineering discipline: every hypothesis is validated out-of-sample, every order passes deterministic pre-trade risk gates, and simulation shares the exact execution contract used in live markets. Our internal stack spans **Nifty 50 equity derivatives (Dhan API)**, **CME futures order-flow & tick execution (Quantower C# / Rithmic)**, **XAUUSD systematic EAs (MT5)**, and **crypto options hedging (Binance)**.",
    metrics: [
      { label: "Markets Covered", value: "Nifty 50 · CME Futures · XAUUSD · Crypto" },
      { label: "Execution Stack", value: "Python · C# .NET 10 · MQL5 · Rithmic" },
      { label: "Risk Architecture", value: "Pre-Trade Caps & Isolated Kill Switch" },
      { label: "Regulatory & Quant", value: "NISM Series 8 · AIR 7616 · FIDE Rated" },
    ],
    skills: [
      { name: "Proprietary Algo Trading" },
      { name: "C# / .NET Quantower", icon: Csharp },
      { name: "Python Execution", icon: Python },
      { name: "Rithmic & CME Order Flow" },
      { name: "Nifty 50 Derivatives" },
      { name: "XAUUSD / MT5 Systems" },
      { name: "Options Volatility Modeling" },
      { name: "Delta-Neutral Hedging" },
      { name: "Walk-Forward Validation" },
      { name: "Pre-Trade Risk Engineering" },
      { name: "Next.js & TypeScript", icon: NextjsIconDark },
    ],
    workHeading: "Venture Leadership & Operating Track",
    work: [
      {
        company: "Zorvain Street",
        href: SOCIAL_LINKS.zorvainStreet,
        badges: ["Proprietary Trading"],
        location: "Nagpur, India & Dubai",
        title: "Founder & Chief Quantitative Architect",
        logoUrl: "/tree/logos/zorvainstreet.png",
        start: "2024",
        end: "Present",
        description:
          "Lead strategy research, tick-level indicator development (Quantower Footprint Pro, CVD, 100-tick ICT, volume-profile & EMA-RSI MGC/MES algos), and autonomous options execution infrastructure with strict drawdown and kill-switch controls.",
      },
      {
        company: "BlackObsidian (AMC)",
        href: "",
        badges: ["Sister Venture"],
        location: "Nagpur, India",
        title: "Founder",
        logoUrl: "/tree/logos/blackobsidian.svg",
        start: "2024",
        end: "Present",
        description:
          "Translates Zorvain Street's systematic risk engineering into longer-horizon portfolio management and multi-asset hedging frameworks.",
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
          "Built regional partnerships and engineering leadership networks across the UAE.",
      },
    ],
    projectsBadge: "Zorvain Street Infrastructure",
    projectsHeading: "Proprietary Systems & Research",
    projectsSubtitle:
      "Core execution engines, order-flow tools, and derivatives models powering Zorvain Street (proprietary repos marked private).",
    projects: [
      ...pickProjects([
        "nifty-option-trading-system",
        "binance-ethereum-option-algo",
        "tradeform",
        "crypto",
      ]),
      {
        title: "Footprint Pro & CVD (Quantower / Rithmic)",
        href: SOCIAL_LINKS.zorvainStreet,
        dates: "2026",
        active: true,
        isPrivate: true,
        description:
          "Proprietary C# / .NET 10 order-flow footprint, aggressor delta, whale detection, and CVD engine built for CME futures desks on Rithmic tick feeds.",
        technologies: ["C#", ".NET 10", "Quantower", "Rithmic"],
        links: [
          {
            type: "Website",
            href: SOCIAL_LINKS.zorvainStreet,
            icon: <Icons.globe className="size-3" />,
          },
        ],
        image: "/images/projects/execution-pipeline.jpg",
        video: "",
      },
      {
        title: "Zorvain Street Web Platform",
        href: SOCIAL_LINKS.zorvainStreet,
        dates: "2026",
        active: true,
        isPrivate: true,
        description:
          "Public institutional web presence for Zorvain Street built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        links: [
          {
            type: "Website",
            href: SOCIAL_LINKS.zorvainStreet,
            icon: <Icons.globe className="size-3" />,
          },
        ],
        image: "/images/ventures/global-horizon.jpg",
        video: "",
      },
    ],
    milestonesBadge: "Credentials & Track Record",
    milestonesHeading: "Founder Credentials",
    milestonesSubtitle:
      "Quantitative certifications, competitive problem-solving ranks, and systems engineering footprint.",
    hackathons: BASE_MILESTONES,
    contactHeading: "Partner with Zorvain Street",
    contactCopy:
      "For prop-trading partnerships, institutional research collaboration, or execution infrastructure inquiries,",
  },

  blackobsidian: {
    ...SHARED_BASE,
    trackBadge: "BlackObsidian (AMC) — Founder & Executive Track",
    headline: "BlackObsidian (AMC) — Systematic Asset Management",
    description:
      "Founder of BlackObsidian (AMC) — systematic portfolio strategies, quantitative risk governance, and multi-venue hedging architecture.",
    summary:
      "**BlackObsidian (AMC)** is an asset management venture built around disciplined, rules-based portfolio construction and independent risk supervision. Combining **NISM Series 8** equity derivatives grounding with production-grade multi-venue execution, real-time Greek attribution, and cross-exchange exposure guardrails, BlackObsidian prioritizes capital preservation, transparent attribution, and repeatable systematic edge over discretionary speculation.",
    metrics: [
      { label: "Mandate", value: "Systematic Multi-Asset & Derivatives" },
      { label: "Risk Governance", value: "Isolated Supervisor & Hard Exposure Caps" },
      { label: "Certification", value: "NISM Series 8 (Equity Derivatives)" },
      { label: "Operating Corridor", value: "Nagpur, India · Dubai, UAE" },
    ],
    skills: [
      { name: "Systematic Portfolio Strategy" },
      { name: "Risk Governance & Attribution" },
      { name: "Equity & Crypto Derivatives" },
      { name: "Delta-Neutral Hedging" },
      { name: "Volatility Surface Analysis" },
      { name: "Multi-Venue Liquidity Routing" },
      { name: "Python Quant Stack", icon: Python },
      { name: "PostgreSQL Ledgers", icon: Postgresql },
      { name: "FinTech Product Architecture" },
      { name: "NISM Series 8 Derivatives" },
    ],
    workHeading: "AMC Leadership & Venture Experience",
    work: [
      {
        company: "BlackObsidian (AMC)",
        href: "",
        badges: ["Asset Management"],
        location: "Nagpur, India & Dubai",
        title: "Founder & Chief Investment Technologist",
        logoUrl: "/tree/logos/blackobsidian.svg",
        start: "2024",
        end: "Present",
        description:
          "Architected the systematic portfolio thesis, independent risk-supervisor architecture, Greek-level P&L attribution models, and multi-venue position ledger infrastructure.",
      },
      {
        company: "Zorvain Street",
        href: SOCIAL_LINKS.zorvainStreet,
        badges: ["Research Engine"],
        location: "Nagpur, India",
        title: "Founder",
        logoUrl: "/tree/logos/zorvainstreet.png",
        start: "2024",
        end: "Present",
        description:
          "Operates the proprietary quantitative research and low-latency execution lab feeding systematic signal research and hedging infrastructure.",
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
          "Led international coordination and partner relationships across the UAE corridor.",
      },
    ],
    projectsBadge: "BlackObsidian Portfolio & Risk Stack",
    projectsHeading: "Risk, Hedging & FinTech Systems",
    projectsSubtitle:
      "Underlying hedging engines, empirical pricing models, and financial infrastructure supporting BlackObsidian's systematic approach.",
    projects: pickProjects([
      "binance-ethereum-option-algo",
      "black-scholes-on-bitcoin",
      "crypto",
      "nifty-option-trading-system",
      "cardmax",
      "dhangoda-pay",
    ]),
    milestonesBadge: "Credentials & Governance",
    milestonesHeading: "Founder Credentials",
    milestonesSubtitle:
      "Formal derivatives certification, quantitative aptitude, and systems engineering record.",
    hackathons: BASE_MILESTONES,
    contactHeading: "Connect with BlackObsidian",
    contactCopy:
      "For LP discussions, institutional partnerships, or systematic mandate inquiries,",
  },
};

export function getResumeTrack(slug: string): ResumeProfileData | undefined {
  return RESUME_TRACKS[slug as ResumeTrackSlug];
}
