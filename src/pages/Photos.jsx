import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Photos.css'

gsap.registerPlugin(ScrollTrigger)

const Photos = () => {
  const headerRef = useRef(null)
  const galleryRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      })

      // Animate gallery items with stagger
      gsap.from('.photo-item', {
        scale: 0,
        opacity: 0,
        stagger: {
          amount: 0.8,
          from: 'random'
        },
        duration: 0.8,
        delay: 0.3,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: galleryRef.current,
          start: 'top 80%'
        }
      })
    })

    return () => ctx.revert()
  }, [])

  const handlePhotoHover = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      rotation: 2,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  const handlePhotoLeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      rotation: 0,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  // Placeholder images - using gradient backgrounds
  const photos = [
    { id: 1, title: 'Mountain View', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 2, title: 'Ocean Sunset', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 3, title: 'City Lights', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 4, title: 'Forest Path', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
    { id: 5, title: 'Desert Dawn', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { id: 6, title: 'Northern Lights', gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
    { id: 7, title: 'Autumn Colors', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
    { id: 8, title: 'Starry Night', gradient: 'linear-gradient(135deg, #2e1437 0%, #948e99 100%)' },
    { id: 9, title: 'Spring Flowers', gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' }
  ]

  return (
    <div className="photos">
      <div className="photos-container">
        <h1 ref={headerRef} className="photos-header">Photo Gallery</h1>
        
        <div ref={galleryRef} className="photo-gallery">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="photo-item"
              onMouseEnter={handlePhotoHover}
              onMouseLeave={handlePhotoLeave}
            >
              <div 
                className="photo-image" 
                style={{ background: photo.gradient }}
              >
                <div className="photo-overlay">
                  <span className="photo-title">{photo.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Photos
