import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const headerRef = useRef(null);
  const imageRef = useRef(null);
  const bioRef = useRef(null);
  const skillsRef = useRef([]);

  useEffect(() => {
    // Header animation
    gsap.from(headerRef.current, {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // Image animation with rotation
    gsap.from(imageRef.current, {
      scale: 0,
      rotation: 180,
      opacity: 0,
      duration: 1.2,
      ease: 'back.out(1.7)',
      delay: 0.3
    });

    // Bio text animation
    gsap.from(bioRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: 0.6
    });

    // Skills stagger animation
    gsap.from(skillsRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      delay: 0.8,
      ease: 'power2.out'
    });
  }, []);

  const skills = [
    'JavaScript / TypeScript',
    'React / Vue / Angular',
    'Node.js / Express',
    'HTML5 / CSS3 / SASS',
    'MongoDB / PostgreSQL',
    'Git / CI/CD'
  ];

  return (
    <div className="about">
      <h1 ref={headerRef} className="page-title">About Me</h1>
      
      <div className="about-content">
        <div className="about-image-container">
          <div ref={imageRef} className="about-image">
            <div className="image-placeholder">
              <span className="icon">👨‍💻</span>
            </div>
          </div>
        </div>

        <div className="about-text">
          <p ref={bioRef} className="bio">
            I'm a passionate web developer with a love for creating beautiful, 
            functional, and user-friendly websites. With years of experience in 
            modern web technologies, I specialize in building responsive applications 
            that provide exceptional user experiences.
          </p>

          <div className="skills-section">
            <h2>Skills & Technologies</h2>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  ref={el => skillsRef.current[index] = el}
                  className="skill-item"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
