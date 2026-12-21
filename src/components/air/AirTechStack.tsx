'use client';

const STACK_ITEMS = [
  'Python',
  'TypeScript',
  'Next.js',
  'React',
  'Node.js',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Three.js',
  'GSAP',
  'Framer Motion',
  'Tailwind CSS',
  'Dhan API',
  'Binance API',
  'MetaTrader 5',
  'CCXT',
  'NumPy & SciPy',
];

export default function AirTechStack() {
  return (
    <section
      id="stack"
      style={{
        position: 'relative',
        padding: '64px 0 96px',
      }}
    >
      <div className="air-container" style={{ textAlign: 'center', marginBottom: 40 }}>
        <h2
          className="air-tnt"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#ffffff',
            margin: 0,
          }}
        >
          Built across the{' '}
          <span className="air-cursive" style={{ fontSize: '1.14em' }}>
            full
          </span>{' '}
          quant &amp; web stack
        </h2>
      </div>

      <div className="air-marquee-mask">
        <div className="air-marquee-row">
          {[...STACK_ITEMS, ...STACK_ITEMS].map((tool, idx) => (
            <div
              key={`${tool}-${idx}`}
              style={{
                padding: '16px 26px',
                borderRadius: 12,
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                fontSize: 15.5,
                fontWeight: 500,
                whiteSpace: 'nowrap',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }}
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
