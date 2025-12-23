import { useEffect, useRef } from 'react';

export default function Bubbles() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const count = 20;
    const container = containerRef.current;

    for (let i = 0; i < count; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'bubble';

      const size = Math.random() * 15 + 5;
      bubble.style.width = size + 'px';
      bubble.style.height = size + 'px';
      bubble.style.left = Math.random() * 100 + '%';
      bubble.style.setProperty('--drift', (Math.random() - 0.5) * 100);
      bubble.style.animationDuration = (Math.random() * 10 + 8) + 's';
      bubble.style.animationDelay = (Math.random() * 10) + 's';

      container.appendChild(bubble);
    }

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return <div className="bubbles" ref={containerRef}></div>;
}
