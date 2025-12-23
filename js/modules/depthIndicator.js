/**
 * Depth Indicator Module
 * Manages the depth tracking and mini diver animation based on scroll position
 */

export class DepthIndicator {
  constructor() {
    this.miniDiver = document.getElementById('mini-diver');
    this.depthValue = document.getElementById('depth-value');
    this.zoneLabel = document.getElementById('zone-label');
    this.depthTrack = document.querySelector('.depth-track');
    this.lastScrollY = 0;
    this.bubbleTimeout = null;
    this.ticking = false;

    this.zones = [
      { maxPercent: 15, name: 'SURFACE', color: '#7fdbda' },
      { maxPercent: 35, name: 'SUNLIGHT', color: '#2d7d9a' },
      { maxPercent: 55, name: 'TWILIGHT', color: '#1a4a6e' },
      { maxPercent: 75, name: 'MIDNIGHT', color: '#0f2847' },
      { maxPercent: 100, name: 'ABYSS', color: '#ff6b9d' }
    ];
  }

  /**
   * Initialize depth indicator
   */
  init() {
    if (!this.miniDiver || !this.depthValue || !this.zoneLabel || !this.depthTrack) {
      console.warn('Depth indicator elements not found');
      return;
    }

    this.setupScrollListener();
    this.update();
  }

  /**
   * Create bubble trail for diver
   */
  createDiverBubble(top) {
    const bubble = document.createElement('div');
    bubble.className = 'diver-bubble';
    bubble.style.top = (top - 10) + 'px';
    this.depthTrack.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1000);
  }

  /**
   * Update depth indicator position and values
   */
  update() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.min((window.scrollY / scrollHeight) * 100, 100);
    const trackHeight = this.depthTrack.offsetHeight;

    // Update diver position
    const diverTop = (scrollPercent / 100) * (trackHeight - 28);
    this.miniDiver.style.top = diverTop + 'px';

    // Update depth display (max 200m)
    const depth = Math.round(scrollPercent * 2);
    this.depthValue.textContent = depth + 'm';

    // Create bubbles when scrolling down
    if (window.scrollY > this.lastScrollY) {
      this.miniDiver.classList.add('diving');
      setTimeout(() => this.miniDiver.classList.remove('diving'), 300);
      if (!this.bubbleTimeout) {
        this.createDiverBubble(diverTop);
        this.bubbleTimeout = setTimeout(() => {
          this.bubbleTimeout = null;
        }, 150);
      }
    }
    this.lastScrollY = window.scrollY;

    // Update zone label
    for (const zone of this.zones) {
      if (scrollPercent <= zone.maxPercent) {
        this.zoneLabel.textContent = zone.name;
        this.zoneLabel.style.color = zone.color;
        break;
      }
    }
  }

  /**
   * Setup throttled scroll listener
   */
  setupScrollListener() {
    window.addEventListener('scroll', () => {
      if (!this.ticking) {
        window.requestAnimationFrame(() => {
          this.update();
          this.ticking = false;
        });
        this.ticking = true;
      }
    });
  }
}
