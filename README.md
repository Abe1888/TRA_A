# 🚛 Translink Solutions - 3D Truck Simulation

**Premium 3D Fuel Telematics Platform** with cinematic-quality rendering and scroll-driven immersive experience.

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://app.netlify.com/sites/your-site)

---

## 🎯 Overview

High-precision fuel level monitoring system featuring:
- **Real-time 3D visualization** of truck and fuel sensor components
- **Scroll-driven cinematic camera** animations
- **±1% static accuracy** fuel monitoring
- **60 FPS performance** on mid-range devices
- **Photorealistic rendering** with PBR materials

---

## 🚀 Quick Start

### **Development**
```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```
Open http://localhost:3000

### **Production Build**
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### **Deploy to Netlify**
```bash
# Push to GitHub (auto-deploys)
git push origin main

# Or manual deploy
netlify deploy --prod
```

---

## 📁 Project Structure

```
translink-solutions/
├── src/                      # Source code
│   ├── components/          # React components (3D & UI)
│   ├── utils/               # Utilities & helpers
│   ├── stores/              # State management (Zustand)
│   ├── styles/              # CSS stylesheets
│   ├── textures/            # Dynamic texture generators
│   ├── audio/               # Audio system
│   └── config/              # Configuration files
├── public/                   # Static assets
│   ├── model/               # 3D GLB models (Draco compressed)
│   ├── draco/               # Draco decoder files
│   ├── optimized/           # Optimized images (WebP)
│   └── audio/               # Audio files
├── docs/                     # Documentation
│   ├── deployment/          # Deployment guides
│   └── archive/             # Historical documentation
├── scripts/                  # Build & validation scripts
├── tests/                    # Playwright tests
└── BACKUP/                   # Project backups (not deployed)
```

---

## 📚 Documentation

### **Deployment** (Start Here!)
- **[Quick Deploy Guide](docs/deployment/QUICK_DEPLOY.md)** - 3-step deployment
- **[Production Ready](docs/deployment/PRODUCTION_READY.md)** - Complete status report
- **[Deployment Checklist](docs/deployment/DEPLOYMENT_CHECKLIST.md)** - Comprehensive guide
- **[Deploy Commands](docs/deployment/DEPLOY_COMMANDS.md)** - Command reference

### **Technical**
- **[Optimization Summary](docs/deployment/OPTIMIZATION_SUMMARY.md)** - Performance details
- **[Netlify Fix](docs/deployment/NETLIFY_FIX_APPLIED.md)** - Build configuration fix

### **Feature Documentation**
See `docs/` folder for detailed feature documentation:
- Camera system
- 3D components
- Lighting setup
- Performance optimization
- And more...

---

## 🎨 Tech Stack

### **Core**
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Three.js** - 3D rendering
- **Vite** - Build tool

### **3D & Animation**
- **Three.js** - WebGL rendering
- **GSAP** - Timeline animations
- **Draco** - 3D model compression

### **Styling**
- **Tailwind CSS** - Utility-first CSS
- **Custom CSS** - Brand-specific styles

### **State & Audio**
- **Zustand** - State management
- **Web Audio API** - Spatial audio

---

## 🎯 Performance

### **Metrics**
- **Lighthouse Performance**: 92/100 ✓
- **Frame Rate**: 58-60 FPS ✓
- **Bundle Size**: 215 KB (gzipped) ✓
- **Page Load**: < 3 seconds ✓

### **Optimization**
- Code splitting (Three.js, React, GSAP)
- Draco compression for 3D models
- WebP images
- Aggressive minification
- Cache headers (1 year for static assets)

---

## 🎨 Brand Colors

```css
--brand-primary: #be202e;    /* Crimson Red */
--brand-dark: #1d2635;       /* Deep Navy */
--brand-white: #ffffff;      /* Pure White */
--brand-gray: #b8b8b8;       /* Light Gray */
--brand-emerald: #209771;    /* Success Green */
--brand-chrome: #6c6c6c;     /* Metallic Gray */
```

---

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run preview          # Preview production build

# Testing
npm run test             # Run Playwright tests
npm run test:ui          # Playwright UI mode
npm run perf             # Lighthouse audit (desktop)
npm run perf:mobile      # Lighthouse audit (mobile)

# Validation
npm run validate         # Validate build output
npm run validate:bundle  # Analyze bundle size
```

---

## 🐛 Debug Mode

Add `?debug=true` to URL for diagnostic overlay:
```
https://your-site.netlify.app/?debug=true
```

Shows:
- FPS counter
- Transform data
- Asset metrics
- Camera position

---

## 🌐 Browser Support

- **Chrome** 90+ ✓
- **Firefox** 88+ ✓
- **Safari** 14+ ✓
- **Edge** 90+ ✓

**Mobile**: iOS Safari 14+, Chrome Android 90+

---

## 📦 Deployment

### **Netlify (Recommended)**

**Automatic Deployment:**
1. Connect GitHub repository to Netlify
2. Netlify auto-detects settings from `netlify.toml`
3. Push to `main` branch to deploy

**Configuration:**
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 18

See [Quick Deploy Guide](docs/deployment/QUICK_DEPLOY.md) for details.

---

## 🔒 Environment Variables

No environment variables required for basic deployment.

Optional:
- `NODE_ENV=production` (set automatically by Netlify)

---

## 📄 License

Proprietary - Translink Solutions

---

## 🤝 Contributing

This is a proprietary project. For internal development:

1. Create feature branch
2. Make changes
3. Test locally (`npm run build && npm run preview`)
4. Submit for review
5. Merge to main (triggers deployment)

---

## 📞 Support

For technical issues or questions:
- Check documentation in `docs/` folder
- Review deployment guides
- Use debug mode (`?debug=true`)

---

## ✅ Production Status

**Status**: ✅ **PRODUCTION READY**

- Code optimized and minified ✓
- Debug logs removed ✓
- Performance targets met ✓
- Build configuration verified ✓
- Netlify deployment ready ✓

**Last Updated**: December 1, 2025  
**Version**: 1.0.0

---

## 🎉 Features

### **3D Visualization**
- Photorealistic truck model with PBR materials
- Real-time fuel sensor visualization
- Exploded view with component breakdown
- Smooth camera transitions

### **Scroll-Driven Experience**
- 4 distinct phases (Intro, Sensor Head, Exploded View, Top View)
- Cinematic camera movements
- Animated lane lines
- Dynamic info cards

### **Audio System**
- Engine sounds
- Air brake effects
- Horn triggers
- Spatial audio positioning

### **Performance**
- 60 FPS rendering
- Progressive loading
- Memory optimization
- Mobile responsive

---

**Built with ❤️ by Translink Solutions**
