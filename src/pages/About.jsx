import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const headerRef = useRef(null)
  const contentRef = useRef(null)
  const skillsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      })

      // Animate content paragraphs
      gsap.from(contentRef.current.children, {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out'
      })

      // Animate skills
      gsap.from('.skill-item', {
        scale: 0,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        delay: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: skillsRef.current,
          start: 'top 80%'
        }
      })

      // Skill bar animations
      gsap.to('.skill-progress', {
        width: (i, el) => el.dataset.progress,
        duration: 1.5,
        delay: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: skillsRef.current,
          start: 'top 80%'
        }
      })
    })

    return () => ctx.revert()
  }, [])

  const skills = [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'CSS/SCSS', level: 88 },
    { name: 'Node.js', level: 75 },
    { name: 'GSAP Animations', level: 80 },
    { name: 'UI/UX Design', level: 70 }
  ]

  return (
    <div className="about">
      <div className="about-container">
        <h1 ref={headerRef} className="about-header">About Me</h1>
        
        <div ref={contentRef} className="about-content">
          <p className="about-text">
            Hello! I'm a passionate web developer and designer with a love for creating 
            beautiful, interactive experiences on the web.
          </p>
          <p className="about-text">
            With years of experience in modern web technologies, I specialize in building 
            responsive, performant, and visually stunning websites and applications.
          </p>
          <p className="about-text">
            I believe in the power of good design and clean code to create memorable 
            digital experiences that users love.
          </p>
        </div>

        <div ref={skillsRef} className="skills-section">
          <h2 className="skills-header">My Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    data-progress={`${skill.level}%`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
