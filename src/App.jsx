import { useState } from 'react';
import IntroOverlay from './components/IntroOverlay';
import Hero from './components/Hero';
import About from './components/About';
import StatsBar from './components/StatsBar';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import DepthIndicator from './components/DepthIndicator';
import Bubbles from './components/Bubbles';
import Fish from './components/Fish';
import Seaweed from './components/Seaweed';
import FloatingChat from './components/FloatingChat';
import './App.css';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleExplore = () => {
    setShowIntro(false);
  };

  return (
    <div className="app">
      {showIntro && <IntroOverlay onExplore={handleExplore} />}

      <div className="light-rays"></div>
      <DepthIndicator />
      <Bubbles />
      <Fish />
      <Seaweed />

      <Navigation />

      <main>
        <Hero />
        <About />
        <StatsBar />
        <Skills />
        <Timeline />
        <Contact />
      </main>

      <Footer />

      {/* Floating chat button - only visible after leaving intro */}
      {!showIntro && <FloatingChat />}

      <div className="treasure" onClick={(e) => e.target.textContent = e.target.textContent === '🎁' ? '✨' : '🎁'} title="Click me!">
        🎁
      </div>
    </div>
  );
}

export default App;
