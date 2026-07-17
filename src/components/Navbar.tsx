import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Radio } from 'lucide-react';
import { useVibe } from '../context/VibeContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const { activeVibe, score } = useVibe();

  const navItems = ['Home', 'Bento', 'Lab', 'Join'];

  const getVibeStatus = () => {
    switch (activeVibe) {
      case 'cyber':
        return 'SYS_ONLINE: 99.8%';
      case 'acid':
        return 'SLIME_LEVEL: OVERFLOW';
      case 'retro':
        return 'BAUD_RATE: 28.8K';
    }
  };

  return (
    <nav
      className="card-funky navbar-container"
      style={{
        position: 'fixed',
        top: '16px',
        left: '16px',
        right: '16px',
        zIndex: 100,
        padding: '12px 24px',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: 'var(--card-border)',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <Radio size={24} color="var(--accent-primary)" />
        </motion.div>
        <span
          className="glitch-text logo-text"
          data-text="ANTIGRAV.WEB"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '1.3rem',
            letterSpacing: '-1px',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          ANTIGRAV.WEB
        </span>
      </div>

      <div
        style={{
          display: 'none',
          alignItems: 'center',
          gap: '30px',
        }}
        className="desktop-nav-menu"
      >
        {navItems.map((item) => (
          <div
            key={item}
            onClick={() => setActiveTab(item)}
            style={{
              position: 'relative',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.95rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              color:
                activeTab === item
                  ? 'var(--accent-primary)'
                  : 'var(--text-secondary)',
              transition: 'color 0.2s',
            }}
          >
            {item}
            {activeTab === item && (
              <motion.div
                layoutId="activeTabUnderline"
                style={{
                  position: 'absolute',
                  bottom: '-6px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'var(--accent-primary)',
                  borderRadius: '2px',
                }}
                transition={{ type: 'spring' as const, stiffness: 380, damping: 30 }}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '20px',
            background: 'rgba(0,0,0,0.2)',
            border: '1px solid var(--border-color)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
          }}
          className="desktop-status-pill"
        >
          <Terminal size={14} color="var(--accent-secondary)" />
          <span>{getVibeStatus()}</span>
        </div>

        <button
          className="btn-funky hide-on-mobile"
          style={{ padding: '8px 16px', fontSize: '0.85rem' }}
        >
          CLICKS: {score}
        </button>

        <div
          className="mobile-menu-btn"
          style={{ cursor: 'pointer' }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>

      <style>
        {[
          '@media (max-width: 767px) {',
          '  .hide-on-mobile { display: none !important; }',
          '  .navbar-container { padding: 12px 16px !important; }',
          '  .logo-text { font-size: 1.1rem !important; }',
          '}',
          '@media (min-width: 768px) {',
          '  .desktop-nav-menu { display: flex !important; }',
          '  .desktop-status-pill { display: flex !important; }',
          '  .mobile-menu-btn { display: none !important; }',
          '}',
        ].join('\n')}
      </style>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '10px',
              padding: '20px',
              borderRadius: '20px',
              background: 'var(--bg-primary)',
              border: 'var(--card-border)',
              boxShadow: 'var(--card-shadow)',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
              zIndex: 99,
            }}
          >
            {navItems.map((item) => (
              <div
                key={item}
                onClick={() => {
                  setActiveTab(item);
                  setIsOpen(false);
                }}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  color:
                    activeTab === item
                      ? 'var(--accent-primary)'
                      : 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                {item}
              </div>
            ))}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: 'rgba(0,0,0,0.2)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
              }}
            >
              <Terminal size={14} color="var(--accent-secondary)" />
              <span>{getVibeStatus()}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
