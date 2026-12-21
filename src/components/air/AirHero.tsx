'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function AirHero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px clamp(20px, 4vw, 48px) 84px',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          maxWidth: 1100,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 14px',
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            fontSize: 13,
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          Founder · Quantitative Trader · Full Stack Engineer
        </div>

        <h1
          className="air-compressed"
          style={{
            fontSize: 'clamp(5.4rem, 18vw, 15.5rem)',
            color: '#ffffff',
            margin: 0,
            textShadow: '0 24px 64px rgba(7, 23, 48, 0.28)',
          }}
        >
          PRANAY
        </h1>

        <p
          className="air-body"
          style={{
            fontSize: 'clamp(16px, 1.5vw, 19px)',
            color: 'rgba(255, 255, 255, 0.84)',
            maxWidth: 560,
            margin: 0,
          }}
        >
          Pranay Krupakar Gajbhiye — building autonomous derivatives engines at Zorvain Street,
          systematic strategies at BlackObsidian (AMC), and modern full-stack software.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            marginTop: 10,
          }}
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="air-btn-primary"
          >
            Explore work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="air-btn-secondary"
          >
            Start a project
          </a>
        </div>
      </motion.div>

      <button
        type="button"
        aria-label="Scroll to overview"
        onClick={() => document.querySelector('#pillars')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          position: 'absolute',
          bottom: 58,
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: 999,
          width: 40,
          height: 40,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
