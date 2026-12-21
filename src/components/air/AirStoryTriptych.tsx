'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CHAPTERS = [
  {
    word: 'FOUNDER',
    period: '2024 — Present',
    headline: 'Zorvain Street, BlackObsidian (AMC) & Devnovate UAE',
    body: 'Launched Zorvain Street for autonomous derivatives trading, established BlackObsidian (AMC) for systematic portfolio management, and led the UAE international team for Devnovate across cross-border innovation initiatives.',
    tags: ['Zorvain Street', 'BlackObsidian (AMC)', 'Devnovate UAE'],
  },
  {
    word: 'QUANT',
    period: '2024',
    headline: 'NISM Series 8 Certified · AIR 7616 JEE Advanced',
    body: 'Certified in equity derivatives by the National Institute of Securities Markets, ranked All India Rank 7616 in JEE Advanced 2024, and holds an official FIDE chess rating — applying game-theoretic discipline to risk control.',
    tags: ['NISM Series 8', 'AIR 7616', 'FIDE Rated'],
  },
  {
    word: 'ENGINEER',
    period: '2023 — Present',
    headline: 'B.Tech Computer Science & 65+ Open-Source Systems',
    body: 'Pursuing a B.Tech in Computer Science Engineering focused on algorithms, systems design, and quantitative computing — shipping full-stack web products, MT5 execution bridges, and real-time market interfaces.',
    tags: ['B.Tech CSE', 'Systems Design', '65+ Repositories'],
  },
];

const CHESS_NOTES = [
  { move: '1. d4 Nf6', principle: 'Opening — control the center before committing capital.' },
  { move: '14. Rad1', principle: 'Middlegame — enforce hard risk limits before volatility spikes.' },
  { move: '41. Ke4', principle: 'Endgame — small deterministic edges compound over thousands of reps.' },
];

export default function AirStoryTriptych() {
  const [moveIdx, setMoveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const chessTextRef = useRef<HTMLSpanElement>(null);
  const artifactRef = useRef<HTMLDivElement>(null);
  const currentNote = CHESS_NOTES[moveIdx];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const blocks = gsap.utils.toArray<HTMLElement>('.story-chapter', section);

        blocks.forEach((block) => {
          const rule = block.querySelector('.story-rule');
          const word = block.querySelector('.story-word-inner');
          const details = block.querySelectorAll('.story-detail');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              once: true,
            },
          });

          if (rule) {
            tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.75, ease: 'power3.inOut' });
          }
          if (word) {
            tl.from(word, { yPercent: 105, duration: 0.85, ease: 'power4.out' }, '-=0.45');
          }
          if (details.length) {
            tl.from(details, { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, '-=0.55');
          }
        });

        const quote = section.querySelector('.story-quote');
        if (quote) {
          gsap.from(quote, {
            y: 28,
            autoAlpha: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: quote,
              start: 'top 86%',
              once: true,
            },
          });
        }

        // Surreal levitating obsidian chess monolith scrub + float (clamped in px so it never collides)
        if (artifactRef.current) {
          gsap.fromTo(
            artifactRef.current,
            { y: 12, rotation: -1.8 },
            {
              y: -12,
              rotation: 1.8,
              ease: 'none',
              scrollTrigger: {
                trigger: artifactRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.1,
              },
            },
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const el = chessTextRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(el, { y: 5, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' });
  }, [moveIdx]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      style={{
        position: 'relative',
        padding: '100px 0 120px',
      }}
    >
      <div className="air-container" style={{ display: 'flex', flexDirection: 'column', gap: 104 }}>
        {CHAPTERS.map((chapter) => (
          <div
            key={chapter.word}
            className="story-chapter grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            style={{
              position: 'relative',
              paddingTop: 40,
            }}
          >
            <div
              aria-hidden="true"
              className="story-rule"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background: 'rgba(255, 255, 255, 0.18)',
                transformOrigin: 'left center',
              }}
            />

            <div className="lg:col-span-7">
              <div
                className="story-detail air-mono"
                style={{
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.76)',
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
                  overflow: 'hidden',
                }}
              >
                <span className="story-word-inner" style={{ display: 'inline-block', willChange: 'transform' }}>
                  {chapter.word}
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5" style={{ paddingBottom: 8 }}>
              <h3
                className="story-detail air-tnt"
                style={{
                  fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                  color: '#ffffff',
                  margin: '0 0 12px',
                }}
              >
                {chapter.headline}
              </h3>
              <p
                className="story-detail air-body"
                style={{
                  fontSize: 15.5,
                  color: 'rgba(255, 255, 255, 0.86)',
                  margin: '0 0 18px',
                }}
              >
                {chapter.body}
              </p>
              <div className="story-detail" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {chapter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="air-mono"
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: '#ffffff',
                      padding: '5px 10px',
                      borderRadius: 6,
                      background: 'rgba(8, 20, 40, 0.72)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Surreal Levitating Obsidian Chess Monolith + FIDE Philosophy Quote */}
        <div
          className="story-quote"
          style={{
            marginTop: 28,
            paddingTop: 56,
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '40px 56px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              ref={artifactRef}
              style={{
                width: 'min(340px, 82vw)',
                aspectRatio: '1 / 1',
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                boxShadow: '0 32px 72px rgba(3, 10, 26, 0.56)',
                willChange: 'transform',
              }}
            >
              <img
                src="/images/photo/obsidian-chess-artifact.webp"
                alt="Surreal carved black obsidian chess King levitating amidst sunlit clouds"
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'var(--lut-artifact)',
                  transition: 'filter 0.9s ease',
                }}
              />
            </div>
          </div>

          <div style={{ textAlign: 'left' }}>
            <blockquote
              className="air-cursive"
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)',
                lineHeight: 1.22,
                color: '#ffffff',
                margin: '0 0 16px',
              }}
            >
              &ldquo;I approach every system like a chess position — with depth, patience, and
              calculated risk.&rdquo;
            </blockquote>
            <div style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.84)', fontWeight: 500, marginBottom: 22 }}>
              — Pranay Krupakar Gajbhiye · FIDE Rated Chess Player
            </div>

            <button
              type="button"
              onClick={() => setMoveIdx((prev) => (prev + 1) % CHESS_NOTES.length)}
              aria-label="Cycle chess engineering principle"
              className="air-glass-card"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 16px',
                borderRadius: 10,
                color: '#ffffff',
                fontSize: 13.5,
                maxWidth: '100%',
              }}
            >
              <span
                className="air-mono"
                style={{
                  padding: '3px 8px',
                  borderRadius: 6,
                  background: 'rgba(255, 255, 255, 0.12)',
                  fontSize: 12,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {currentNote.move}
              </span>
              <span ref={chessTextRef} style={{ color: 'rgba(255, 255, 255, 0.92)', textAlign: 'left' }}>
                {currentNote.principle}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
