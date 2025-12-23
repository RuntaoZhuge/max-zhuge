import { useEffect, useRef } from 'react';
import { fishTypes } from '../data/fishData';

export default function Fish() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create weighted fish array for random selection
    const weightedFish = [];
    fishTypes.forEach((fish, index) => {
      for (let i = 0; i < fish.weight; i++) {
        weightedFish.push(index);
      }
    });

    const spawnFish = () => {
      if (!containerRef.current) return;

      const fishIndex = weightedFish[Math.floor(Math.random() * weightedFish.length)];
      const fishType = fishTypes[fishIndex];

      const fish = document.createElement('div');
      fish.className = 'fish pixel-fish';

      const goingLeft = Math.random() > 0.5;
      fish.classList.add(goingLeft ? 'left' : 'right');

      fish.innerHTML = fishType.svg;

      const sizeMultiplier = 0.8 + Math.random() * 0.4;
      const width = fishType.size[0] * sizeMultiplier;
      const height = fishType.size[1] * sizeMultiplier;
      fish.style.width = width + 'px';
      fish.style.height = height + 'px';

      const depthRange = fishType.depth;
      fish.style.top = (depthRange[0] + Math.random() * (depthRange[1] - depthRange[0])) + '%';

      const speedRange = fishType.speed;
      const duration = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
      fish.style.animationDuration = duration + 's';

      const depth = parseFloat(fish.style.top);
      fish.style.opacity = 0.5 + (1 - depth / 100) * 0.4;

      containerRef.current.appendChild(fish);

      fish.addEventListener('animationend', () => fish.remove());
    };

    // Initial fish
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnFish(), i * 3000);
    }

    // Spawn new fish periodically
    const interval = setInterval(() => spawnFish(), 8000);

    return () => {
      clearInterval(interval);
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return <div className="fish-container" ref={containerRef}></div>;
}
