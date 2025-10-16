import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

function About() {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const skillsRef = useRef([]);

  useEffect(() => {
    gsap.from(titleRef.current, {
      x: -100,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 80%',
      }
    });

    gsap.from(contentRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.3,
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top 80%',
      }
    });

    skillsRef.current.forEach((skill, index) => {
      gsap.from(skill, {
        x: index % 2 === 0 ? -50 : 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        scrollTrigger: {
          trigger: skill,
          start: 'top 90%',
        }
      });
    });
  }, []);

  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'CSS/SASS', level: 88 },
    { name: 'Node.js', level: 80 },
    { name: 'GSAP', level: 75 },
    { name: 'UI/UX Design', level: 82 }
  ];

  return (
    <div className="about">
      <h1 ref={titleRef} className="about-title">About Me</h1>
      <div ref={contentRef} className="about-content">
        <div className="about-text">
          <p>
            Hi! I'm a passionate developer and designer with a love for creating 
            beautiful, interactive web experiences. With years of experience in 
            modern web technologies, I specialize in bringing ideas to life through 
            clean code and stunning animations.
          </p>
          <p>
            My journey in web development started with a curiosity about how things 
            work on the internet, and it has evolved into a career dedicated to 
            crafting exceptional digital experiences.
          </p>
        </div>
      </div>
      
      <div className="skills-section">
        <h2>Skills & Expertise</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div 
              key={skill.name} 
              className="skill-item"
              ref={el => skillsRef.current[index] = el}
            >
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
