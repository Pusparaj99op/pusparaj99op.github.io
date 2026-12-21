'use client';

import { motion } from 'framer-motion';

const LINES = ['CODE THAT', 'TRADES. SYSTEMS', 'THAT SCALE.'];

export default function AirSupersizeStatement() {
  return (
    <section
      aria-label="Statement"
      style={{
        position: 'relative',
        padding: '150px 0 160px',
        textAlign: 'center',
      }}
    >
      <div className="air-wide-container">
        <h2
          className="air-compressed"
          style={{
            fontSize: 'clamp(4.2rem, 13.5vw, 13.5rem)',
            color: '#ffffff',
            margin: 0,
            textShadow: '0 24px 64px rgba(6, 18, 42, 0.26)',
          }}
        >
          {LINES.map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
              style={{ display: 'block' }}
            >
              {line}
            </motion.span>
          ))}
        </h2>
      </div>
    </section>
  );
}
