/**
 * Main Application Entry Point
 * Coordinates all modules and initializes the portfolio
 */

import { AnimationManager } from './modules/animations.js';
import { DepthIndicator } from './modules/depthIndicator.js';
import { ChatManager } from './modules/chat.js';
import { UIInteractions } from './modules/uiInteractions.js';

class PortfolioApp {
  constructor() {
    this.animations = new AnimationManager();
    this.depthIndicator = new DepthIndicator();
    this.chat = new ChatManager();
    this.uiInteractions = new UIInteractions();
  }

  /**
   * Initialize the entire application
   */
  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.start());
    } else {
      this.start();
    }
  }

  /**
   * Start all modules
   */
  start() {
    try {
      // Initialize animations (bubbles, fish, seaweed)
      this.animations.init();

      // Initialize depth indicator
      this.depthIndicator.init();

      // Initialize chat functionality
      this.chat.init();

      // Initialize UI interactions (skill tree, modals, navigation)
      this.uiInteractions.init();

      console.log('Portfolio initialized successfully! 🤿');
    } catch (error) {
      console.error('Error initializing portfolio:', error);
    }
  }
}

// Create and initialize the application
const app = new PortfolioApp();
app.init();
