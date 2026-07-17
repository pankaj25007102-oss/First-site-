import React from 'react';
import { VibeProvider } from './context/VibeContext';
import { SceneContainer } from './components/canvas/SceneContainer';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VibeSelector } from './components/VibeSelector';
import { BentoGrid } from './components/BentoGrid';
import { IdentityCard } from './components/IdentityCard';
import { Footer } from './components/Footer';
import './App.css';

const AppContent: React.FC = () => {
  return (
    <>
      {/* Dynamic graphic backgrounds and filters */}
      <div className="gradient-bg" />
      <div className="crt-overlay" />
      <div className="acid-grid" />

      {/* Interactive 3D Canvas Background */}
      <SceneContainer />

      {/* Main Content Layout */}
      <Navbar />
      <Hero />
      <VibeSelector />
      <BentoGrid />
      <IdentityCard />
      <Footer />
    </>
  );
};

function App() {
  return (
    <VibeProvider>
      <AppContent />
    </VibeProvider>
  );
}

export default App;
