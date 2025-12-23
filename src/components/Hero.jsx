import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="diver-sprite">
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          {/* Helmet */}
          <rect x="10" y="4" width="12" height="12" fill="#ffd93d"/>
          <rect x="12" y="6" width="8" height="6" fill="#6ec6ff"/>
          <rect x="12" y="6" width="2" height="2" fill="#fff"/>
          {/* Body */}
          <rect x="11" y="16" width="10" height="8" fill="#ff6b9d"/>
          {/* Arms */}
          <rect x="7" y="16" width="4" height="6" fill="#ff6b9d"/>
          <rect x="21" y="16" width="4" height="6" fill="#ff6b9d"/>
          {/* Hands */}
          <rect x="6" y="20" width="3" height="3" fill="#ffd93d"/>
          <rect x="23" y="20" width="3" height="3" fill="#ffd93d"/>
          {/* Legs */}
          <rect x="11" y="24" width="4" height="4" fill="#1a4a6e"/>
          <rect x="17" y="24" width="4" height="4" fill="#1a4a6e"/>
          {/* Flippers */}
          <rect x="9" y="28" width="6" height="2" fill="#2d7d9a"/>
          <rect x="17" y="28" width="6" height="2" fill="#2d7d9a"/>
          {/* Tank */}
          <rect x="13" y="14" width="6" height="10" fill="#7fdbda"/>
          <rect x="14" y="13" width="4" height="2" fill="#5ab5b4"/>
          {/* Bubbles from tank */}
          <rect x="18" y="10" width="2" height="2" fill="rgba(127,219,218,0.6)"/>
          <rect x="21" y="7" width="2" height="2" fill="rgba(127,219,218,0.4)"/>
          <rect x="20" y="3" width="2" height="2" fill="rgba(127,219,218,0.3)"/>
        </svg>
      </div>

      <h1>{personalInfo.name}</h1>
      <p className="subtitle">{personalInfo.title}</p>
      <p className="tagline">{personalInfo.tagline}</p>
    </section>
  );
}
