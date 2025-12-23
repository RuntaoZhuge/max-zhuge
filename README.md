# Max's Underwater Portfolio - Modular Architecture

This portfolio has been refactored into a clean, modular structure following modern web development best practices.

## Project Structure

```
website/
├── index.html              # Main HTML file (clean, references external resources)
├── css/
│   └── style.css          # All styles (extracted from inline CSS)
├── js/
│   ├── app.js             # Main entry point - coordinates all modules
│   └── modules/
│       ├── animations.js      # Handles bubbles, fish, and seaweed animations
│       ├── depthIndicator.js  # Manages depth tracking and mini diver
│       ├── chat.js            # Interactive AI chatbot functionality
│       └── uiInteractions.js  # Skill trees, modals, navigation
├── portfolio.html          # Original monolithic file (preserved for reference)
└── README.md              # This file
```

## Features

### Modular JavaScript Architecture
- **ES6 Modules**: Code is split into logical, reusable modules
- **Class-based**: Each module uses ES6 classes for better organization
- **Separation of Concerns**: Each module handles one specific feature
- **Easy to Maintain**: Changes to one feature won't affect others

### Module Overview

#### 1. **animations.js**
Manages all underwater animations:
- Bubble generation and movement
- Multiple fish types with weighted spawning
- Seaweed decorations
- SVG-based pixel art fish

#### 2. **depthIndicator.js**
Controls the depth tracking system:
- Mini diver that follows scroll position
- Depth meter (0-200m)
- Zone indicators (Surface, Sunlight, Twilight, Midnight, Abyss)
- Bubble trail effects

#### 3. **chat.js**
Handles the interactive chat system:
- AI-powered responses (with fallback)
- Conversation history
- Typing indicators
- Quick action buttons
- Intro overlay management

#### 4. **uiInteractions.js**
Manages UI interactions:
- Skill tree expand/collapse
- Modal windows for experience details
- Smooth scroll navigation
- Interactive hover effects

#### 5. **app.js**
Main coordinator:
- Initializes all modules
- Handles application startup
- Provides centralized error handling

## How to Use

### Running Locally

1. Simply open `index.html` in a modern web browser
2. For best results, use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js (with http-server)
   npx http-server
   ```
3. Navigate to `http://localhost:8000`

### Browser Requirements

- Modern browser with ES6 module support
- JavaScript enabled
- CSS3 support for animations

## Development Best Practices

### Code Organization
- ✅ Modular architecture
- ✅ ES6 classes and modules
- ✅ Clear separation of concerns
- ✅ Descriptive function and variable names
- ✅ JSDoc-style comments

### CSS
- ✅ CSS custom properties (variables) for theming
- ✅ BEM-like naming conventions
- ✅ Responsive design with media queries
- ✅ Organized by component

### HTML
- ✅ Semantic HTML5
- ✅ Accessibility features
- ✅ SEO-friendly structure
- ✅ External resource loading

## Customization

### Changing Colors
Edit the CSS custom properties in `css/style.css`:
```css
:root {
  --deep-ocean: #0a1628;
  --coral-pink: #ff6b9d;
  /* ... etc */
}
```

### Adding New Fish
Add fish definitions in `js/modules/animations.js`:
```javascript
initializeFishTypes() {
  return [
    {
      svg: `<svg>...</svg>`,
      size: [width, height],
      speed: [min, max],
      depth: [min, max],
      weight: probability
    },
    // Add new fish here
  ];
}
```

### Modifying Chat Responses
Update fallback responses in `js/modules/chat.js`:
```javascript
this.fallbackResponses = {
  'about': "Your custom response...",
  // Add more responses
};
```

## Performance Optimizations

- Throttled scroll events using `requestAnimationFrame`
- Lazy fish spawning (spawns over time, not all at once)
- CSS animations for hardware acceleration
- Minimal DOM manipulation
- Event delegation where possible

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Future Enhancements

Potential improvements:
- [ ] Add unit tests for modules
- [ ] Implement lazy loading for images
- [ ] Add build process (webpack/vite)
- [ ] TypeScript migration
- [ ] Progressive Web App features
- [ ] Internationalization (i18n)

## License

Personal portfolio project - Max Zhuge

## Contact

- Email: zhugeruntao@gmail.com
- LinkedIn: linkedin.com/in/max-zhuge
- GitHub: github.com/RuntaoZhuge
