export type ProjectFeatureTag = 'Architecture' | 'Automation' | 'Interface' | 'Data';
export type ProjectVisibility = 'public' | 'private';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  tag: ProjectFeatureTag;
}

export interface Project {
  slug: string;
  id: string;
  title: string;
  category: string;
  visibility: ProjectVisibility;
  repoName?: string;
  cover?: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  overview: string[];
  highlights: string[];
  gallery: GalleryImage[];
  role: string;
  year: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    slug: 'nifty-option-trading-system',
    id: '01',
    title: 'Nifty Option Trading System',
    category: 'Algo Trading',
    visibility: 'public',
    repoName: 'Pusparaj99op/NiftyOptionTradingSystem',
    description: 'Autonomous Nifty 50 derivatives engine with live implied-volatility reconstruction and pre-trade risk enforcement.',
    tags: ['Python', 'Dhan API', 'Options'],
    github: 'https://github.com/Pusparaj99op/NiftyOptionTradingSystem',
    overview: [
      'Nifty Option Trading System is an autonomous derivatives engine built to read, price, and act on Nifty 50 options without a human in the loop. It was engineered for the intraday volatility of Indian index options, where spreads shift in single-digit seconds and stale telemetry is worse than no signal.',
      'The system streams live option-chain data through the Dhan API, reconstructs the implied volatility surface on every tick, and routes orders through a deterministic position manager that enforces hard exposure caps before anything reaches the exchange.',
    ],
    highlights: [
      'Real-time option-chain ingestion with sub-second Greeks recalculation',
      'Position manager with hard stop-loss and exposure caps enforced pre-trade',
      'Backtested across three years of Nifty 50 weekly and monthly expiry cycles',
      'Automatic square-off guardrails on expiry-day volatility spikes',
    ],
    gallery: [
      {
        src: '/covers/nifty-option-trading-system.webp',
        alt: 'Nifty Option Trading System live option-chain interface diagram',
        caption: 'Live option-chain terminal & Greeks telemetry',
        tag: 'Interface',
      },
      {
        src: '/images/projects/volatility-surface.jpg',
        alt: 'Translucent optical glass sculpture of an undulating implied-volatility surface with luminous contour lines',
        caption: 'Tick-level implied volatility surface reconstruction',
        tag: 'Data',
      },
      {
        src: '/images/projects/execution-pipeline.jpg',
        alt: 'Frosted glass optical prisms aligned along a luminous blue light beam representing low-latency order routing',
        caption: 'Deterministic signal-to-execution routing pipeline',
        tag: 'Architecture',
      },
      {
        src: '/images/projects/hedging-risk-matrix.jpg',
        alt: 'Dark obsidian and clear optical glass blocks in balanced geometric equilibrium symbolizing risk caps',
        caption: 'Pre-trade risk gate & exposure equilibrium',
        tag: 'Automation',
      },
    ],
    role: 'Solo developer & quant',
    year: '2024',
    stack: ['Python', 'Dhan API', 'Pandas', 'NumPy', 'PostgreSQL'],
  },
  {
    slug: 'binance-ethereum-option-algo',
    id: '02',
    title: 'Binance Ethereum Option Algo',
    category: 'Algo Trading',
    visibility: 'private',
    repoName: 'Pusparaj99op/BinanceEthereumOptionAlgo',
    description: 'Dynamic ETH options hedging engine on Binance with continuous delta-neutral rebalancing and Greek-level P&L attribution.',
    tags: ['Python', 'Binance API', 'Crypto'],
    overview: [
      'A dynamic hedging algorithm for ETH options on Binance, built to hold a delta-neutral book through crypto markets that gap faster and carry heavier tails than traditional equity derivatives.',
      'Instead of hedging on a rigid clock, the engine recomputes portfolio Greeks on every price tick and rebalances the underlying hedge continuously to limit slippage during fast directional moves.',
    ],
    highlights: [
      'Continuous delta-neutral rebalancing triggered by Greek drift thresholds',
      'Custom Greeks engine calibrated for crypto volatility tails',
      'Exchange-native order routing with automated retry and fallback logic',
      'Position-level P&L attribution separated by Delta, Gamma, Vega, and Theta',
    ],
    gallery: [
      {
        src: '/covers/binance-ethereum-option-algo.webp',
        alt: 'Binance Ethereum Option Algo hedging interface overview',
        caption: 'ETH options hedging desk & Greek exposure view',
        tag: 'Interface',
      },
      {
        src: '/images/projects/hedging-risk-matrix.jpg',
        alt: 'Balanced obsidian and clear glass blocks representing delta-neutral hedging equilibrium',
        caption: 'Continuous delta-neutral rebalancing loop',
        tag: 'Automation',
      },
      {
        src: '/images/projects/execution-pipeline.jpg',
        alt: 'Linear optical glass prisms connected by a fine sky-blue beam representing exchange order routing',
        caption: 'Async order routing & retry architecture',
        tag: 'Architecture',
      },
    ],
    role: 'Solo developer & quant',
    year: '2024',
    stack: ['Python', 'Binance API', 'AsyncIO', 'Redis'],
  },
  {
    slug: 'tradeform',
    id: '03',
    title: 'Tradeform',
    category: 'Full Stack',
    visibility: 'public',
    repoName: 'Pusparaj99op/Tradeform',
    description: 'MetaTrader 5 integrated trading platform unifying historical backtesting and sub-100ms live execution on one code path.',
    tags: ['Python', 'MT5', 'AI'],
    github: 'https://github.com/Pusparaj99op/Tradeform',
    overview: [
      'Tradeform bridges MetaTrader 5 with a modern web control plane, giving discretionary and systematic traders one workspace to backtest a strategy and promote it live without rewriting execution logic.',
      'By enforcing a shared strategy contract across simulation and live routing, Tradeform eliminates the implementation drift that typically separates promising backtests from production fills.',
    ],
    highlights: [
      'Shared strategy interface across historical backtesting and live execution',
      'MetaTrader 5 execution bridge with sub-100ms order acknowledgement',
      'Web control plane for live parameter inspection and kill-switch control',
      'Assisted parameter sweep analysis grounded in out-of-sample walk-forward metrics',
    ],
    gallery: [
      {
        src: '/covers/tradeform.webp',
        alt: 'Tradeform strategy control plane and backtest interface',
        caption: 'Unified strategy control plane',
        tag: 'Interface',
      },
      {
        src: '/images/projects/execution-pipeline.jpg',
        alt: 'Optical glass prisms aligned along a luminous beam symbolizing the MetaTrader 5 execution bridge',
        caption: 'Sub-100ms MT5 execution bridge',
        tag: 'Architecture',
      },
      {
        src: '/images/projects/volatility-surface.jpg',
        alt: 'Undulating translucent glass contour surface visualizing parameter sensitivity data',
        caption: 'Walk-forward parameter surface analysis',
        tag: 'Data',
      },
    ],
    role: 'Solo developer',
    year: '2024',
    stack: ['Python', 'MetaTrader 5', 'FastAPI', 'React'],
  },
  {
    slug: 'black-scholes-on-bitcoin',
    id: '04',
    title: 'Black-Scholes on Bitcoin',
    category: 'Quant Finance',
    visibility: 'public',
    repoName: 'Pusparaj99op',
    description: 'Empirical study testing Black-Scholes-Merton pricing against live Bitcoin option chains to surface tail-risk mispricing.',
    tags: ['Python', 'BSM Model', 'Bitcoin'],
    github: 'https://github.com/Pusparaj99op',
    overview: [
      'An applied quantitative research project stress-testing how far the classical Black-Scholes-Merton framework stretches when pricing Bitcoin options, where volatility clustering and fat tails break log-normal assumptions.',
      'The toolkit reconstructs the live implied volatility surface from market quotes and flags strikes where the market systematically over- or under-prices tail risk relative to theoretical fair value.',
    ],
    highlights: [
      'Full implied-volatility surface reconstruction from live BTC option chains',
      'Skew and smile comparison against equity index derivatives',
      'Real-time divergence flags between theoretical BSM and quoted market IV',
      'Reproducible research notebook with clean numerical solvers',
    ],
    gallery: [
      {
        src: '/images/projects/volatility-surface.jpg',
        alt: '3D translucent optical glass implied-volatility surface with luminous blue contour lines',
        caption: 'Reconstructed Bitcoin implied volatility surface',
        tag: 'Data',
      },
      {
        src: '/covers/black-scholes-on-bitcoin.webp',
        alt: 'Black-Scholes on Bitcoin skew and smile analytical graphic',
        caption: 'Volatility skew & tail-risk divergence analysis',
        tag: 'Data',
      },
    ],
    role: 'Independent research',
    year: '2023',
    stack: ['Python', 'NumPy', 'SciPy', 'Matplotlib'],
  },
  {
    slug: 'crypto',
    id: '05',
    title: 'CRYPTO',
    category: 'Algo Trading',
    visibility: 'public',
    repoName: 'Pusparaj99op/CRYPTO',
    description: 'Multi-exchange algorithmic execution engine with smart order splitting, cross-venue rebalancing, and an independent kill switch.',
    tags: ['Python', 'Crypto', 'Risk'],
    github: 'https://github.com/Pusparaj99op/CRYPTO',
    overview: [
      'A multi-exchange trading architecture that treats fragmented liquidity as a single portfolio problem — splitting orders across venues to cut slippage while rebalancing exposure as spreads diverge.',
      'Risk enforcement runs as an isolated supervisor process capable of flattening every position across all connected exchanges within seconds if a correlation break or venue outage occurs.',
    ],
    highlights: [
      'Smart order splitting across venues to minimize market impact',
      'Independent risk supervisor with cross-exchange emergency kill switch',
      'Automated portfolio rebalancing on cross-venue price divergence',
      'Unified PostgreSQL position ledger across five connected exchanges',
    ],
    gallery: [
      {
        src: '/covers/crypto.webp',
        alt: 'CRYPTO multi-exchange execution and ledger interface overview',
        caption: 'Multi-exchange order routing grid',
        tag: 'Interface',
      },
      {
        src: '/images/projects/hedging-risk-matrix.jpg',
        alt: 'Balanced obsidian and optical glass cubes symbolizing isolated cross-exchange risk management',
        caption: 'Isolated risk supervisor & kill-switch state',
        tag: 'Automation',
      },
      {
        src: '/images/projects/execution-pipeline.jpg',
        alt: 'Aligned translucent prisms connected by a blue light filament symbolizing unified order ledger flow',
        caption: 'Unified five-exchange position ledger',
        tag: 'Architecture',
      },
    ],
    role: 'Solo developer',
    year: '2023',
    stack: ['Python', 'CCXT', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'open-terminal',
    id: '06',
    title: 'Open Terminal',
    category: 'Full Stack',
    visibility: 'public',
    repoName: 'Pusparaj99op',
    description: 'Browser-native terminal emulator rendered on HTML5 Canvas with custom shell parsing, command history, and GSAP chrome.',
    tags: ['JavaScript', 'Canvas', 'GSAP'],
    github: 'https://github.com/Pusparaj99op',
    overview: [
      'Open Terminal is a browser-based terminal emulator rendered directly on HTML5 Canvas, tuned to match native shell ergonomics down to cursor cadence, selection, and smooth scrollback.',
      'A lightweight client-side shell parser executes piped commands and history traversal with zero server dependency, paired with GSAP-choreographed window transitions for crisp physical feedback.',
    ],
    highlights: [
      'Canvas-rendered terminal with native-feeling cursor cadence and scrollback',
      'Custom client-side shell parser supporting piping and command history',
      'GSAP-driven window chrome and responsive input feedback',
      'Zero backend dependency — runs cleanly in any modern browser',
    ],
    gallery: [
      {
        src: '/covers/open-terminal.webp',
        alt: 'Open Terminal canvas-rendered browser shell graphic',
        caption: 'Canvas-rendered interactive shell',
        tag: 'Interface',
      },
      {
        src: '/images/ventures/global-horizon.jpg',
        alt: 'Minimalist twilight glass architecture reflected in calm water representing clean systems craftsmanship',
        caption: 'Zero-dependency client-side render loop',
        tag: 'Architecture',
      },
    ],
    role: 'Solo developer',
    year: '2023',
    stack: ['JavaScript', 'Canvas API', 'GSAP'],
  },
  {
    slug: 'letsconnect-now',
    id: '07',
    title: 'LetsConnect',
    category: 'Full Stack',
    visibility: 'private',
    repoName: 'Pusparaj99op/letConnect.Now-Website',
    cover: '/covers/letsconnect-now.svg',
    live: 'https://letsconnectnow-one.vercel.app',
    description: 'Accountability-first founder & builder matching platform where connections unlock via timed pulses, milestone tracking, and verified Wall of Fame handshakes.',
    tags: ['Next.js', 'TypeScript', 'Firebase'],
    overview: [
      'LetsConnect (letsconnect.now) is a free platform engineered for student and early-career Founders and Builders in India to find collaborators and ship garage startups without the friction of formal job boards or stalled cold messages.',
      'Built as a shared Firebase/Firestore backend serving a Next.js Web/PWA client and companion Android app, every connection carries built-in accountability: chat remains locked until the recipient responds, timed pulses nudge both sides, silent requests auto-close, and shipped builds culminate in a verified handshake.',
    ],
    highlights: [
      'Full monorepo architecture with Next.js, TypeScript, Firebase Auth, Firestore rules, and Cloud Functions',
      'Accountability state machine: locked-until-reply chat, timed pulses, auto-closing stale requests, and milestone handshakes',
      'Opt-in, admin-verified directory connecting Builders, Founders, Campus Ambassadors, and Funders',
      'Engineered for <= 2.5s LCP on mid-range Android devices over 4G with full Vitest, rules, and integration test suites',
    ],
    gallery: [
      {
        src: '/covers/letsconnect-now.svg',
        alt: 'Intersecting frosted-glass bridges and luminous sapphire nodes over calm twilight water representing LetsConnect',
        caption: 'Founder-builder matching & accountability network',
        tag: 'Interface',
      },
      {
        src: '/images/projects/execution-pipeline.jpg',
        alt: 'Aligned optical glass prisms along a luminous beam symbolizing real-time Firestore state transitions',
        caption: 'Connection state machine & Firestore security rules',
        tag: 'Architecture',
      },
      {
        src: '/images/ventures/global-horizon.jpg',
        alt: 'Minimalist glass architecture over water representing mobile-first PWA performance',
        caption: 'Web/PWA + Android shared Firebase platform',
        tag: 'Automation',
      },
    ],
    role: 'Founder & lead full-stack engineer',
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Firestore', 'Vitest'],
  },
  {
    slug: 'project-bougainville',
    id: '08',
    title: 'Project Bougainville',
    category: 'AI & CV',
    visibility: 'private',
    repoName: 'Pusparaj99op/Project_Bougainville',
    cover: '/covers/project-bougainville.svg',
    description: 'Offline multi-camera computer vision hall management system with face & clothing re-identification, live reception guest counting, and billing-proof exports.',
    tags: ['Python', 'PyTorch', 'Computer Vision'],
    overview: [
      'Project Bougainville is an on-premise, offline-first guest counting and hall management system engineered for banquet and wedding venues where accurate per-plate billing directly impacts venue revenue.',
      'Doorway USB and RTSP/PoE cameras run locally on CUDA PyTorch with YOLO FP16 detection alongside InsightFace and OSNet face-and-clothing re-identification — counting every unique guest once while filtering out returning guests and venue staff, streaming live counts and billing-proof exports to a local reception desk dashboard.',
    ],
    highlights: [
      'Offline multi-camera RTSP/PoE & USB ingestion running on local Windows/Ubuntu reception PCs with zero cloud dependency',
      'Dual face + clothing re-identification pipeline (YOLO FP16 + InsightFace + OSNet) to deduplicate returning guests and staff',
      'Hardware-tiered inference scaling from single-door 4 GB VRAM laptops (RTX 3050) to 16+ camera TensorRT FP16 enterprise venues',
      'PIN-protected reception web dashboard (FastAPI + Uvicorn + Vite frontend) with live guest gallery and auditable billing-proof exports',
    ],
    gallery: [
      {
        src: '/covers/project-bougainville.svg',
        alt: 'Architectural glass pavilion portal with optical light planes reflected on dark water representing Project Bougainville',
        caption: 'Offline multi-camera doorway vision pipeline',
        tag: 'Architecture',
      },
      {
        src: '/images/projects/volatility-surface.jpg',
        alt: 'Translucent optical glass surface visualizing real-time re-identification embeddings',
        caption: 'InsightFace + OSNet guest deduplication engine',
        tag: 'Data',
      },
      {
        src: '/images/projects/hedging-risk-matrix.jpg',
        alt: 'Balanced obsidian and glass blocks representing auditable per-plate billing reconciliation',
        caption: 'Reception dashboard & billing-proof export',
        tag: 'Interface',
      },
    ],
    role: 'Solo systems & CV engineer',
    year: '2026',
    stack: ['Python', 'PyTorch CUDA', 'YOLO FP16', 'InsightFace', 'FastAPI'],
  },
  {
    slug: 'cardmax',
    id: '09',
    title: 'CardMax',
    category: 'FinTech',
    visibility: 'private',
    repoName: 'Pusparaj99op/CardMax',
    cover: '/covers/cardmax.svg',
    description: 'Cross-platform Flutter credit-card reward optimizer that ranks your cards per merchant after category bonuses, spend caps, exclusions, and point valuations.',
    tags: ['Flutter', 'Dart', 'FinTech'],
    overview: [
      'CardMax answers a single high-frequency consumer finance question in seconds: which card in your wallet should you pay with at this exact merchant, and why?',
      'Instead of relying on generic reward tables, CardMax evaluates category bonuses, merchant-level overrides, monthly spend caps, exclusion lists, and custom point valuations — ranking every card you hold and explaining the exact math in plain language verifiable against your cardholder agreement.',
    ],
    highlights: [
      'Deterministic reward-ranking engine accounting for category multipliers, spend caps, merchant overrides, and exclusions',
      'Explainable recommendation cards showing net effective return rate per transaction',
      'Cross-platform Flutter application targeting both Android and iOS from a single Dart codebase',
      'Designed for fast checkout-counter lookup with minimal friction',
    ],
    gallery: [
      {
        src: '/covers/cardmax.svg',
        alt: 'Three sleek overlapping obsidian and emerald crystal slabs floating over calm twilight water representing CardMax',
        caption: 'Multi-card reward ranking & checkout optimizer',
        tag: 'Interface',
      },
      {
        src: '/images/projects/hedging-risk-matrix.jpg',
        alt: 'Balanced obsidian and optical glass blocks representing spend-cap and reward optimization rules',
        caption: 'Category bonus, cap & exclusion rule engine',
        tag: 'Data',
      },
    ],
    role: 'Solo mobile & product engineer',
    year: '2026',
    stack: ['Flutter', 'Dart', 'Android', 'iOS'],
  },
  {
    slug: 'dhangoda-pay',
    id: '10',
    title: 'Dhangoda Pay',
    category: 'FinTech',
    visibility: 'private',
    repoName: 'Pusparaj99op/Dhangoda',
    cover: '/covers/dhangoda-pay.svg',
    live: 'https://dhangoda.vercel.app',
    description: 'Personalized Indian consumer finance and payments ecosystem spanning Flutter mobile apps and a live web presence.',
    tags: ['Flutter', 'Dart', 'Payments'],
    overview: [
      'Dhangoda Pay (DG-Pay) is a personalized Indian consumer finance and payments suite built to unify everyday payments, spending insights, and tailored financial workflows into a single mobile experience.',
      'Spanning the core Flutter mobile applications (`Dhangoda`, `DG-pay`, `DhangodaDemo`) and the live web portal (`Dhangoda.com`), the platform focuses on clean mobile ergonomics and localized Indian payment journeys.',
    ],
    highlights: [
      'Cross-platform Flutter mobile architecture powering personalized payment & finance flows',
      'Dedicated companion web presence deployed live on Vercel (dhangoda.vercel.app)',
      'Modular multi-repo structure separating core payment flows, interactive demos, and web onboarding',
      'Localized for Indian consumer finance workflows and everyday utility payments',
    ],
    gallery: [
      {
        src: '/covers/dhangoda-pay.svg',
        alt: 'Concentric floating rings of frosted teal and gold optical glass over twilight water representing Dhangoda Pay',
        caption: 'Personalized Indian payments & finance suite',
        tag: 'Interface',
      },
      {
        src: '/images/projects/execution-pipeline.jpg',
        alt: 'Optical glass prisms aligned along a luminous beam representing payment flow architecture',
        caption: 'Mobile-first payment workflow & web portal',
        tag: 'Architecture',
      },
    ],
    role: 'Founder & mobile engineer',
    year: '2026',
    stack: ['Flutter', 'Dart', 'HTML/CSS', 'Vercel'],
  },
  {
    slug: 'hookplus-tech',
    id: '11',
    title: 'HookPlus',
    category: 'AI & CV',
    visibility: 'private',
    repoName: 'Pusparaj99op/hookplus.tech',
    cover: '/covers/hookplus-tech.svg',
    description: 'Short-form video hook and retention intelligence platform for Reels & Shorts with pre-publish diagnostics and social analytics audits.',
    tags: ['AI', 'Video Analytics', 'Web'],
    overview: [
      'HookPlus (hookplus.tech) is an AI-assisted creator intelligence tool built to evaluate the opening hook and retention curve of short-form videos (Instagram Reels and YouTube Shorts) before creators publish.',
      'Creators upload drafts to receive actionable drop-off diagnostics and pacing improvements, alongside connected social account analytics and direct-engagement audit workflows.',
    ],
    highlights: [
      'Pre-publish hook strength and retention curve diagnostics for Reels and Shorts',
      'Actionable frame-level feedback highlighting pacing drops and visual engagement cues',
      'Social account analytics audit workflow for tracking post-publish retention performance',
      'Designed around creator-friendly upload and rapid iteration loops',
    ],
    gallery: [
      {
        src: '/covers/hookplus-tech.svg',
        alt: 'Sculpted curved glass waveform prism capturing a luminous cyan-violet light ribbon over twilight water representing HookPlus',
        caption: 'Short-form hook & retention curve intelligence',
        tag: 'Data',
      },
      {
        src: '/images/projects/volatility-surface.jpg',
        alt: 'Translucent optical glass contour surface representing viewer attention decay modeling',
        caption: 'Frame-by-frame attention & drop-off modeling',
        tag: 'Architecture',
      },
    ],
    role: 'Founder & AI product engineer',
    year: '2026',
    stack: ['Python', 'TypeScript', 'Video AI', 'Analytics'],
  },
  {
    slug: 'cardiact-ai',
    id: '12',
    title: 'CardiAct.AI',
    category: 'AI & CV',
    visibility: 'private',
    repoName: 'Pusparaj99op/CardiAct.AI',
    cover: '/covers/cardiact-ai.svg',
    description: 'AI-based passive cardiac risk prediction system analyzing voice biomarkers and daily activity patterns, paired with a clinician desktop suite.',
    tags: ['Python', 'Voice AI', 'Healthcare'],
    overview: [
      'CardiAct.AI explores non-invasive, passive cardiac risk screening by combining acoustic voice biomarkers with longitudinal daily activity patterns — lowering the friction of early cardiovascular risk detection.',
      'Alongside the predictive modeling pipeline, the system includes a Windows clinician companion application supporting SOS emergency alerts, multilingual voice recognition, patient history tracking, and appointment scheduling.',
    ],
    highlights: [
      'Passive risk modeling combining acoustic voice biomarker features with daily activity telemetry',
      'Windows clinician companion software with SOS alerts, patient history, and appointment scheduling',
      'Multilingual voice-recognition support designed for accessible patient triage',
      'Focused on early-warning screening workflows without specialized wearable hardware',
    ],
    gallery: [
      {
        src: '/covers/cardiact-ai.svg',
        alt: 'Translucent sculpted crystal ripples forming a calm acoustic pulse wave over dark twilight water representing CardiAct.AI',
        caption: 'Passive voice-biomarker & cardiac risk modeling',
        tag: 'Data',
      },
      {
        src: '/images/projects/hedging-risk-matrix.jpg',
        alt: 'Balanced obsidian and glass blocks representing clinical alert thresholds and triage',
        caption: 'Clinician desktop triage & SOS alert workflow',
        tag: 'Interface',
      },
    ],
    role: 'AI & systems developer',
    year: '2026',
    stack: ['Python', 'Voice Biomarkers', 'Machine Learning', 'Windows Desktop'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getRelatedProjects(slug: string, count = 3): Project[] {
  const others = projects.filter(p => p.slug !== slug);
  return others.slice(0, count);
}

export function getProjectCover(project: Pick<Project, 'slug' | 'cover'>): string {
  return project.cover ?? `/covers/${project.slug}.webp`;
}
