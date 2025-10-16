import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Contact.css';

const Contact = () => {
  const headerRef = useRef(null);
  const formRef = useRef(null);
  const socialRef = useRef([]);

  useEffect(() => {
    gsap.from(headerRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.7)'
    });

    gsap.from(formRef.current.children, {
      x: -50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.3,
      ease: 'power2.out'
    });

    gsap.from(socialRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      delay: 0.8,
      ease: 'power2.out'
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Animation for submit button
    const button = e.target.querySelector('button');
    gsap.to(button, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        alert('Message sent! (Demo)');
      }
    });
  };

  const socialLinks = [
    { icon: '📧', label: 'Email', value: 'hello@example.com' },
    { icon: '💼', label: 'LinkedIn', value: '/your-profile' },
    { icon: '🐙', label: 'GitHub', value: '/your-username' },
    { icon: '🐦', label: 'Twitter', value: '@your-handle' }
  ];

  return (
    <div className="contact">
      <h1 ref={headerRef} className="page-title">Get In Touch</h1>
      
      <div className="contact-content">
        <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" required></textarea>
          </div>

          <button type="submit" className="submit-button">
            Send Message
          </button>
        </form>

        <div className="social-links">
          <h2>Connect With Me</h2>
          <div className="social-grid">
            {socialLinks.map((link, index) => (
              <div
                key={index}
                ref={el => socialRef.current[index] = el}
                className="social-item"
              >
                <span className="social-icon">{link.icon}</span>
                <div className="social-info">
                  <strong>{link.label}</strong>
                  <span>{link.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
