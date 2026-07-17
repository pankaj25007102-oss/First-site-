import React, { useState, useRef } from 'react';
import { Terminal, Cpu, Database, Compass, CheckCircle2 } from 'lucide-react';
import { useVibe } from '../context/VibeContext';
import { useMousePosition } from '../hooks/useMousePosition';
import { motion } from 'framer-motion';
import { useAudio } from '../hooks/useAudio';
import confetti from 'canvas-confetti';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export const BentoGrid: React.FC = () => {
  const { activeVibe, config, score } = useVibe();
  const mouse = useMousePosition();
  const { playSound } = useAudio();
  const constraintsRef = useRef(null);

  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>([
    { text: 'SYSTEM INTERACTIVE CONSOLE INITIALIZED...', type: 'success' },
    {
      text: 'Type "help" to list available operations.',
      type: 'output',
    },
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    playSound('click');

    const newLines: TerminalLine[] = [
      { text: 'guest@antigrav.web:~$ ' + cmd, type: 'input' },
    ];

    switch (cmd) {
      case 'help':
        newLines.push(
          { text: 'Available commands:', type: 'success' },
          { text: ' - help: display list of operations', type: 'output' },
          {
            text: ' - vibe: print details of current web theme',
            type: 'output',
          },
          {
            text: ' - hack: initiate matrix particle blast',
            type: 'output',
          },
          { text: ' - clear: flush console history', type: 'output' },
        );
        break;
      case 'vibe':
        newLines.push({
          text:
            'CURRENT VIBE: ' +
            activeVibe.toUpperCase() +
            ' | SPEED: ' +
            config.meshSpeed +
            'x | SLOGAN: ' +
            config.slogan,
          type: 'success',
        });
        playSound('hover');
        break;
      case 'hack':
        newLines.push({
          text: 'ACCESS GRANTED. MATRIX DEPLOYED.',
          type: 'success',
        });
        playSound('sparkle');
        confetti({
          particleCount: 80,
          spread: 80,
          colors: ['#39ff14', '#00ffaa', '#1a1a1a'],
        });
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        playSound('error');
        newLines.push({
          text: 'ERROR: Command "' + cmd + '" not recognized. Try "help".',
          type: 'error',
        });
    }

    setTerminalHistory((prev) => [...prev, ...newLines]);
    setTerminalInput('');
  };

  return (
    <section
      id="bento-section"
      style={{
        padding: '80px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        zIndex: 2,
        position: 'relative',
      }}
    >
      <div style={{ marginBottom: '40px', textAlign: 'left' }}>
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: 'var(--text-primary)',
            letterSpacing: '-1px',
          }}
        >
          FEATURES LAB
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            fontFamily: 'var(--font-mono)',
          }}
        >
          [VIBE_COORDINATION_GRID_LOADED] — DRAG CARDS TO REARRANGE
        </p>
      </div>

      <div
        ref={constraintsRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: '20px',
        }}
        className="bento-layout"
      >
        {/* Card 1: Interactive Terminal */}
        <motion.div
          drag
          dragConstraints={constraintsRef}
          whileDrag={{ scale: 1.02, zIndex: 10 }}
          onDragStart={() => playSound('hover')}
          className="card-funky terminal-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '320px',
            cursor: 'grab',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '10px',
              marginBottom: '15px',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Terminal size={18} color="var(--accent-primary)" />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                }}
              >
                INTERACTIVE_SHELL.sh
              </span>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#ff5f56',
                }}
              />
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#ffbd2e',
                }}
              />
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#27c93f',
                }}
              />
            </div>
          </div>

          <div
            style={{
              flexGrow: 1,
              background: 'rgba(0,0,0,0.4)',
              borderRadius: '6px',
              padding: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              textAlign: 'left',
              overflowY: 'auto',
              maxHeight: '200px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)',
            }}
          >
            {terminalHistory.map((line, idx) => {
              let color = 'var(--text-primary)';
              if (line.type === 'input') color = 'var(--accent-secondary)';
              if (line.type === 'error') color = '#ff3366';
              if (line.type === 'success') color = 'var(--accent-primary)';
              return (
                <div key={idx} style={{ color }}>
                  {line.text}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleCommand}
            style={{ display: 'flex', marginTop: '12px', gap: '8px' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent-secondary)',
              }}
            >
              guest$
            </span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="type help..."
              style={{
                flexGrow: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            />
          </form>
        </motion.div>

        {/* Card 2: Mouse Tracker */}
        <motion.div
          drag
          dragConstraints={constraintsRef}
          whileDrag={{ scale: 1.05, zIndex: 10 }}
          onDragStart={() => playSound('hover')}
          className="card-funky"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            cursor: 'grab',
          }}
        >
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <Compass size={20} color="var(--accent-secondary)" />
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                textTransform: 'uppercase',
              }}
            >
              CURSOR_RADAR
            </h3>
          </div>
          <div
            style={{
              margin: '20px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div>
              <span style={{ color: 'var(--accent-primary)' }}>
                CLIENT_X:
              </span>{' '}
              {mouse.x}px
            </div>
            <div>
              <span style={{ color: 'var(--accent-primary)' }}>
                CLIENT_Y:
              </span>{' '}
              {mouse.y}px
            </div>
            <div>
              <span style={{ color: 'var(--accent-secondary)' }}>
                NORM_X:
              </span>{' '}
              {mouse.nX.toFixed(3)}
            </div>
            <div>
              <span style={{ color: 'var(--accent-secondary)' }}>
                NORM_Y:
              </span>{' '}
              {mouse.nY.toFixed(3)}
            </div>
          </div>
          <div
            style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            [FEEDING_DATA_TO_GL_SHADERS]
          </div>
        </motion.div>

        {/* Card 3: Live Stats Counter */}
        <motion.div
          drag
          dragConstraints={constraintsRef}
          whileDrag={{ scale: 1.05, zIndex: 10 }}
          onDragStart={() => playSound('hover')}
          className="card-funky"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            cursor: 'grab',
          }}
        >
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <Database size={20} color="var(--accent-tertiary)" />
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                textTransform: 'uppercase',
              }}
            >
              VIBE_LOGS
            </h3>
          </div>
          <div
            style={{
              margin: '20px 0',
              textAlign: 'left',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div
              style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: 'var(--accent-primary)',
              }}
            >
              {score}
            </div>
            <div
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              TOTAL_INTERACTIONS_SPAMMED
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.8rem',
              color: 'var(--accent-tertiary)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <CheckCircle2 size={12} />
            <span>SYNC_STATE: OK</span>
          </div>
        </motion.div>

        {/* Card 4: Spec Sheets */}
        <motion.div
          drag
          dragConstraints={constraintsRef}
          whileDrag={{ scale: 1.05, zIndex: 10 }}
          onDragStart={() => playSound('hover')}
          className="card-funky spec-card"
          style={{
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            cursor: 'grab',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '15px',
              }}
            >
              <Cpu size={20} color="var(--accent-primary)" />
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  textTransform: 'uppercase',
                }}
              >
                TECH_STACK.json
              </h3>
            </div>
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
              }}
            >
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>
                  Engine:
                </strong>{' '}
                Vite / React 19
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>
                  3D WebGL:
                </strong>{' '}
                Three.js / React Three Fiber
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>
                  Geometry:
                </strong>{' '}
                Orbit controls, custom shaders
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>
                  Animations:
                </strong>{' '}
                Framer Motion &amp; CSS custom timelines
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>
                  Styling:
                </strong>{' '}
                Vanilla CSS variables, data attributes
              </li>
            </ul>
          </div>
          <div style={{ marginTop: '20px', fontSize: '0.8rem', opacity: 0.6 }}>
            v1.0.0-production.build
          </div>
        </motion.div>
      </div>

      <style>
        {[
          '@media (min-width: 768px) {',
          '  .bento-layout { grid-template-columns: repeat(2, 1fr) !important; }',
          '  .terminal-card { grid-column: span 2 !important; }',
          '  .spec-card { grid-column: span 2 !important; }',
          '}',
          '@media (min-width: 992px) {',
          '  .bento-layout { grid-template-columns: repeat(4, 1fr) !important; }',
          '  .terminal-card { grid-column: span 2 !important; }',
          '  .spec-card { grid-column: span 2 !important; }',
          '}',
        ].join('\n')}
      </style>
    </section>
  );
};

