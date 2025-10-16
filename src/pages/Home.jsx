import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Home.css'

const Home = () => {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const buttonRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.from(titleRef.current.children, {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power4.out'
      })

      // Animate subtitle
      gsap.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
      })

      // Animate button
      gsap.from(buttonRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 1,
        ease: 'back.out(1.7)'
      })

      // Floating animation for circles
      gsap.to('.floating-circle', {
        y: -30,
        duration: 2,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.3
      })
    })

    return () => ctx.revert()
  }, [])

  const handleButtonHover = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  const handleButtonLeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  return (
    <div className="home">
      <div className="home-content">
        <h1 ref={titleRef} className="home-title">
          <span>Welcome to</span>
          <span>My Portfolio</span>
        </h1>
        <p ref={subtitleRef} className="home-subtitle">
          Creating amazing experiences with code and creativity
        </p>
        <button 
          ref={buttonRef} 
          className="cta-button"
          onMouseEnter={handleButtonHover}
          onMouseLeave={handleButtonLeave}
        >
          Explore My Work
        </button>
      </div>
      
      <div className="floating-circles">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>
    </div>
  )
}

export default Home
