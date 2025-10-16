# 🚀 Portfolio Website - Quick Start Guide

Your beautiful animated portfolio website has been created successfully!

## What's Included

### Pages
- **Home** - Animated hero section with floating shapes
- **About Me** - Profile with skills showcase and animations
- **Photos** - Gallery of work/projects with hover effects
- **Contact** - Contact form with social media links

### Animations (GSAP)
- Smooth entrance animations on all pages
- Stagger animations for list items
- Hover effects on interactive elements
- Floating animations on hero elements
- Scale and rotation effects

### Features
- Responsive navigation with mobile menu
- Modern gradient-based design
- Fully responsive across all devices
- Fast performance with Vite.js

## How to Run

### 1. Navigate to the portfolio directory
```bash
cd portfolio
```

### 2. Start the development server
```bash
npm run dev
```

### 3. Open your browser
The terminal will show you the URL (typically `http://localhost:5173`)

## Next Steps - Customize Your Portfolio

### 1. Update Content
- Edit `src/pages/Home.jsx` - Change welcome message
- Edit `src/pages/About.jsx` - Add your bio and skills
- Edit `src/pages/Photos.jsx` - Add your projects/photos
- Edit `src/pages/Contact.jsx` - Update contact info and social links

### 2. Change Colors
Update the gradient colors in CSS files:
- Current theme: Purple gradient (`#667eea` to `#764ba2`)
- Find and replace these colors in page CSS files

### 3. Add Your Images
- Replace emoji placeholders with actual images
- Add images to `public/` folder
- Update image paths in components

### 4. Customize Animations
- Modify GSAP animations in each page component
- Adjust timing, easing, and effects in `useEffect` hooks

## Build for Production

When ready to deploy:

```bash
npm run build
```

Files will be in the `dist/` folder, ready to deploy to any hosting service (Vercel, Netlify, GitHub Pages, etc.)

## Project Structure

```
portfolio/
├── src/
│   ├── components/         # Reusable components
│   │   └── Navbar.jsx     # Navigation component
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Home page
│   │   ├── About.jsx      # About page
│   │   ├── Photos.jsx     # Photos/Gallery page
│   │   └── Contact.jsx    # Contact page
│   └── App.jsx            # Main app with routing
└── package.json
```

## Technologies Used
- ⚛️ React 18
- ⚡ Vite.js
- ✨ GSAP (GreenSock Animation Platform)
- 🧭 React Router DOM

Enjoy your new portfolio! 🎉
