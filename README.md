# 🌊 ShoreSquad3

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

## Overview

ShoreSquad3 is a modern web application designed to mobilize young people for beach cleanups. It combines interactive mapping, real-time weather tracking, and social features to make eco-action fun and connected.

## Features

✅ **Interactive Map** - Find beach cleanup events near you with Leaflet.js  
✅ **Weather Tracking** - Check beach conditions before you go  
✅ **Event Management** - Browse and join upcoming cleanup events  
✅ **Social Features** - Invite friends and build your cleanup crew  
✅ **Mobile-First Design** - Optimized for on-the-go access  
✅ **Accessibility** - WCAG 2.1 AA compliant  
✅ **Progressive Enhancement** - Works without JavaScript

## Brand Identity

### Color Palette
- **Ocean Teal** (#00A6B8) - Primary brand color
- **Sunset Orange** (#FFB344) - Call-to-action color
- **Eco Green** (#2ECC71) - Success states
- **Deep Navy** (#2C3E50) - Text and headers
- **Clean Sand** (#F8F9FA) - Backgrounds

### Design Principles
- Mobile-first responsive design
- Touch-friendly interface (44px+ touch targets)
- High contrast for readability
- Progressive disclosure of information
- Smooth animations and micro-interactions

## Technology Stack

- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+)** - Vanilla JS with modern APIs
- **Leaflet.js** - Interactive mapping library
- **OpenStreetMap** - Map tiles and data

### JavaScript Features
- Geolocation API for location detection
- Intersection Observer for scroll animations
- Web Share API for social sharing
- Local Storage for user preferences
- Service Worker ready for offline support

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Live Server extension for VS Code (or similar)

### Installation

1. Clone or download the repository
2. Open the project folder in VS Code
3. Right-click on `index.html` and select "Open with Live Server"
4. The app will open at `http://localhost:5500`

### Project Structure

```
ShoreSquad3/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles and design system
├── js/
│   └── app.js          # Application logic and interactivity
├── .vscode/
│   └── settings.json   # Live Server configuration
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Usage

### Viewing Events
Navigate to the Events section to see upcoming beach cleanups. Click "Join This Cleanup" to RSVP.

### Checking Weather
Click "Get My Location Weather" to see current conditions for your area. The app will request location permissions.

### Interactive Map
Explore beach cleanup locations on the map. Click markers for event details and to join events.

### Inviting Friends
Use the "Invite Friends" button to share the app via the Web Share API or copy the link.

## UX Design Principles

1. **Mobile-First** - Designed for smartphone users on-the-go
2. **Accessibility** - Keyboard navigation, screen reader support, semantic HTML
3. **Progressive Enhancement** - Core features work without JavaScript
4. **Performance** - Fast loading (<3s), optimized assets
5. **Visual Hierarchy** - Clear CTAs, scannable content
6. **Micro-interactions** - Feedback on all user actions

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Development

### Live Server Configuration
The project includes VS Code Live Server settings for optimal development:
- Port: 5500
- Auto-reload on file changes
- Custom browser launch

### Git Workflow
The repository is initialized with:
- `.gitignore` for node_modules, .DS_Store, and common temp files
- Initial commit with all core files
- Ready for remote repository connection

## Future Enhancements

- [ ] Real weather API integration (OpenWeatherMap)
- [ ] User authentication and profiles
- [ ] Event creation interface
- [ ] Photo uploads from cleanups
- [ ] Gamification (points, badges, leaderboards)
- [ ] Push notifications for nearby events
- [ ] Native mobile app (PWA conversion)
- [ ] Backend API for data persistence

## Why It Matters

ShoreSquad creates value by:
- **Protecting Marine Life** - Every piece removed saves ecosystems
- **Fighting Climate Change** - Reducing plastic pollution
- **Building Community** - Connecting eco-conscious individuals
- **Making Impact Fun** - Gamifying environmental action

## Contributing

This is an educational project. Feel free to fork and enhance!

## License

Educational use - Feel free to use and modify for learning purposes.

## Contact

Part of C240 AI Essentials and Innovations course materials.

---

**Made with 🌊 for a cleaner future**
