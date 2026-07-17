import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const marqueeText =
    '* SYNCING VIBES * THREE.JS + R3F * NO MORE BORING LAYOUTS * SEROTONIN OVERFLOW * ';

  return (
    <footer
      style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--border-color)',
        padding: '40px 24px 60px',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        className="marquee-container"
        style={{
          margin: '-40px -24px 40px',
          width: 'calc(100% + 48px)',
        }}
      >
        <div
          className="marquee-content"
          style={{ display: 'flex', gap: '30px' }}
        >
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '30px',
        }}
      >
        <div style={{ textAlign: 'left' }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
            }}
          >
            CTRL.ALT.FUNK
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '8px',
            }}
          >
            2026 ANTIGRAVITY. BUILD FOR THE FUTURE.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          {['GH', 'TW', 'YT'].map((label, idx) => (
            <motion.a
              key={idx}
              href="#"
              whileHover={{ scale: 1.15, y: -3 }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                transition: 'border-color 0.2s',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              {label}
            </motion.a>
          ))}
        </div>

        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="btn-funky"
          style={{
            padding: '10px 15px',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <span>TOP</span>
          <ArrowUp size={14} />
        </motion.button>
      </div>
    </footer>
  );
};
