import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Home.css';

function Home() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from(ctaRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.5,
      ease: 'back.out(1.7)'
    }, '-=0.3');

    // Floating animation for CTA button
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
      <div className="home-content">
        <h1 ref={titleRef} className="home-title">
          Welcome to My Portfolio
        </h1>
        <p ref={subtitleRef} className="home-subtitle">
          Creative Developer & Designer
        </p>
        <div ref={ctaRef} className="home-cta">
          <a href="#about" className="cta-button">Explore My Work</a>
        </div>
      </div>
      <div className="animated-background">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>
    </div>
  );
}

export default Home;
