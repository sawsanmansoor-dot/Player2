# Torrent Player Web UI - Design Style Guide

## Design Philosophy

### Visual Language
Modern tech aesthetic with dark theme optimized for extended viewing sessions. Clean, professional interface that conveys reliability and performance. Emphasis on data visualization and real-time feedback for torrent streaming operations.

### Color Palette
- **Primary Dark**: #0a0e1a (Deep navy background)
- **Secondary Dark**: #1a1f2e (Panel backgrounds)
- **Accent Blue**: #2563eb (Primary actions, links)
- **Accent Cyan**: #06b6d4 (Streaming indicators, active states)
- **Success Green**: #10b981 (Completed downloads)
- **Warning Orange**: #f59e0b (Active downloads)
- **Error Red**: #ef4444 (Errors, stopped torrents)
- **Text Primary**: #f8fafc (Main content)
- **Text Secondary**: #94a3b8 (Secondary information)

### Typography
- **Display Font**: "Inter" - Modern, technical feel for headings
- **Body Font**: "Inter" - Clean readability for interface elements
- **Monospace**: "JetBrains Mono" - Technical data, statistics, code

## Visual Effects & Animations

### Used Libraries
- **Anime.js**: Smooth micro-interactions and state transitions
- **ECharts.js**: Real-time bandwidth and peer connection charts
- **Pixi.js**: Particle effects for network visualization
- **Splitting.js**: Text animation effects for headings
- **Splide**: Media carousel for recently downloaded content

### Effect Implementation
- **Network Visualization**: Animated particle system showing peer connections
- **Progress Animations**: Smooth progress bars with gradient fills
- **Hover States**: Subtle 3D transforms and glow effects
- **Loading States**: Pulsing skeleton screens and spinners
- **Data Streaming**: Real-time chart updates with smooth transitions

### Header Effects
- **Background**: Subtle animated gradient with network nodes
- **Particle System**: Floating data packets using Pixi.js
- **Typography**: Split-letter animations for main headings
- **Interactive Elements**: Hover-responsive navigation with glow effects

## Component Styling

### Player Interface
- Dark glassmorphism background with subtle blur effects
- Rounded corners with soft shadows for depth
- Gradient progress bars with animated fills
- Sleek control buttons with icon-based design

### Dashboard Panels
- Card-based layout with consistent spacing
- Subtle border highlights for active states
- Data visualization with matching color scheme
- Responsive grid system for different screen sizes

### Mobile Adaptations
- Touch-friendly button sizes (minimum 44px)
- Simplified navigation with bottom tab bar
- Swipe gestures for media controls
- Optimized typography scaling for readability