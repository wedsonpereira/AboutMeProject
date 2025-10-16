import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { gsap } from 'gsap';
import './Navigation.css';

function Navigation() {
  const navRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from(linksRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.5,
      ease: 'power2.out'
    });
  }, []);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Photos', path: '/photos' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav ref={navRef} className="navigation">
      <div className="nav-container">
        <div className="nav-logo">Portfolio</div>
        <ul className="nav-links">
          {links.map((link, index) => (
            <li key={link.path} ref={el => linksRef.current[index] = el}>
              <NavLink 
                to={link.path} 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
