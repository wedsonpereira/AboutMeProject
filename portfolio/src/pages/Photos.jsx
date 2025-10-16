import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Photos.css';

gsap.registerPlugin(ScrollTrigger);

function Photos() {
  const titleRef = useRef(null);
  const galleryRef = useRef([]);

  useEffect(() => {
    gsap.from(titleRef.current, {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    galleryRef.current.forEach((item, index) => {
      gsap.from(item, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
        }
      });

      // Hover animation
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
    });
  }, []);

  const photos = [
    { id: 1, title: 'Project One', category: 'Web Design', color: '#FF6B6B' },
    { id: 2, title: 'Project Two', category: 'Development', color: '#4ECDC4' },
    { id: 3, title: 'Project Three', category: 'UI/UX', color: '#45B7D1' },
    { id: 4, title: 'Project Four', category: 'Branding', color: '#FFA07A' },
    { id: 5, title: 'Project Five', category: 'Animation', color: '#98D8C8' },
    { id: 6, title: 'Project Six', category: 'Mobile App', color: '#F7DC6F' },
    { id: 7, title: 'Project Seven', category: 'Web Design', color: '#BB8FCE' },
    { id: 8, title: 'Project Eight', category: 'Photography', color: '#85C1E2' },
  ];

  return (
    <div className="photos">
      <h1 ref={titleRef} className="photos-title">My Work</h1>
      <p className="photos-subtitle">Explore my creative projects and designs</p>
      
      <div className="gallery">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="gallery-item"
            ref={el => galleryRef.current[index] = el}
            style={{ backgroundColor: photo.color }}
          >
            <div className="gallery-overlay">
              <h3>{photo.title}</h3>
              <p>{photo.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Photos;
