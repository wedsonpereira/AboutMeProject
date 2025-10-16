import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Photos.css';

const Photos = () => {
  const headerRef = useRef(null);
  const galleryRef = useRef([]);

  useEffect(() => {
    gsap.from(headerRef.current, {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    gsap.from(galleryRef.current, {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'back.out(1.4)',
      delay: 0.3
    });

    // Hover animations
    galleryRef.current.forEach((item) => {
      if (item) {
        item.addEventListener('mouseenter', () => {
          gsap.to(item, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
          });
        });

        item.addEventListener('mouseleave', () => {
          gsap.to(item, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          });
        });
      }
    });
  }, []);

  const photos = [
    { id: 1, title: 'Project Alpha', category: 'Web Design', color: '#6366f1' },
    { id: 2, title: 'Project Beta', category: 'Mobile App', color: '#8b5cf6' },
    { id: 3, title: 'Project Gamma', category: 'Branding', color: '#ec4899' },
    { id: 4, title: 'Project Delta', category: 'UI/UX', color: '#f59e0b' },
    { id: 5, title: 'Project Epsilon', category: 'Web App', color: '#10b981' },
    { id: 6, title: 'Project Zeta', category: 'Design System', color: '#06b6d4' },
  ];

  return (
    <div className="photos">
      <h1 ref={headerRef} className="page-title">My Work</h1>
      
      <div className="gallery">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            ref={el => galleryRef.current[index] = el}
            className="gallery-item"
            style={{ '--item-color': photo.color }}
          >
            <div className="gallery-content">
              <div className="gallery-icon">📷</div>
              <h3>{photo.title}</h3>
              <p>{photo.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Photos;
