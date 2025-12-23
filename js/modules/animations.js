/**
 * Animation Module
 * Handles all underwater animations including bubbles, fish, and seaweed
 */

export class AnimationManager {
  constructor() {
    this.fishTypes = this.initializeFishTypes();
    this.weightedFish = this.createWeightedFish();
  }

  /**
   * Initialize all animations
   */
  init() {
    this.createBubbles();
    this.createFish();
    this.createSeaweed();
  }

  /**
   * Create bubble animations
   */
  createBubbles() {
    const container = document.getElementById('bubbles');
    if (!container) return;

    const count = 20;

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
  }

  /**
   * Initialize fish type definitions
   */
  initializeFishTypes() {
    return [
      // Regular small fish (blue)
      {
        svg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="4" width="12" height="8" fill="#4ecdc4"/>
          <rect x="4" y="6" width="2" height="4" fill="#4ecdc4"/>
          <rect x="0" y="4" width="4" height="2" fill="#4ecdc4"/>
          <rect x="0" y="10" width="4" height="2" fill="#4ecdc4"/>
          <rect x="18" y="6" width="4" height="4" fill="#4ecdc4"/>
          <rect x="22" y="4" width="2" height="2" fill="#4ecdc4"/>
          <rect x="22" y="10" width="2" height="2" fill="#4ecdc4"/>
          <rect x="16" y="8" width="2" height="2" fill="#1a1a2e"/>
          <rect x="8" y="0" width="6" height="2" fill="#3ba99c"/>
          <rect x="8" y="14" width="6" height="2" fill="#3ba99c"/>
        </svg>`,
        size: [40, 28],
        speed: [12, 20],
        depth: [20, 80],
        weight: 5
      },
      // Tropical fish (orange/yellow)
      {
        svg: `<svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="5" width="12" height="8" fill="#ff9f43"/>
          <rect x="4" y="7" width="2" height="4" fill="#ff9f43"/>
          <rect x="0" y="3" width="4" height="4" fill="#ff6b9d"/>
          <rect x="0" y="11" width="4" height="4" fill="#ff6b9d"/>
          <rect x="18" y="7" width="4" height="4" fill="#ff9f43"/>
          <rect x="22" y="5" width="2" height="2" fill="#ff9f43"/>
          <rect x="22" y="11" width="2" height="2" fill="#ff9f43"/>
          <rect x="16" y="9" width="2" height="2" fill="#1a1a2e"/>
          <rect x="8" y="1" width="2" height="4" fill="#ff6b9d"/>
          <rect x="12" y="0" width="2" height="3" fill="#ff6b9d"/>
          <rect x="8" y="13" width="2" height="4" fill="#ff6b9d"/>
          <rect x="12" y="15" width="2" height="3" fill="#ff6b9d"/>
        </svg>`,
        size: [44, 32],
        speed: [14, 22],
        depth: [15, 60],
        weight: 4
      },
      // Pufferfish
      {
        svg: `<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="12" height="12" fill="#f8e3a3"/>
          <rect x="2" y="6" width="2" height="8" fill="#f8e3a3"/>
          <rect x="16" y="6" width="2" height="8" fill="#f8e3a3"/>
          <rect x="6" y="2" width="8" height="2" fill="#f8e3a3"/>
          <rect x="6" y="16" width="8" height="2" fill="#f8e3a3"/>
          <rect x="0" y="8" width="4" height="4" fill="#d4c78a"/>
          <rect x="14" y="10" width="2" height="2" fill="#1a1a2e"/>
          <rect x="6" y="0" width="2" height="2" fill="#d4c78a"/>
          <rect x="12" y="0" width="2" height="2" fill="#d4c78a"/>
          <rect x="6" y="18" width="2" height="2" fill="#d4c78a"/>
          <rect x="12" y="18" width="2" height="2" fill="#d4c78a"/>
        </svg>`,
        size: [36, 36],
        speed: [18, 28],
        depth: [30, 70],
        weight: 2
      },
      // Shark
      {
        svg: `<svg viewBox="0 0 48 20" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="32" height="6" fill="#5a6988"/>
          <rect x="4" y="10" width="4" height="4" fill="#5a6988"/>
          <rect x="0" y="8" width="4" height="2" fill="#5a6988"/>
          <rect x="0" y="14" width="4" height="2" fill="#5a6988"/>
          <rect x="40" y="8" width="6" height="6" fill="#5a6988"/>
          <rect x="46" y="10" width="2" height="2" fill="#5a6988"/>
          <rect x="20" y="2" width="4" height="6" fill="#5a6988"/>
          <rect x="22" y="0" width="2" height="2" fill="#5a6988"/>
          <rect x="24" y="14" width="8" height="4" fill="#5a6988"/>
          <rect x="30" y="18" width="4" height="2" fill="#5a6988"/>
          <rect x="8" y="10" width="30" height="2" fill="#7a8ba8"/>
          <rect x="40" y="10" width="2" height="2" fill="#1a1a2e"/>
          <rect x="36" y="10" width="4" height="2" fill="#fff" fill-opacity="0.3"/>
          <rect x="34" y="12" width="2" height="2" fill="#fff" fill-opacity="0.3"/>
        </svg>`,
        size: [80, 36],
        speed: [8, 14],
        depth: [40, 85],
        weight: 1
      },
      // Add remaining fish types as needed...
    ];
  }

  /**
   * Create weighted fish array for random selection
   */
  createWeightedFish() {
    const weighted = [];
    this.fishTypes.forEach((fish, index) => {
      for (let i = 0; i < fish.weight; i++) {
        weighted.push(index);
      }
    });
    return weighted;
  }

  /**
   * Spawn a single fish
   */
  spawnFish(container) {
    const fishIndex = this.weightedFish[Math.floor(Math.random() * this.weightedFish.length)];
    const fishType = this.fishTypes[fishIndex];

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

    container.appendChild(fish);

    fish.addEventListener('animationend', () => fish.remove());
  }

  /**
   * Create and manage fish animations
   */
  createFish() {
    const container = document.getElementById('fish');
    if (!container) return;

    // Initial fish
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.spawnFish(container), i * 3000);
    }

    // Spawn new fish periodically
    setInterval(() => this.spawnFish(container), 8000);
  }

  /**
   * Create seaweed decorations
   */
  createSeaweed() {
    const container = document.getElementById('seaweed');
    if (!container) return;

    const count = 15;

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
  }
}
