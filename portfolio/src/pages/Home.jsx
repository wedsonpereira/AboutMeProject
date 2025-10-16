import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Home.css';

const Home = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    timeline
      .from(titleRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      })
      .from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.5')
      .from(ctaRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
      }, '-=0.3');

    // Floating animation for the CTA button
    gsap.to(ctaRef.current, {
      y: -10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  }, []);

  return (
    <div className="home">
      <div className="hero-content">
        <h1 ref={titleRef} className="hero-title">
          Welcome to My Portfolio
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          Crafting beautiful digital experiences with code and creativity
        </p>
        <button ref={ctaRef} className="cta-button">
          Explore My Work
        </button>
      </div>
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  );
};

export default Home;
