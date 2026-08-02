import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clinic1 from '../assets/clinic-1.jpg';
import clinic2 from '../assets/clinic-2.jpg';
import clinic3 from '../assets/clinic-3.jpg';

const SLIDES = [
  {
    image: clinic1,
    title: 'Luxury Reception & Lounge',
    subtitle: 'Ambattur, Chennai'
  },
  {
    image: clinic2,
    title: 'Advanced Dental Operatory',
    subtitle: 'Pain-Free Technology'
  },
  {
    image: clinic3,
    title: 'Aesthetic & Skin Rejuvenation Suite',
    subtitle: 'Clinical Excellence'
  }
];

export default function ClinicSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '380px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.5)', border: '1px solid var(--border-color)' }}>
      {/* Slides */}
      {SLIDES.map((slide, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: idx === currentIndex ? 1 : 0,
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            transform: idx === currentIndex ? 'scale(1)' : 'scale(1.05)',
            pointerEvents: idx === currentIndex ? 'all' : 'none'
          }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          {/* Subtle Gradient Backdrop Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 50%, rgba(5,10,21,0.85) 100%)'
            }}
          />
          {/* Slide Caption */}
          <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', color: '#ffffff', zIndex: 2 }}>
            <div style={{ color: 'var(--gold-bright)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: '600' }}>
              {slide.subtitle}
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: '600', fontFamily: 'var(--font-display)', color: '#ffffff', marginTop: '2px' }}>
              {slide.title}
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next Control Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous clinic image"
        style={{
          position: 'absolute',
          top: '50%',
          left: '12px',
          transform: 'translateY(-50%)',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: 'rgba(15, 29, 53, 0.65)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(212, 175, 55, 0.4)',
          color: 'var(--gold-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 4,
          transition: 'all 0.3s ease'
        }}
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next clinic image"
        style={{
          position: 'absolute',
          top: '50%',
          right: '12px',
          transform: 'translateY(-50%)',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: 'rgba(15, 29, 53, 0.65)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(212, 175, 55, 0.4)',
          color: 'var(--gold-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 4,
          transition: 'all 0.3s ease'
        }}
      >
        <ChevronRight size={20} />
      </button>

      {/* Slide Pagination Dots */}
      <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '6px', zIndex: 4 }}>
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            style={{
              width: idx === currentIndex ? '22px' : '7px',
              height: '7px',
              borderRadius: '10px',
              background: idx === currentIndex ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.35s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
}
