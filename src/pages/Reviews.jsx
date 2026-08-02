import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ALL_REVIEWS = [
  {
    name: "Hrushi Kesh",
    stars: 5,
    text: "I had a dental procedure done at SMILEKRAFT Dental under the care of Dr. Santosh and Dr. Priyadharshini, and the experience was excellent. The procedure was smooth, clearly explained, and handled with great care. Both doctors were professional and reassuring, and the overall service was outstanding. Very happy with the results and highly recommended.",
    role: "Dental Patient"
  },
  {
    name: "James White",
    stars: 5,
    text: "Recently visited SmileKraft Dental Hospital for my child’s treatment, and we had a wonderful experience! The clinic has a very kid-friendly environment, and the entire process was smooth and comforting for my little one. Special thanks to Dr. Priya ma'am for her patience, care, and gentle approach — you truly made the treatment stress-free and positive. Highly recommend SmileKraft!",
    role: "Parent of Pediatric Patient"
  },
  {
    name: "gaja priya",
    stars: 5,
    text: "Visited smilekraft and Dr.Priya treated my daughter cavity. After cavity filling she was able to eat without any issues. And Dr.Priya knows how to engage kids n get d process done. She is kids friendly. D environment was absolutely kids friendly.",
    role: "Parent of Pediatric Patient"
  },
  {
    name: "Victor Rayan",
    stars: 5,
    text: "Visited SmileKraft Dental & Aesthetics for my child’s dental check-up during Kids Dental health campaign. The doctor was gentle, explained everything clearly, and made my child feel comfortable. Highly recommend this dental clinic in Ambattur.",
    role: "Pediatric Check-up Patient"
  },
  {
    name: "Prathiksha",
    stars: 5,
    text: "Had a great experience at SMILEKRAFT Dental & Aesthetics. Dr. Priya was very friendly and made me feel comfortable throughout the treatment and the clinic is aesthetically pleasing. Truly satisfied with my treatment. Thank you!",
    role: "Aesthetics Patient"
  },
  {
    name: "Adv. Sandhiya Sudhakaran",
    stars: 5,
    text: "I feel Smilekraft clinic is absolutely a friendly environment with skilled doctors. As someone like me with extremely SENSITIVE SKIN, I was very nervous about getting treated. Dr. Priyadarshini was fantastic. She suggested me for skin rejuvenation therapy. The procedure itself was comfortable and I experienced zero irritation afterward. My skin feels soothed, hydrated and genuinely looks brighter. Highly recommended👍",
    role: "Skin Rejuvenation Patient"
  },
  {
    name: "Sangie Chweetie",
    stars: 5,
    text: "I recently underwent a dental procedure and am thoroughly impressed with the overall experience. Dr. Priya carried out the treatment with exceptional skill and patiently explained my dental condition in detail. The clinic’s thoughtful follow-up through review calls and timely reminder messages further reflects their commitment to patient well-being.",
    role: "Dental Treatment Patient"
  },
  {
    name: "Mr Sathy",
    stars: 5,
    text: "I recently had a dental cleaning procedure done and I am extremely satisfied with the experience. The doctor did an excellent job and explained my dental issues very clearly. I truly appreciate her professionalism, care, and attention to detail. Highly recommended!",
    role: "Dental Cleaning Patient"
  }
];

export default function Reviews() {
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
  }, { scope: containerRef });

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank');
  };

  return (
    <div ref={containerRef} style={{ background: 'var(--navy-deep)' }}>
      {/* Page Header */}
      <header className="page-header">
        <div className="section-label" style={{ justifyContent: 'center' }}>
          <span className="section-label-line"></span>
          Patient Testimonials
          <span className="section-label-line"></span>
        </div>
        <h1 className="section-title">
          Google Maps <span className="gold">Reviews</span>
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Award size={18} color="var(--gold-light)" /> 5.0 Rating • Verified Patient Feedback
        </p>
      </header>

      <main style={{ padding: '0 48px 120px', marginTop: '15px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          {ALL_REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="team-card reveal"
              style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--gold)" color="var(--gold)" />
                  ))}
                </div>
                <p className="team-desc" style={{ fontStyle: 'italic', marginBottom: '24px', lineHeight: '1.8' }}>
                  "{review.text}"
                </p>
              </div>
              <div>
                <h3 className="team-name" style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{review.name}</h3>
                <div className="team-role" style={{ fontSize: '0.65rem', marginBottom: 0 }}>{review.role}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <section className="cta-section" style={{ background: 'linear-gradient(180deg, var(--navy), var(--navy-deep))', marginTop: '120px', padding: '80px 20px' }}>
          <h2 className="cta-title reveal">
            Experience the <span className="gold">SmileKraft</span> Difference
          </h2>
          <p className="cta-desc reveal">
            Book your consultation via WhatsApp and join thousands of satisfied patients across Chennai.
          </p>
          <button className="btn-primary reveal" onClick={handleWhatsAppRedirect}>
            <span>Book Consultation via WhatsApp</span>
          </button>
        </section>
      </main>
    </div>
  );
}
