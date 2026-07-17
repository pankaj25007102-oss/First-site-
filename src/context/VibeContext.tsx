import React, { createContext, useContext, useState, useEffect } from 'react';

export type VibeType = 'cyber' | 'acid' | 'retro' | 'joy';

export interface VibeConfig {
  id: VibeType;
  name: string;
  slogan: string;
  meshColor: string;
  meshSpeed: number;
  meshNoise: number;
  meshWireframe: boolean;
  buttonLabel: string;
}

const VIBE_CONFIGS: Record<VibeType, VibeConfig> = {
  cyber: {
    id: 'cyber',
    name: 'Cyber Neon',
    slogan: 'GLITCH IN THE MATRIX // HACK THE SYSTEM',
    meshColor: '#ff007f', // Hot Pink
    meshSpeed: 2.5,
    meshNoise: 1.2,
    meshWireframe: true,
    buttonLabel: 'Cyber Mode Activated',
  },
  acid: {
    id: 'acid',
    name: 'Acid Lime',
    slogan: 'LIQUID SLIME & ORGANIC ACIDS',
    meshColor: '#39ff14', // Lime Green
    meshSpeed: 1.2,
    meshNoise: 0.6,
    meshWireframe: false,
    buttonLabel: 'Slime Mode Activated',
  },
  retro: {
    id: 'retro',
    name: 'Retro Y2K',
    slogan: 'DIAL-UP INTERNET & FLOPPY DISKS',
    meshColor: '#00ffff', // Electric Cyan
    meshSpeed: 0.6,
    meshNoise: 0.3,
    meshWireframe: false,
    buttonLabel: 'Vapor Mode Activated',
  },
  joy: {
    id: 'joy',
    name: 'Bubblegum Joy',
    slogan: 'SEROTONIN OVERFLOW // MAX ENERGY',
    meshColor: '#ffea00', // Bright Yellow
    meshSpeed: 3.5,
    meshNoise: 2.0,
    meshWireframe: false,
    buttonLabel: 'Joy Mode Activated',
  },
};

interface VibeContextType {
  activeVibe: VibeType;
  setVibe: (vibe: VibeType) => void;
  config: VibeConfig;
  score: number;
  incrementScore: () => void;
}

const VibeContext = createContext<VibeContextType | undefined>(undefined);

export const VibeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeVibe, setActiveVibe] = useState<VibeType>('cyber');
  const [score, setScore] = useState<number>(0);

  const setVibe = (vibe: VibeType) => {
    setActiveVibe(vibe);
  };

  const incrementScore = () => {
    setScore((prev) => prev + 1);
  };

  useEffect(() => {
    // Set theme attribute on root element for CSS selectors
    document.documentElement.setAttribute('data-vibe', activeVibe);
  }, [activeVibe]);

  return (
    <VibeContext.Provider
      value={{
        activeVibe,
        setVibe,
        config: VIBE_CONFIGS[activeVibe],
        score,
        incrementScore,
      }}
    >
      {children}
    </VibeContext.Provider>
  );
};

export const useVibe = () => {
  const context = useContext(VibeContext);
  if (!context) {
    throw new Error('useVibe must be used within a VibeProvider');
  }
  return context;
};
