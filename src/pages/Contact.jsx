import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();
    window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20connect%20with%20you%20regarding%20treatments.', '_blank');
  };

  return (
    <div ref={containerRef} style={{ background: 'var(--navy-deep)' }}>
      {/* Page Header */}
      <header className="page-header">
        <div className="section-label" style={{ justifyContent: 'center' }}>
          <span className="section-label-line"></span>
          Connect with Us
          <span className="section-label-line"></span>
        </div>
        <h1 className="section-title">
          Contact <span className="gold">SmileKraft</span>
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto' }}>
          We are here to answer your questions and assist you on your journey.
        </p>
      </header>

      <main style={{ padding: '0 48px 120px', marginTop: '15px' }}>
        <div className="booking-container reveal" style={{ maxWidth: '1200px', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '80px', margin: '0 auto 80px' }}>
          {/* Contact Details */}
          <div>
            <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '24px' }}>
              Reach <span className="gold">Out</span>
            </h2>
            <p className="about-desc" style={{ marginBottom: '40px' }}>
              Have questions about smile design, skin treatments, or implants? Get in touch with our team today.
            </p>

            <div className="booking-contact-item">
              <div className="booking-contact-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Phone size={18} />
              </div>
              <div>
                <div className="booking-contact-label">Phone & WhatsApp</div>
                <div className="booking-contact-value">
                  <a href="tel:+919600088199" style={{ color: 'inherit' }}>+91 96000 88199</a>
                </div>
              </div>
            </div>

            <div className="booking-contact-item">
              <div className="booking-contact-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mail size={18} />
              </div>
              <div>
                <div className="booking-contact-label">Email</div>
                <div className="booking-contact-value">
                  <a href="mailto:thesmilekraft2013@gmail.com" style={{ color: 'inherit' }}>thesmilekraft2013@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="booking-contact-item">
              <div className="booking-contact-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <div>
                <div className="booking-contact-label">Instagram</div>
                <div className="booking-contact-value">
                  <a href="https://www.instagram.com/thesmilekraft/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold-light)' }}>
                    @thesmilekraft
                  </a>
                </div>
              </div>
            </div>

            <div className="booking-contact-item">
              <div className="booking-contact-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MapPin size={18} />
              </div>
              <div>
                <div className="booking-contact-label">Location</div>
                <div className="booking-contact-value">
                  SmileKraft Clinic, Ambattur, Chennai
                </div>
              </div>
            </div>

            <div className="booking-contact-item">
              <div className="booking-contact-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Clock size={18} />
              </div>
              <div>
                <div className="booking-contact-label">Clinic Hours</div>
                <div className="booking-contact-value">
                  Mon – Sat: 10 AM – 1 PM & 4 PM – 9 PM
                </div>
              </div>
            </div>
          </div>

          {/* Quick Connect Form */}
          <div className="booking-form" style={{ background: 'var(--card-bg)' }}>
            <h3 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '12px' }}>
              Message <span className="gold">Us</span>
            </h3>
            <p className="form-subtitle" style={{ marginBottom: '30px' }}>
              Submit a quick query, and we'll reply directly on WhatsApp.
            </p>

            <form onSubmit={handleWhatsAppRedirect}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input type="text" id="contact-name" placeholder="John Doe" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-message">Your Query</label>
                  <textarea id="contact-message" placeholder="Ask us anything..." required style={{ height: '100px' }}></textarea>
                </div>
              </div>
              <button type="submit" className="form-submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <span>Connect on WhatsApp</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Google Maps */}
        <section className="reveal" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '30px' }}>
            <span className="section-label-line"></span>
            Our Location on Map
            <span className="section-label-line"></span>
          </div>
          <div style={{ position: 'relative', overflow: 'hidden', border: '1px solid var(--border-color)', height: '450px' }}>
            <iframe
              title="SmileKraft Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.006325515783!2d80.1496337!3d13.1250037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263b07d43b1a3%3A0x608009d6619f5133!2sSMILEKRAFT%20Dental%20%26%20Aesthetics!5e0!3m2!1sen!2sin!4v1782220000000!5m1!1e1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.8) contrast(1.1) invert(0.95)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
