import { useEffect, useRef } from 'react';

export default function Seaweed() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const count = 15;
    const container = containerRef.current;

    for (let i = 0; i < count; i++) {
      const seaweed = document.createElement('div');
      seaweed.className = 'seaweed';

      const height = Math.random() * 100 + 50;
      seaweed.style.height = height + 'px';
      seaweed.style.left = (i / count * 100) + '%';
      seaweed.style.animationDelay = (Math.random() * 2) + 's';
      seaweed.style.animationDuration = (Math.random() * 2 + 2) + 's';

      container.appendChild(seaweed);
    }

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return <div className="seaweed-container" ref={containerRef}></div>;
}
