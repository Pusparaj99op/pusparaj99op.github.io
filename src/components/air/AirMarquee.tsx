'use client';

const ROW_ONE = [
  'Zorvain Street',
  'BlackObsidian (AMC)',
  'Devnovate UAE',
  'NISM Series 8 Certified',
  'AIR 7616 · JEE Advanced',
  'FIDE Rated Chess Player',
  '65+ Open-Source Repos',
];

const ROW_TWO = [
  'Nifty 50 Derivatives',
  'XAUUSD Systematic',
  'Dhan API',
  'Binance Options API',
  'MetaTrader 5',
  'Black-Scholes-Merton',
  'Delta-Neutral Hedging',
];

export default function AirMarquee() {
  return (
    <section
      aria-label="Credentials and domains"
      style={{
        position: 'relative',
        padding: '64px 0 88px',
      }}
    >
      <div className="air-container" style={{ textAlign: 'center', marginBottom: 34 }}>
        <p
          className="air-tnt"
          style={{
            fontSize: 19,
            color: 'rgba(255, 255, 255, 0.84)',
            margin: 0,
          }}
        >
          Ventures, credentials, and markets where the work lives
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="air-marquee-mask">
          <div className="air-marquee-row">
            {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
              <div
                key={`r1-${idx}`}
                style={{
                  padding: '12px 24px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: 15,
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="air-marquee-mask">
          <div className="air-marquee-row air-marquee-reverse">
            {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
              <div
                key={`r2-${idx}`}
                style={{
                  padding: '12px 24px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.035)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'rgba(255, 255, 255, 0.78)',
                  fontSize: 14.5,
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
