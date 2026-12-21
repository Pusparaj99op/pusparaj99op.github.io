export type ProjectFeatureTag = 'Architecture' | 'Automation' | 'Interface' | 'Data';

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
  description: string;
  tags: string[];
  github: string;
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
    category: 'FinTech',
    description: 'Dynamic ETH options hedging engine on Binance with continuous delta-neutral rebalancing and Greek-level P&L attribution.',
    tags: ['Python', 'Binance API', 'Crypto'],
    github: 'https://github.com/Pusparaj99op/BinanceEthereumOptionAlgo',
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
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getRelatedProjects(slug: string, count = 3): Project[] {
  const others = projects.filter(p => p.slug !== slug);
  return others.slice(0, count);
}

export function getProjectCover(project: Pick<Project, 'slug'>): string {
  return `/covers/${project.slug}.webp`;
}
