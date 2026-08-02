import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Stethoscope, Award, Smile, Sparkles, UserCheck, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TEAM_DATA = [
  {
    name: "Dr. Santosh, MDS (Orthodontics)",
    role: "Founder – SmileKraft Clinics | Chief Orthodontist",
    expBadge: "15+ Years Exp",
    specialtyIcon: <Stethoscope size={36} color="var(--gold-light)" />,
    tags: ["Orthodontics & Braces", "Go-To Invisalign Specialist", "Smile Correction", "Full Mouth Rehab"],
    desc: "With over 15 years of clinical expertise, Dr. Santosh specializes in orthodontics, smile correction, and full mouth rehabilitation. Known for his precision and patient-centric approach, he has successfully transformed thousands of smiles using advanced dental treatments. Expert in treatment planning completely customised as per patient need and concern; with simple, less-invasive approach, prompt and necessary treatments without compromising quality and longevity. Dr. Santosh being the Go-to Invisalign specialist, brings in clear, prompt treatment plan as per patient’s needs, considering teeth positioning, jaw measures on specialised radiographs, and other vital factors.",
    delay: 0
  },
  {
    name: "Dr. Priyadharshini, BDS, FFA",
    role: "Clinical Director | Dental Surgeon | Aesthetic Physician",
    expBadge: "Gold Medalist • 12+ Yrs Exp",
    specialtyIcon: <Sparkles size={36} color="var(--gold-light)" />,
    tags: ["Facial Aesthetics", "Dental Surgery", "Kids Preferred Care", "Non-Surgical Anti-Aging"],
    desc: "With over 12 years of experience in dentistry, Dr. Priyadharshini is a gold medalist recognized for her commitment to excellence and patient care. She focuses on non-surgical facial aesthetic treatments, combining clinical expertise with artistic precision to deliver results that are natural, balanced, and patient-specific. Her philosophy is rooted in comfort, safety, and personalized care, ensuring every patient feels confident in their transformation. Known for her happy consultations for the kids through little story telling; Dr. Priya is most preferred by kids as young as 3 year old toddlers.",
    delay: 0.1
  },
  {
    name: "Dr. Mohan, M.D., D.V.",
    role: "Senior Dermatologist & Skin Specialist",
    expBadge: "35+ Years Exp",
    specialtyIcon: <ShieldCheck size={36} color="var(--gold-light)" />,
    tags: ["Clinical Dermatology", "Hair Restoration", "Former MMC Asst Prof", "Senior Skin Specialist"],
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
        { opacity: 0, y: 40 },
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

      <main style={{ padding: '20px 24px 60px' }}>
        {/* Horizontal Executive Clinician Cards */}
        <div className="team-container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {TEAM_DATA.map((member, idx) => (
            <div 
              key={idx} 
              className="team-feature-card reveal" 
              style={{ transitionDelay: `${member.delay}s` }}
            >
              <div className="team-feature-visual">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="team-portrait-img" />
                ) : (
                  <div className="team-portrait-placeholder">
                    <div className="team-portrait-avatar-icon">
                      {member.specialtyIcon}
                    </div>
                  </div>
                )}
                <div className="team-exp-badge-pinned">{member.expBadge}</div>
              </div>
              <div className="team-feature-content">
                <h2 className="team-feature-name">{member.name}</h2>
                <div className="team-feature-role">{member.role}</div>
                <p className="team-feature-desc">{member.desc}</p>
                <div className="team-feature-tags">
                  {member.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="team-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global CTA */}
        <section className="cta-section" style={{ background: 'linear-gradient(180deg, var(--navy), var(--navy-deep))', padding: '50px 24px', borderRadius: '16px', maxWidth: '1100px', margin: '40px auto 0' }}>
          <h2 className="cta-title reveal">
            Experience <span className="gold">Exceptional</span> Care
          </h2>
          <p className="cta-desc reveal">
            Meet our team in person for a direct consultation.
          </p>
          <button className="btn-primary reveal" onClick={() => window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank')}>
            <span>Meet Our Experts</span>
          </button>
        </section>
      </main>
    </div>
  );
}
