import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, Activity } from 'lucide-react';
import { useVibe } from '../context/VibeContext';
import confetti from 'canvas-confetti';

export const Hero: React.FC = () => {
  const { incrementScore } = useVibe();

  const handleConfettiSpam = () => {
    incrementScore();
    confetti({
      particleCount: 15,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff007f', '#00f0ff', '#b5ff14'],
    });
    confetti({
      particleCount: 15,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff007f', '#00f0ff', '#b5ff14'],
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100 },
    },
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '120px 24px 40px',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px',
          alignItems: 'center',
        }}
        className="hero-grid"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            alignItems: 'flex-start',
            maxWidth: '650px',
          }}
        >
          <motion.div
            variants={itemVariants}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-color)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              color: 'var(--accent-secondary)',
            }}
          >
            <Sparkles size={14} />
            <span>GEN Z STATE OF THE ART 3D WEB</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 12vw, 5.5rem)',
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: '-2px',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
              textAlign: 'left',
              margin: 0,
              wordBreak: 'break-word',
            }}
          >
            MAKING <br />
            WEBSITES <br />
            <span
              style={{
                background:
                  'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
              className="glitch-text"
              data-text="FUNKY AGAIN"
            >
              FUNKY AGAIN.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--text-secondary)',
              textAlign: 'left',
              lineHeight: 1.5,
              fontWeight: 400,
            }}
          >
            No more boring SaaS landing pages. We build highly expressive, 3D
            interactive, custom-curated digital vibes designed to stand out.
            Play with the floating shape!
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="hero-buttons"
            style={{
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap',
              width: '100%',
            }}
          >
            <button className="btn-funky" onClick={handleConfettiSpam}>
              <Activity size={18} />
              SPAM FOR SEROTONIN
            </button>

            <a href="#bento-section" style={{ textDecoration: 'none' }}>
              <button
                className="btn-funky btn-outline"
                style={{
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  border: '2px solid var(--border-color)',
                  boxShadow: 'none',
                }}
              >
                <Terminal size={18} />
                ENTER LAB
              </button>
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap',
              marginTop: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
            }}
          >
            <div>
              <span style={{ color: 'var(--accent-primary)', fontWeight: 800 }}>
                FPS:
              </span>{' '}
              60.0
            </div>
            <div>
              <span
                style={{ color: 'var(--accent-secondary)', fontWeight: 800 }}
              >
                WebGL:
              </span>{' '}
              enabled
            </div>
            <div>
              <span
                style={{ color: 'var(--accent-tertiary)', fontWeight: 800 }}
              >
                Status:
              </span>{' '}
              Hyperactive
            </div>
          </motion.div>
        </motion.div>

        <div
          style={{ height: '400px', width: '100%', display: 'none' }}
          className="spacer-canvas"
        />
      </div>

      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          fontSize: '3rem',
          pointerEvents: 'none',
          opacity: 0.15,
        }}
      >
        {'🪐'}
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        style={{
          position: 'absolute',
          bottom: '25%',
          left: '5%',
          fontSize: '2.5rem',
          pointerEvents: 'none',
          opacity: 0.12,
        }}
      >
        {'🕹️'}
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '70%',
          right: '45%',
          fontSize: '2.2rem',
          pointerEvents: 'none',
          opacity: 0.08,
        }}
      >
        {'👽'}
      </motion.div>

      <style>{`
        @media (max-width: 767px) {
          .hero-buttons button {
            width: 100% !important;
            justify-content: center !important;
          }
          .hero-buttons a {
            width: 100% !important;
          }
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
          .spacer-canvas {
            display: block !important;
            height: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};