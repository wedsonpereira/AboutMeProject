# Animated Portfolio Website

A modern, animated portfolio website built with ViteJS, React, and GSAP animations.

## Features

- 🎨 **Modern UI/UX Design** - Beautiful gradient backgrounds and clean layouts
- ✨ **GSAP Animations** - Smooth, professional animations throughout the site
- 📱 **Responsive Design** - Works perfectly on all devices
- 🚀 **Fast Performance** - Built with ViteJS for lightning-fast development and production builds
- 🎯 **Multiple Pages**:
  - **Home** - Eye-catching landing page with floating animations
  - **About** - Personal information with animated skill bars
  - **Photos** - Gallery showcase with hover effects
  - **Contact** - Interactive contact form with social links

## Tech Stack

- **ViteJS** - Next generation frontend tooling
- **React** - UI library
- **React Router** - Client-side routing
- **GSAP** - Professional-grade animation library
- **CSS3** - Modern styling with gradients and animations

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build
```

### Preview Production Build

```bash
# Preview production build locally
npm run preview
```

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   └── Navigation.css
│   ├── pages/
│   │   ├── Home.jsx & Home.css
│   │   ├── About.jsx & About.css
│   │   ├── Contact.jsx & Contact.css
│   │   └── Photos.jsx & Photos.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
└── package.json
```

## Customization

### Colors
The website uses gradient color schemes. You can customize them in each page's CSS file:
- Home: Purple gradient (`#667eea` to `#764ba2`)
- About: Light blue gradient
- Contact: Orange/peach gradient
- Photos: Teal/pink gradient

### Content
Update the content in each page component:
- `src/pages/Home.jsx` - Landing page text
- `src/pages/About.jsx` - About information and skills
- `src/pages/Contact.jsx` - Contact form and social links
- `src/pages/Photos.jsx` - Project gallery items

### Animations
GSAP animations are configured in each component's `useEffect` hook. Modify timing, easing, and effects as needed.

## License

MIT

## Author

Your Name

---

Built with ❤️ using ViteJS, React, and GSAP
