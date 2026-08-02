import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import dentalImg from '../assets/treatments/dental.jpg';
import skinStockImg from '../assets/treatments/stock-skin.jpg';
import hairImg from '../assets/treatments/hair.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function Treatments() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Scroll reveal animations
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.fromTo(el, 
        { opacity: 0, y: 50 },
        {
          scrollTrigger: { 
            trigger: el, 
            start: 'top 92%',
            toggleActions: 'play none none reverse'
          },
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'expo.out'
        }
      );
    });

    gsap.utils.toArray('.reveal-left').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -70 },
        {
          scrollTrigger: { 
            trigger: el, 
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          },
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: 'expo.out'
        }
      );
    });

    gsap.utils.toArray('.reveal-right').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: 70 },
        {
          scrollTrigger: { 
            trigger: el, 
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          },
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: 'expo.out'
        }
      );
    });

    // Magnetic CTA Button Pull effect
    const magneticBtns = document.querySelectorAll('.btn-primary');
    magneticBtns.forEach((btn) => {
      const handleMouseMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.4,
          ease: 'power2.out'
        });
        
        const span = btn.querySelector('span');
        if (span) {
          gsap.to(span, {
            x: x * 0.15,
            y: y * 0.15,
            duration: 0.4,
            ease: 'power2.out'
          });
        }
      };

      const handleMouseLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
        const span = btn.querySelector('span');
        if (span) {
          gsap.to(span, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
        }
      };

      btn.addEventListener('mousemove', handleMouseMove);
      btn.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        btn.removeEventListener('mousemove', handleMouseMove);
        btn.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} style={{ background: 'var(--navy-deep)' }}>
      {/* Page Header */}
      <header className="page-header">
        <div className="section-label" style={{ justifyContent: 'center' }}>
          <span className="section-label-line"></span>
          Curated Services
          <span className="section-label-line"></span>
        </div>
        <h1 className="section-title">
          Our <span className="gold">Signature</span> Treatments
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto' }}>
          Discover the intersection of surgical precision and artistic vision.
        </p>
      </header>

      <main>
        {/* Treatment 01: Dental Services */}
        <section className="treatment-section">
          <div className="treatment-grid">
            <div className="treatment-visual reveal-left" style={{ overflow: 'hidden', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 20px 50px rgba(0,0,0,0.4)', minHeight: '380px' }}>
              <img 
                src={dentalImg} 
                alt="Cosmetic Dentistry & Smile Transformation" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div className="treatment-text reveal-right">
              <h2 className="section-title" style={{ fontSize: '2.5rem' }}>
                <span className="gold">01.</span> Dental Services
              </h2>
              <p className="about-desc">
                Experience complete oral wellness and elite smile transformations. From painless single-sitting root canals and permanent implants to digital smile design, orthodontic braces, veneers, and kid-friendly pediatric care.
              </p>
              <ul className="about-features" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 20px', maxWidth: '600px' }}>
                <li>Dental Implants</li>
                <li>Single Sitting RCT</li>
                <li>Smile Designing</li>
                <li>Teeth Whitening</li>
                <li>Veneers & Laminates</li>
                <li>Invisible Aligners</li>
                <li>Full Mouth Rehab</li>
                <li>Wisdom Tooth Removal</li>
                <li>Pediatric Care</li>
                <li>Gum & Laser Therapy</li>
                <li>Tooth-Colored Fillings</li>
                <li>Crowns & Bridges</li>
                <li>Preventive Check-ups</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Treatment 02: Skin & Aesthetic Treatments (Reverse Layout) */}
        <section className="treatment-section">
          <div className="treatment-grid reverse">
            <div className="treatment-visual reveal-right" style={{ overflow: 'hidden', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 20px 50px rgba(0,0,0,0.4)', minHeight: '380px' }}>
              <img 
                src={skinStockImg} 
                alt="Skin Rejuvenation & Hydrafacial Aesthetic Procedure" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div className="treatment-text reveal-left">
              <h2 className="section-title" style={{ fontSize: '2.5rem' }}>
                <span className="gold">02.</span> Skin & Aesthetics
              </h2>
              <p className="about-desc">
                Revitalize your skin and turn back the clock with clinically-proven anti-aging solutions, non-surgical facelifts, medi-facials, and specialist dermatological treatments for acne, pigmentation, and scars.
              </p>
              <ul className="about-features" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 20px', maxWidth: '600px' }}>
                <li>Botox & Dermal Fillers</li>
                <li>Skin PRP & GFC Therapy</li>
                <li>Chemical Peels</li>
                <li>Acne & Pigmentation</li>
                <li>Anti-Aging Solutions</li>
                <li>Face Lift & Tightening</li>
                <li>Under Eye Treatment</li>
                <li>Hydration Skin Boosters</li>
                <li>Medi-Facials</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Treatment 03: Hair Treatments */}
        <section className="treatment-section">
          <div className="treatment-grid">
            <div className="treatment-visual reveal-left" style={{ overflow: 'hidden', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 20px 50px rgba(0,0,0,0.4)', minHeight: '380px' }}>
              <img 
                src={hairImg} 
                alt="Hair Restoration & Scalp Therapy" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div className="treatment-text reveal-right">
              <h2 className="section-title" style={{ fontSize: '2.5rem' }}>
                <span className="gold">03.</span> Hair Treatments
              </h2>
              <p className="about-desc">
                Scientifically-guided hair restoration programs addressing thinning and hair fall. Experience state-of-the-art Growth Factor Concentrate (GFC) therapy and expert dermatologist care.
              </p>
              <ul className="about-features">
                <li>PRP Hair Restoration Therapy</li>
                <li>GFC Treatment</li>
                <li>Hair Fall & Regrowth Programs</li>
                <li>Dandruff & Scalp Treatments</li>
                <li>Dermatologist Scalp Care</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <h2 className="cta-title reveal">
            Ready for your <span className="gold">Consultation?</span>
          </h2>
          <p className="cta-desc reveal">
            Experience the SmileKraft difference with a personalized assessment.
          </p>
          <button className="btn-primary reveal" onClick={() => window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20an%20assessment.', '_blank')}>
            <span>Book Assessment</span>
          </button>
        </section>
      </main>
    </div>
  );
}
