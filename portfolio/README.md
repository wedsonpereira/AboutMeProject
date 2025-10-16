# Animated Portfolio Website

A beautiful, modern portfolio website built with Vite.js, React, and GSAP animations.

## Features

- 🚀 Built with Vite.js for lightning-fast development
- ⚛️ React for component-based architecture
- ✨ GSAP animations for smooth, professional transitions
- 🎨 Modern, gradient-based UI design
- 📱 Fully responsive layout
- 🧭 React Router for seamless navigation

## Pages

- **Home**: Hero section with animated welcome message
- **About Me**: Profile section with skills showcase
- **Photos**: Gallery of work/projects
- **Contact**: Contact form with social links

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit the URL shown in the terminal (typically http://localhost:5173)

### Build for Production

```bash
npm run build
```

The build files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Technologies Used

- **Vite.js** - Next generation frontend tooling
- **React** - JavaScript library for building user interfaces
- **React Router DOM** - Declarative routing for React
- **GSAP** - Professional-grade animation library
- **CSS3** - Modern styling with gradients and animations

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.jsx & Home.css
│   │   ├── About.jsx & About.css
│   │   ├── Photos.jsx & Photos.css
│   │   └── Contact.jsx & Contact.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
└── package.json
```

## Customization

### Colors

The portfolio uses a purple gradient theme. To change colors, update the gradient values in the CSS files:

- Primary gradient: `#667eea` to `#764ba2`
- Adjust in individual page CSS files

### Content

- Update text content directly in the page components (`src/pages/*.jsx`)
- Replace placeholder icons and images with your own
- Modify social links in `Contact.jsx`

## Animation Features

- Entrance animations on page load
- Scroll-triggered animations
- Hover effects on interactive elements
- Smooth page transitions
- Floating background elements

## License

MIT License - Feel free to use this template for your own portfolio!

## Support

If you encounter any issues or have questions, please open an issue on the repository.

---

Built with ❤️ using Vite.js and GSAP
