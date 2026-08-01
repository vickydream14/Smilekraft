import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import BookingForm from '../components/BookingForm';

gsap.registerPlugin(ScrollTrigger);

export default function Booking() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Redirect to WhatsApp immediately on mount
    window.location.href = 'https://wa.me/919876543210?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.';
  }, []);

  useGSAP(() => {
    // Scroll reveal animation for the booking container box
    gsap.fromTo('.booking-container-box',
      { opacity: 0, y: 50 },
      {
        scrollTrigger: {
          trigger: '.booking-container-box',
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: 'expo.out'
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} style={{ background: 'var(--navy-deep)' }}>
      {/* Page Header */}
      <header className="page-header">
        <div className="section-label" style={{ justifyContent: 'center' }}>
          <span className="section-label-line"></span>
          Book a Visit
          <span className="section-label-line"></span>
        </div>
        <h1 className="section-title">
          Schedule your <span className="gold">Consultation</span>
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto' }}>
          Begin your journey to a more confident self today.
        </p>
      </header>

      <main>
        {/* Booking Container */}
        <section className="booking-container-box booking-page-container reveal" style={{ marginBottom: '120px' }}>
          <BookingForm />
        </section>
      </main>
    </div>
  );
}
