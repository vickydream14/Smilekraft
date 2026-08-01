import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const TEAM_DATA = [
  {
    name: "Dr. Santosh, MDS (Orthodontics)",
    role: "Founder – SmileKraft Clinics | Chief Orthodontist",
    desc: "With over 15 years of clinical expertise, Dr. Santosh specializes in orthodontics, smile correction, and full mouth rehabilitation. Known for his precision and patient-centric approach, he has successfully transformed thousands of smiles using advanced dental treatments. Expert in treatment planning completely customised as per patient need and concern; with simple, less-invasive approach, prompt and necessary treatments without compromising quality and longevity. Dr. Santosh being the Go-to Invisalign specialist, brings in clear, prompt treatment plan as per patient’s needs, considering teeth positioning, jaw measures on specialised radiographs, and other vital factors.",
    delay: 0
  },
  {
    name: "Dr. Priyadharshini, BDS, FFA",
    role: "Clinical Director | Dental Surgeon | Aesthetic Physician",
    desc: "With over 12 years of experience in dentistry, Dr. Priyadharshini is a gold medalist recognized for her commitment to excellence and patient care. She focuses on non-surgical facial aesthetic treatments, combining clinical expertise with artistic precision to deliver results that are natural, balanced, and patient-specific. Her philosophy is rooted in comfort, safety, and personalized care, ensuring every patient feels confident in their transformation. Known for her happy consultations for the kids through little story telling; Dr. Priya is most preferred by kids as young as 3 year old toddlers.",
    delay: 0.1
  },
  {
    name: "Dr. Mohan, M.D., D.V.",
    role: "Senior Dermatologist & Skin Specialist",
    desc: "A board-certified dermatologist and venerologist with over 35 years of experience, Dr. Mohan has made significant contributions to dermatological care in Chennai. Former Assistant Professor at Madras Medical College, Former Associate Professor at Government Medical College, Coimbatore, and Currently Professor at Department of Dermatology, ACS Medical College & Hospital, and Consultant Dermatologist across multiple leading hospitals. His expertise spans skin, hair, and advanced dermatological treatments, delivering effective, evidence-based care with long-standing clinical excellence.",
    delay: 0.2
  }
];

export default function Team() {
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
          Meet the Experts
          <span className="section-label-line"></span>
        </div>
        <h1 className="section-title">
          Clinical <span className="gold">Mastery</span>
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto' }}>
          A collective of board-certified specialists dedicated to excellence.
        </p>
      </header>

      <main>
        {/* Clinicians Grid */}
        <div className="team-grid">
          {TEAM_DATA.map((member, idx) => (
            <div 
              key={idx} 
              className="team-card reveal" 
              style={{ transitionDelay: `${member.delay}s` }}
            >
              <div className="team-visual" />
              <h3 className="team-name">{member.name}</h3>
              <div className="team-role">{member.role}</div>
              <p className="team-desc">{member.desc}</p>
            </div>
          ))}
        </div>

        {/* Global CTA */}
        <section className="cta-section" style={{ background: 'linear-gradient(180deg, var(--navy), var(--navy-deep))' }}>
          <h2 className="cta-title reveal">
            Experience <span className="gold">Exceptional</span> Care
          </h2>
          <p className="cta-desc reveal">
            Meet our team in person for a direct consultation.
          </p>
          <button className="btn-primary reveal" onClick={() => window.open('https://wa.me/919876543210?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank')}>
            <span>Meet Our Experts</span>
          </button>
        </section>
      </main>
    </div>
  );
}
