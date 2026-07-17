import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, Flame, RotateCcw, Smile } from 'lucide-react';
import { useVibe, type VibeType } from '../context/VibeContext';
import confetti from 'canvas-confetti';
import { useAudio } from '../hooks/useAudio';

export const VibeSelector: React.FC = () => {
  const { activeVibe, setVibe, config } = useVibe();
  const { playSound } = useAudio();

  const handleVibeClick = (vibeId: VibeType) => {
    playSound('success');
    setVibe(vibeId);

    const colors =
      vibeId === 'cyber'
        ? ['#ff007f', '#00f0ff', '#a000ff']
        : vibeId === 'acid'
          ? ['#b5ff14', '#00ffff', '#ff6c00']
          : vibeId === 'retro'
            ? ['#ff00ea', '#ffb800', '#00ffaa']
            : ['#ff69b4', '#ffd700', '#00ffff']; // Joy

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 },
      colors: colors,
    });
  };

  const getVibeIcon = (vibeId: VibeType) => {
    switch (vibeId) {
      case 'cyber':
        return <Zap size={18} />;
      case 'acid':
        return <Flame size={18} />;
      case 'retro':
        return <RotateCcw size={18} />;
      case 'joy':
        return <Smile size={18} />;
    }
  };

  const vibesList: { id: VibeType; desc: string }[] = [
    { id: 'cyber', desc: 'Neon Cyberpunk' },
    { id: 'acid', desc: 'Neo-Brutalist Slime' },
    { id: 'retro', desc: 'CRT Y2K' },
    { id: 'joy', desc: 'Bubblegum Joy' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px',
        margin: '40px auto 20px',
        width: '100%',
        maxWidth: '650px',
        padding: '0 20px',
        zIndex: 10,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          color: 'var(--accent-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <ShieldAlert size={14} />
        <span>VIBE ENGINE CURRENT STATE:</span>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {vibesList.map((v) => {
          const isSelected = activeVibe === v.id;
          return (
            <motion.button
              key={v.id}
              onClick={() => handleVibeClick(v.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                flex: '1 1 180px',
                padding: '16px 20px',
                background: isSelected
                  ? 'var(--accent-primary)'
                  : 'rgba(0,0,0,0.3)',
                color: isSelected
                  ? 'var(--bg-primary)'
                  : 'var(--text-primary)',
                border: isSelected
                  ? '2px solid transparent'
                  : '2px dashed var(--border-color)',
                borderRadius: 'var(--btn-radius)',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: isSelected
                  ? '0 0 15px var(--accent-primary)'
                  : 'none',
                transition:
                  'background-color 0.3s, color 0.3s, border-color 0.3s',
              }}
            >
              {getVibeIcon(v.id)}
              {v.id}
            </motion.button>
          );
        })}
      </div>

      <motion.div
        key={activeVibe}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.9rem',
          color: 'var(--text-secondary)',
          background: 'rgba(0, 0, 0, 0.25)',
          padding: '8px 16px',
          borderRadius: '6px',
          border: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center',
          width: '100%',
        }}
      >
        <span style={{ color: 'var(--accent-secondary)' }}>{'» '}</span>
        {config.slogan}
      </motion.div>
    </div>
  );
};