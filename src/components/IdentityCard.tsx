import React, { useState, useRef } from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Fingerprint, UserCircle, Star } from 'lucide-react';
import { useVibe } from '../context/VibeContext';
import { useAudio } from '../hooks/useAudio';
import confetti from 'canvas-confetti';

export const IdentityCard: React.FC = () => {
  const { activeVibe } = useVibe();
  const { playSound } = useAudio();
  
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [isGenerated, setIsGenerated] = useState(false);

  // 3D tilt logic
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(200);
  const y = useMotionValue(200);

  const rotateX = useTransform(y, [0, 400], [15, -15]);
  const rotateY = useTransform(x, [0, 400], [-15, 15]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    x.set(200);
    y.set(200);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    playSound('success');
    setIsGenerated(true);
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  const resetCard = () => {
    playSound('hover');
    setIsGenerated(false);
    setName('');
    setRole('');
  };

  return (
    <section style={{ padding: '60px 24px', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '-1px',
          }}
        >
          VIBE IDENTITY_GEN
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
          CREATE YOUR HOLOGRAPHIC WEB-ID
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center', alignItems: 'center' }}>
        
        {/* Input Form */}
        <div className="card-funky" style={{ flex: '1 1 350px', maxWidth: '450px', padding: '30px' }}>
          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent-secondary)' }}>
                CALLSIGN / ALIAS
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. NEON_GHOST"
                style={{
                  padding: '12px',
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  outline: 'none',
                }}
                disabled={isGenerated}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent-secondary)' }}>
                DESIGNATION
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. VIBE CURATOR"
                style={{
                  padding: '12px',
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  outline: 'none',
                }}
                disabled={isGenerated}
              />
            </div>
            
            {!isGenerated ? (
              <button 
                className="btn-funky" 
                type="submit" 
                style={{ marginTop: '10px', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
                onMouseEnter={() => playSound('hover')}
              >
                <Fingerprint size={20} />
                INITIALIZE ID
              </button>
            ) : (
              <button 
                type="button"
                onClick={resetCard}
                style={{
                  marginTop: '10px', padding: '16px', background: 'transparent', 
                  border: '2px dashed var(--border-color)', color: 'var(--text-primary)',
                  borderRadius: 'var(--btn-radius)', cursor: 'pointer', fontFamily: 'var(--font-heading)',
                  textTransform: 'uppercase', fontWeight: 800
                }}
              >
                FORMAT RECORD & RESTART
              </button>
            )}
          </form>
        </div>

        {/* 3D Rendered Card */}
        <div style={{ flex: '1 1 350px', display: 'flex', justifyContent: 'center', perspective: 1000 }}>
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              width: '100%',
              maxWidth: '350px',
              height: '480px',
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              position: 'relative',
            }}
            animate={isGenerated ? { scale: 1, opacity: 1, rotateY: [180, 0] } : { scale: 0.95, opacity: 0.5 }}
            transition={{ duration: 0.6, type: 'spring' }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'var(--bg-secondary)',
                border: 'var(--card-border)',
                borderRadius: '16px',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: 'var(--card-shadow)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Holographic glare layer */}
              <div
                style={{
                  position: 'absolute',
                  top: '-50%', left: '-50%', right: '-50%', bottom: '-50%',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.1) 100%)',
                  transform: 'translateZ(30px)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ transform: 'translateZ(40px)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <UserCircle size={48} color="var(--accent-primary)" />
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-secondary)' }}>ID_NUMBER</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 800 }}>
                    {isGenerated ? Math.floor(Math.random() * 90000) + 10000 : '-----'}
                  </div>
                </div>
              </div>

              <div style={{ transform: 'translateZ(50px)', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3 style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontSize: '2.5rem', 
                  textTransform: 'uppercase', 
                  margin: '0 0 10px 0',
                  lineHeight: 1,
                  wordBreak: 'break-word',
                  color: 'var(--text-primary)',
                  textShadow: '2px 2px 0px var(--accent-secondary)'
                }}>
                  {isGenerated ? name : 'UNKNOWN'}
                </h3>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  color: 'var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Star size={16} />
                  {isGenerated ? (role || 'AGENT') : 'NO_DESIGNATION'}
                </div>
              </div>

              <div style={{ transform: 'translateZ(30px)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <span>VIBE_SIG</span>
                  <span style={{ color: 'var(--accent-tertiary)', textTransform: 'uppercase' }}>
                    {isGenerated ? activeVibe : 'ERR_NULL'}
                  </span>
                </div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', marginTop: '8px', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: isGenerated ? '100%' : '0%', height: '100%', background: 'var(--accent-primary)', transition: 'width 1s ease' }} />
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
