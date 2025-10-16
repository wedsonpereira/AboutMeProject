import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Contact.css'

const Contact = () => {
  const headerRef = useRef(null)
  const formRef = useRef(null)
  const socialRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)'
      })

      // Animate form elements
      gsap.from('.form-group', {
        x: -50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out'
      })

      // Animate submit button
      gsap.from('.submit-btn', {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        delay: 0.8,
        ease: 'back.out(1.7)'
      })

      // Animate social links
      gsap.from('.social-link', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        delay: 1,
        ease: 'power2.out'
      })
    })

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Animate button on submit
    gsap.to('.submit-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        alert('Thank you for your message! (This is a demo)')
        setFormData({ name: '', email: '', message: '' })
      }
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="contact">
      <div className="contact-container">
        <h1 ref={headerRef} className="contact-header">Get In Touch</h1>
        
        <div className="contact-content">
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message..."
                rows="6"
              />
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>

          <div ref={socialRef} className="social-section">
            <h3 className="social-header">Connect With Me</h3>
            <div className="social-links">
              <a href="#" className="social-link">
                <i className="icon">📧</i>
                <span>Email</span>
              </a>
              <a href="#" className="social-link">
                <i className="icon">💼</i>
                <span>LinkedIn</span>
              </a>
              <a href="#" className="social-link">
                <i className="icon">🐙</i>
                <span>GitHub</span>
              </a>
              <a href="#" className="social-link">
                <i className="icon">🐦</i>
                <span>Twitter</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
