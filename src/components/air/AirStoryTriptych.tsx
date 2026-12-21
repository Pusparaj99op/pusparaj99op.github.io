'use client';

import { motion } from 'framer-motion';

const CHAPTERS = [
  {
    word: 'FOUNDER',
    period: '2024 — Present',
    headline: 'Zorvain Street, BlackObsidian (AMC) & Devnovate UAE',
    body: 'Launched Zorvain Street for autonomous derivatives trading, established BlackObsidian (AMC) for systematic portfolio management, and led the UAE international team for Devnovate across cross-border hackathon and innovation initiatives.',
    tags: ['Zorvain Street', 'BlackObsidian (AMC)', 'Devnovate UAE'],
  },
  {
    word: 'QUANT',
    period: '2024',
    headline: 'NISM Series 8 Certified · AIR 7616 JEE Advanced',
    body: 'Certified in equity derivatives by the National Institute of Securities Markets, ranked All India Rank 7616 in JEE Advanced 2024, and holds an official FIDE chess rating — bringing game-theoretic discipline to risk management.',
    tags: ['NISM Series 8', 'AIR 7616', 'FIDE Rated'],
  },
  {
    word: 'ENGINEER',
    period: '2023 — Present',
    headline: 'B.Tech Computer Science & 65+ Open-Source Systems',
    body: 'Pursuing a B.Tech in Computer Science Engineering with a focus on algorithms, systems design, and quantitative computing — shipping full-stack web applications, MT5 execution bridges, and real-time market interfaces.',
    tags: ['B.Tech CSE', 'Systems Design', '65+ Repositories'],
  },
];

export default function AirStoryTriptych() {
  return (
    <section
      id="journey"
      style={{
        position: 'relative',
        padding: '100px 0 120px',
      }}
    >
      <div className="air-container" style={{ display: 'flex', flexDirection: 'column', gap: 112 }}>
        {CHAPTERS.map((chapter) => (
          <motion.div
            key={chapter.word}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.14)',
              paddingTop: 40,
            }}
          >
            <div className="lg:col-span-7">
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.62)',
                  marginBottom: 14,
                }}
              >
                {chapter.period}
              </div>
              <h2
                className="air-compressed"
                style={{
                  fontSize: 'clamp(4.4rem, 11vw, 10.5rem)',
                  lineHeight: 0.94,
                  color: '#ffffff',
                  margin: 0,
                  paddingBottom: 10,
                }}
              >
                {chapter.word}
              </h2>
            </div>

            <div className="lg:col-span-5" style={{ paddingBottom: 8 }}>
              <h3
                className="air-tnt"
                style={{
                  fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                  color: '#ffffff',
                  margin: '0 0 12px',
                }}
              >
                {chapter.headline}
              </h3>
              <p
                className="air-body"
                style={{
                  fontSize: 15.5,
                  color: 'rgba(255, 255, 255, 0.76)',
                  margin: '0 0 18px',
                }}
              >
                {chapter.body}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {chapter.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 12.5,
                      fontWeight: 500,
                      color: '#ffffff',
                      padding: '5px 12px',
                      borderRadius: 999,
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Chess Philosophy Quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
          style={{
            textAlign: 'center',
            maxWidth: 780,
            margin: '20px auto 0',
          }}
        >
          <blockquote
            className="air-cursive"
            style={{
              fontSize: 'clamp(1.9rem, 3.8vw, 3rem)',
              lineHeight: 1.25,
              color: '#ffffff',
              margin: '0 0 14px',
            }}
          >
            &ldquo;I approach every problem like a chess game — with depth, patience, and
            strategy.&rdquo;
          </blockquote>
          <div style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.68)', fontWeight: 500 }}>
            — Pranay Krupakar Gajbhiye · FIDE Rated Chess Player
          </div>
        </motion.div>
      </div>
    </section>
  );
}
