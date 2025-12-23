import { useState, useEffect } from 'react';
import ChatBox from './ChatBox';

export default function IntroOverlay({ onExplore }) {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    // Create intro bubbles
    const newBubbles = [];
    for (let i = 0; i < 15; i++) {
      newBubbles.push({
        id: i,
        size: Math.random() * 12 + 4,
        left: Math.random() * 100,
        drift: (Math.random() - 0.5) * 80,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5
      });
    }
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="intro-overlay">
      <div className="intro-rays"></div>
      <div className="intro-bubbles">
        {bubbles.map(bubble => (
          <div
            key={bubble.id}
            className="bubble"
            style={{
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              left: `${bubble.left}%`,
              '--drift': bubble.drift,
              animationDuration: `${bubble.duration}s`,
              animationDelay: `${bubble.delay}s`
            }}
          />
        ))}
      </div>

      <div className="intro-content">
        {/* Pixel art diver avatar */}
        <div className="intro-avatar">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="4" width="12" height="12" fill="#ffd93d"/>
            <rect x="12" y="6" width="8" height="6" fill="#6ec6ff"/>
            <rect x="12" y="6" width="2" height="2" fill="#fff"/>
            <rect x="11" y="16" width="10" height="8" fill="#ff6b9d"/>
            <rect x="7" y="16" width="4" height="6" fill="#ff6b9d"/>
            <rect x="21" y="16" width="4" height="6" fill="#ff6b9d"/>
            <rect x="5" y="14" width="3" height="3" fill="#ffd93d"/>
            <rect x="24" y="18" width="3" height="3" fill="#ffd93d"/>
            <rect x="11" y="24" width="4" height="4" fill="#1a4a6e"/>
            <rect x="17" y="24" width="4" height="4" fill="#1a4a6e"/>
            <rect x="9" y="28" width="6" height="2" fill="#2d7d9a"/>
            <rect x="17" y="28" width="6" height="2" fill="#2d7d9a"/>
            <rect x="13" y="14" width="6" height="10" fill="#7fdbda"/>
            <rect x="14" y="13" width="4" height="2" fill="#5ab5b4"/>
          </svg>
        </div>

        <h1 className="intro-title">WELCOME TO THE DEPTHS</h1>
        <p className="intro-subtitle">Chat with Max or dive straight in!</p>

        <ChatBox />

        <div className="intro-actions">
          <button className="explore-btn" onClick={onExplore}>
            🤿 DIVE INTO PORTFOLIO
          </button>
        </div>
      </div>
    </div>
  );
}
