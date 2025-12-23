import { useEffect, useState } from 'react';

export default function DepthIndicator() {
  const [depth, setDepth] = useState(0);
  const [zone, setZone] = useState('SURFACE');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      const maxDepth = 200;
      const calculatedDepth = Math.round((scrollPercent / 100) * maxDepth);
      setDepth(calculatedDepth);

      // Update zone based on depth
      if (calculatedDepth < 50) setZone('SURFACE');
      else if (calculatedDepth < 100) setZone('SHALLOW WATERS');
      else if (calculatedDepth < 150) setZone('TWILIGHT ZONE');
      else setZone('DEEP OCEAN');
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="depth-indicator">
      <div className="depth-display">
        <span id="depth-value">{depth}m</span>
      </div>
      <div className="depth-track">
        <div className="depth-markers">
          <div className="depth-mark"><span>0m</span></div>
          <div className="depth-mark"><span>50m</span></div>
          <div className="depth-mark"><span>100m</span></div>
          <div className="depth-mark"><span>150m</span></div>
          <div className="depth-mark"><span>200m</span></div>
        </div>
        <div className="mini-diver" style={{ top: `${depth / 2}%` }}>
          <svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
            <rect x="7" y="0" width="5" height="2" fill="#2d7d9a"/>
            <rect x="16" y="0" width="5" height="2" fill="#2d7d9a"/>
            <rect x="8" y="2" width="4" height="4" fill="#1a4a6e"/>
            <rect x="16" y="2" width="4" height="4" fill="#1a4a6e"/>
            <rect x="9" y="6" width="10" height="8" fill="#ff6b9d"/>
            <rect x="11" y="5" width="6" height="8" fill="#7fdbda"/>
            <rect x="12" y="4" width="4" height="2" fill="#5ab5b4"/>
            <rect x="5" y="8" width="4" height="5" fill="#ff6b9d"/>
            <rect x="19" y="8" width="4" height="5" fill="#ff6b9d"/>
            <rect x="4" y="12" width="3" height="3" fill="#ffd93d"/>
            <rect x="21" y="12" width="3" height="3" fill="#ffd93d"/>
            <rect x="9" y="14" width="10" height="10" fill="#ffd93d"/>
            <rect x="11" y="17" width="6" height="5" fill="#6ec6ff"/>
            <rect x="11" y="17" width="2" height="2" fill="#fff"/>
            <rect x="5" y="6" width="2" height="2" fill="rgba(127,219,218,0.7)"/>
            <rect x="21" y="4" width="2" height="2" fill="rgba(127,219,218,0.5)"/>
            <rect x="3" y="2" width="2" height="2" fill="rgba(127,219,218,0.4)"/>
          </svg>
        </div>
      </div>
      <div className="zone-label">{zone}</div>
    </div>
  );
}
