import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Smile, Sparkles, Flower2, Stethoscope, ShieldCheck,
  HeartHandshake, Award, Baby, Flame, Layers,
  Phone, Mail, MapPin, Clock, Activity
} from 'lucide-react';
import HeroCanvas from '../components/HeroCanvas';
import BASlider from '../components/BASlider';
import Testimonials from '../components/Testimonials';
import BookingForm from '../components/BookingForm';
import ClinicSlider from '../components/ClinicSlider';
import DraggableCarousel from '../components/DraggableCarousel';

import clinicAboutImg from '../assets/clinic-about.jpg';
import logoWhite from '../assets/logo-white.png';
import loaderLogo from '../assets/loader-logo.png';
import smileBefore from '../assets/transformations/smile-before.png';
import smileAfter from '../assets/transformations/smile-after.png';
import whiteningBefore from '../assets/transformations/whitening-before.png';
import whiteningAfter from '../assets/transformations/whitening-after.png';
import skinBefore from '../assets/transformations/skin-before.png';
import skinAfter from '../assets/transformations/skin-after.png';
import toothPainImg from '../assets/Targeted_Treatments/toothpain.jpg';
import missingTeethImg from '../assets/Targeted_Treatments/missingteeth.jpg';
import smileCorrectionImg from '../assets/Targeted_Treatments/smilecorrection.jpg';
import childrenDentistImg from '../assets/Targeted_Treatments/childrendentist.jpg';
import skinConcernImg from '../assets/Targeted_Treatments/skinconcern.jpg';
import facialAestheticsImg from '../assets/Targeted_Treatments/facialaesthetics.jpg';
import hairfallImg from '../assets/Targeted_Treatments/Hairfall&Thinning.jpg';
import teethWhiteningImg from '../assets/Targeted_Treatments/teethwhitening.jpg';
import clearAlignersImg from '../assets/Targeted_Treatments/ClearAligners&Braces.jpg';
import laserSkinImg from '../assets/Targeted_Treatments/LaserSkinResurfacing.jpg';
import scalpGfcImg from '../assets/Targeted_Treatments/Scalp&FollicleGFC.jpg';
import preventiveCleaningImg from '../assets/Targeted_Treatments/PreventiveDentalCleaning.jpg';

const CONCERNS = [
  {
    icon: <Stethoscope size={22} color="var(--gold-light)" />,
    title: "Tooth Pain or Decay",
    desc: "Experience relief with advanced, painless root canal treatment (RCT) using modern techniques.",
    image: toothPainImg
  },
  {
    icon: <Layers size={22} color="var(--gold-light)" />,
    title: "Missing Teeth",
    desc: "Restore function and confidence with dental implants, fixed teeth, and full mouth rehabilitation.",
    image: missingTeethImg
  },
  {
    icon: <Smile size={22} color="var(--gold-light)" />,
    title: "Smile Correction",
    desc: "Enhance your appearance with smile designing, veneers, teeth whitening, and invisible aligners.",
    image: smileCorrectionImg
  },
  {
    icon: <Baby size={22} color="var(--gold-light)" />,
    title: "Children’s Dentistry",
    desc: "Gentle, preventive, and stress-free dental care tailored for children with dedicated play corners.",
    image: childrenDentistImg
  },
  {
    icon: <Sparkles size={22} color="var(--gold-light)" />,
    title: "Skin Concerns",
    desc: "Target acne, pigmentation, dullness, and aging with clinically proven dermatological treatments.",
    image: skinConcernImg
  },
  {
    icon: <Flower2 size={22} color="var(--gold-light)" />,
    title: "Facial Aesthetics",
    desc: "Subtle, refined anti-aging enhancements using Botox, dermal fillers, PRP, mesotherapy, and skin boosters.",
    image: facialAestheticsImg
  },
  {
    icon: <Activity size={22} color="var(--gold-light)" />,
    title: "Hair Fall & Thinning",
    desc: "Scientifically guided treatments including PRP, GFC therapy, and scalp care protocols.",
    image: hairfallImg
  },
  {
    icon: <Sparkles size={22} color="var(--gold-light)" />,
    title: "Teeth Whitening & Brightening",
    desc: "Professional laser whitening and stain removal for a radiant, luminous smile in one visit.",
    image: teethWhiteningImg
  },
  {
    icon: <Smile size={22} color="var(--gold-light)" />,
    title: "Clear Aligners & Braces",
    desc: "Discreet orthodontic solutions and custom aligners to align crooked teeth effortlessly.",
    image: clearAlignersImg
  },
  {
    icon: <Flame size={22} color="var(--gold-light)" />,
    title: "Laser Skin Resurfacing",
    desc: "Advanced laser therapies for acne scar reduction, pore tightening, and skin rejuvenation.",
    image: laserSkinImg
  },
  {
    icon: <Activity size={22} color="var(--gold-light)" />,
    title: "Scalp & Follicle GFC",
    desc: "Growth Factor Concentrate (GFC) and regenerative scalp therapy to stimulate dense hair growth.",
    image: scalpGfcImg
  },
  {
    icon: <ShieldCheck size={22} color="var(--gold-light)" />,
    title: "Preventive Dental Cleaning",
    desc: "Comprehensive ultrasonic scaling, stain polishing, and gum health maintenance.",
    image: preventiveCleaningImg
  }
];

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  const [showPreloader, setShowPreloader] = useState(() => {
    if (window.__hasLoadedApp) {
      return false;
    }
    window.__hasLoadedApp = true;
    return true;
  });
  const [preloaderCounter, setPreloaderCounter] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  // ─── Preloader Logic ───
  useEffect(() => {
    if (!showPreloader) return;

    const preloaderTimeline = gsap.timeline({
      onComplete: () => {
        setShowPreloader(false);
      }
    });

    preloaderTimeline
      .to('.preloader-logo-img, .preloader-logo', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .to('.preloader-tagline', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.35')
      .to('.preloader-counter', { opacity: 1, duration: 0.3 }, '-=0.2')
      .to({ val: 0 }, {
        val: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: function () {
          setPreloaderCounter(Math.round(this.targets()[0].val));
        }
      })
      .to('#preloader', {
        yPercent: -100,
        duration: 1.1,
        ease: 'power4.inOut',
        delay: 0.25
      })
      .set('#preloader', { display: 'none' });
  }, [showPreloader]);

  // ─── GSAP Scroll & Entrance Animations ───
  useGSAP(() => {
    // Scroll reveal animations
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 60 },
        {
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            toggleActions: 'play none none reverse'
          },
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'expo.out'
        }
      );
    });

    gsap.utils.toArray('.reveal-left').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -80 },
        {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          },
          opacity: 1,
          x: 0,
          duration: 1.6,
          ease: 'expo.out'
        }
      );
    });

    gsap.utils.toArray('.reveal-right').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: 80 },
        {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          },
          opacity: 1,
          x: 0,
          duration: 1.6,
          ease: 'expo.out'
        }
      );
    });

    // Hero title text slide-up reveal
    if (!showPreloader) {
      gsap.timeline()
        .to('.hero-label', { opacity: 1, duration: 0.9, ease: 'power3.out' })
        .to('.hero-title-line span', {
          y: 0,
          duration: 1.3,
          ease: 'power4.out',
          stagger: 0.14
        }, '-=0.5')
        .to('.hero-since', { opacity: 0.8, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8')
        .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.65')
        .to('.hero-buttons', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.55')
        .to('.hero-scroll', { opacity: 0.5, duration: 1, ease: 'power3.out' }, '-=0.4');
    }

    // Hero Scroll Parallax
    gsap.to('.hero-content', {
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      y: 180,
      opacity: 0
    });

    // Statistics Counter Animation
    gsap.utils.toArray('.stat-number').forEach((el) => {
      const targetVal = parseInt(el.getAttribute('data-target'));
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter() {
          const counterObj = { val: 0 };
          gsap.to(counterObj, {
            val: targetVal,
            duration: 2.8,
            ease: 'power2.out',
            onUpdate() {
              const currentVal = Math.round(counterObj.val);
              el.textContent = (targetVal >= 1000 ? currentVal.toLocaleString() : currentVal) + '+';
            }
          });
        }
      });
    });

    // Magnetic CTA Button Pull effect
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta');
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

    // Route scrolling from other pages (Navbar link redirections)
    if (location.state?.scrollToReviews) {
      setTimeout(() => {
        const reviewsSec = document.getElementById('testimonials');
        if (reviewsSec) {
          reviewsSec.scrollIntoView({ behavior: 'smooth' });
        }
        // clear route state
        window.history.replaceState({}, document.title);
      }, 300);
    }
  }, { scope: containerRef, dependencies: [showPreloader, location] });

  // ─── Service Card Perspective Tilt Handlers ───
  const handleCardMouseMove = (e, index) => {
    const card = document.getElementById(`service-card-${index}`);
    if (!card) return;
    const r = card.getBoundingClientRect();
    const cx = r.width / 2, cy = r.height / 2;
    const rx = (e.clientY - r.top - cy) / cy * -6;
    const ry = (e.clientX - r.left - cx) / cx * 6;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`;
  };

  const handleCardMouseLeave = (index) => {
    const card = document.getElementById(`service-card-${index}`);
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    card.style.transition = 'transform 0.55s cubic-bezier(0.16,1,0.3,1)';
    setTimeout(() => {
      if (card) card.style.transition = '';
    }, 550);
  };

  const SERVICES = [
    { num: '01', title: 'Dental Services', desc: 'From painless single-sitting root canals and dental implants to digital smile designing and cosmetic veneers.' },
    { num: '02', title: 'Skin & Aesthetic Treatments', desc: 'Botox, dermal fillers, PRP/GFC skin rejuvenation, chemical peels, and anti-aging solutions.' },
    { num: '03', title: 'Hair Treatments', desc: 'Dermatologist-guided PRP hair restoration, Growth Factor Concentrate (GFC) therapy, and scalp care programs.' }
  ];

  return (
    <div ref={containerRef}>
      {/* Preloader */}
      {showPreloader && (
        <div className="preloader" id="preloader" role="status" aria-label="Loading SmileKraft experience">
          <img
            src={loaderLogo}
            alt="SmileKraft Logo"
            className="preloader-logo-img"
            style={{ width: '200px', maxWidth: '85vw', height: 'auto', marginBottom: '8px', opacity: 0, transform: 'translateY(20px)', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))' }}
          />
          <div className="preloader-logo" style={{ opacity: 0, transform: 'translateY(20px)' }}>SmileKraft</div>
          <div className="preloader-tagline" style={{ opacity: 0, transform: 'translateY(10px)' }}>Dental & Aesthetics</div>
          <div className="preloader-line">
            <div className="preloader-line-fill" style={{ width: `${preloaderCounter}%` }} />
          </div>
          <div className="preloader-counter" style={{ opacity: 0 }}>{preloaderCounter}</div>
        </div>
      )}

      {/* 3D Canvas Scene */}
      <HeroCanvas />

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-label" style={{ opacity: 0 }}>
            <span className="hero-label-line"></span>
            LUXURY DENTAL & SKIN AESTHETICS
            <span className="hero-label-line"></span>
          </div>
          <h1 className="hero-title">
            <span className="hero-title-line">
              <span style={{ transform: showPreloader ? 'translateY(110%)' : 'translateY(0)' }}>Crafting</span>
            </span>
            <span className="hero-title-line">
              <span className="gold" style={{ transform: showPreloader ? 'translateY(110%)' : 'translateY(0)' }}>Confident</span>
            </span>
            <span className="hero-title-line">
              <span className="italic" style={{ transform: showPreloader ? 'translateY(110%)' : 'translateY(0)' }}>Smiles</span>
            </span>
          </h1>
          <div className="hero-since" style={{ fontSize: '0.9rem', letterSpacing: '0.35em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '32px', opacity: 0, transform: 'translateY(15px)' }}>Since 2013</div>
          <p className="hero-subtitle" style={{ opacity: 0, transform: 'translateY(25px)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '12px 18px', width: '100%', maxWidth: '900px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Smile size={20} strokeWidth={1.5} color="var(--gold-light)" />
              Dental
            </span>
            <span style={{ color: 'var(--gold)', opacity: 0.3 }}>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} strokeWidth={1.5} color="var(--gold-light)" />
              Skin & Hair
            </span>
            <span style={{ color: 'var(--gold)', opacity: 0.3 }}>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Flower2 size={20} strokeWidth={1.5} color="var(--gold-light)" />
              Cosmetology
            </span>
            <span style={{ color: 'var(--gold)', opacity: 0.3 }}>—</span>
            <span style={{ color: 'var(--gray)', fontWeight: 400 }}>all under one roof!</span>
          </p>
          <div className="hero-buttons" style={{ opacity: 0, transform: 'translateY(25px)' }}>
            <button className="btn-primary" id="btn-explore" onClick={() => navigate('/treatments')}>
              <span>Explore Services</span>
            </button>
            <button className="btn-secondary" id="btn-consultation" onClick={() => window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank')}>
              Book Consultation
            </button>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true" style={{ opacity: 0 }}>
          <span className="hero-scroll-text">Scroll</span>
          <div className="hero-scroll-line"></div>
        </div>
      </header>

      <main>
        {/* Marquee Ticker */}
        <section className="marquee-section" aria-label="Our treatments at a glance">
          <div className="marquee-track">
            {Array(2).fill(null).map((_, groupIdx) => (
              <span key={groupIdx} style={{ display: 'flex' }}>
                <span className="marquee-item">Invisalign Clear Aligners <span className="marquee-dot"></span></span>
                <span className="marquee-item">Smile Designing <span className="marquee-dot"></span></span>
                <span className="marquee-item">HydraFacial <span className="marquee-dot"></span></span>
                <span className="marquee-item">Dental Implants <span className="marquee-dot"></span></span>
                <span className="marquee-item">Acne / Scar Treatment <span className="marquee-dot"></span></span>
                <span className="marquee-item">Teeth Whitening <span className="marquee-dot"></span></span>
                <span className="marquee-item">Skin Brightening / De-Tan <span className="marquee-dot"></span></span>
                <span className="marquee-item">Wisdom Tooth Extraction <span className="marquee-dot"></span></span>
                <span className="marquee-item">Skin Rejuvenation <span className="marquee-dot"></span></span>
                <span className="marquee-item">Gum Care Treatments <span className="marquee-dot"></span></span>
                <span className="marquee-item">PRP / GFC Hair Growth Treatment <span className="marquee-dot"></span></span>
                <span className="marquee-item">Veneers & Crowns <span className="marquee-dot"></span></span>
                <span className="marquee-item">Eyebrow Microblading <span className="marquee-dot"></span></span>
                <span className="marquee-item">Pediatric Dentistry <span className="marquee-dot"></span></span>
                <span className="marquee-item">Lip Micropigmentation / Lip Blush <span className="marquee-dot"></span></span>
                <span className="marquee-item">Orthopedic / Jaw Growth Modification Procedure  <span className="marquee-dot"></span></span>
                <span className="marquee-item">Scalp Micropigmentation  <span className="marquee-dot"></span></span>
              </span>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="section about" id="about">
          <div className="about-grid">
            <div className="about-visual reveal-left">
              <div className="about-image-main" style={{ background: 'transparent', padding: 0 }}>
                <ClinicSlider />
              </div>

              {/* Integrated Compact Stats Counter */}
              <div className="about-stats-container">
                <div className="about-stat-item">
                  <div className="about-stat-number stat-number" data-target="15">0+</div>
                  <div className="about-stat-label">Years Experience</div>
                </div>
                <div className="about-stat-item">
                  <div className="about-stat-number stat-number" data-target="10000">0+</div>
                  <div className="about-stat-label">Happy Patients</div>
                </div>
                <div className="about-stat-item">
                  <div className="about-stat-number stat-number" data-target="25">0+</div>
                  <div className="about-stat-label">Expert Specialists</div>
                </div>
                <div className="about-stat-item">
                  <div className="about-stat-number stat-number" data-target="50">0+</div>
                  <div className="about-stat-label">Treatments Available</div>
                </div>
              </div>
            </div>

            <div className="about-text reveal-right">
              <div className="section-label">
                <span className="section-label-line"></span>
                About SmileKraft
              </div>
              <h2 className="section-title">
                SmileKraft <span className="gold">Dental & Aesthetics</span>
              </h2>
              <p className="about-desc">
                SmileKraft Dental & Aesthetics is a modern dental and aesthetic clinic located in the heart of Ambattur, Chennai.
                At SmileKraft Dental & Aesthetics, we believe every smile reflects confidence, health, and individuality.
                Our approach is centered on delivering pain-free treatments, natural results, and long-term patient satisfaction.
                We bring together advanced dentistry, aesthetic medicine, and dermatology to offer a comprehensive, patient-focused experience under one roof.
              </p>
              <ul className="about-features">
                <li>Pain-free and precise dental treatments</li>
                <li>Natural, aesthetically balanced results</li>
                <li>Advanced skin and hair solutions</li>
                <li>Personalized treatment plans for every patient</li>
              </ul>
              <button className="btn-primary" id="btn-discover" onClick={() => navigate('/team')}>
                <span>Meet Our Team</span>
              </button>
            </div>
          </div>

          {/* Why Patients Choose SmileKraft */}
          <div className="reveal" style={{ marginTop: '45px', paddingTop: '30px', borderTop: '1px solid rgba(212,175,55,0.08)' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>
              <span className="section-label-line"></span>
              Why Choose SmileKraft
              <span className="section-label-line"></span>
            </div>
            <h3 className="section-title" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '24px' }}>
              Designed for Your <span className="gold">Comfort & Care</span>
            </h3>
            <div className="why-choose-grid">
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '30px', transition: 'transform 0.3s' }} className="service-card">
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.1rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Stethoscope size={18} color="var(--gold-light)" /> Clinical Mastery
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '0.88rem', lineHeight: '1.6' }}>Experienced team with 10–35+ years of clinical expertise across dentistry, dermatology, and aesthetics.</p>
              </div>
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '30px', transition: 'transform 0.3s' }} className="service-card">
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.1rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <ShieldCheck size={18} color="var(--gold-light)" /> Strict Safety
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '0.88rem', lineHeight: '1.6' }}>Modern technology combined with strict sterilization protocols to ensure maximum safety and clinical hygiene.</p>
              </div>
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '30px', transition: 'transform 0.3s' }} className="service-card">
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.1rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <HeartHandshake size={18} color="var(--gold-light)" /> Patient-First
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '0.88rem', lineHeight: '1.6' }}>An ethical, transparent approach focused on simple, less-invasive treatment paths tailored to your real concerns.</p>
              </div>
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '30px', transition: 'transform 0.3s' }} className="service-card">
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.1rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Smile size={18} color="var(--gold-light)" /> Anxiety-Free
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '0.88rem', lineHeight: '1.6' }}>A comfortable, spa-like environment designed to eliminate clinical anxiety and make your visit relaxing.</p>
              </div>
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '30px', transition: 'transform 0.3s' }} className="service-card">
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.1rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Award size={18} color="var(--gold-light)" /> Trusted Care
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '0.88rem', lineHeight: '1.6' }}>Widely trusted by patients across Chennai for consistent results, clinical excellence, and natural outcomes.</p>
              </div>
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '30px', transition: 'transform 0.3s' }} className="service-card">
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.1rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Baby size={18} color="var(--gold-light)" /> Kids Friendly
                </h4>
                <p style={{ color: 'var(--gray)', fontSize: '0.88rem', lineHeight: '1.6' }}>Gentle consultations with story-telling, calming environments, and a dedicated, cute play corner for kids.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Core Services Section (Placed right below About Us) */}
        <section className="section services" id="services">
          <div className="services-header">
            <div className="section-label reveal">
              <span className="section-label-line"></span>
              Our Core Services
            </div>
            <h2 className="section-title reveal">
              Comprehensive <span className="gold">Dental</span><br />& Aesthetic Solutions
            </h2>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            {SERVICES.map((s, idx) => (
              <div
                key={idx}
                className="service-card reveal"
                id={`service-card-${idx}`}
                onMouseMove={(e) => handleCardMouseMove(e, idx)}
                onMouseLeave={() => handleCardMouseLeave(idx)}
              >
                <div className="service-number">{s.num}</div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
                <a href="/treatments" onClick={(e) => { e.preventDefault(); navigate('/treatments'); }} className="service-link" aria-label={`Learn more about ${s.title}`}>
                  Learn More <span className="service-arrow"></span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Your Concerns, Our Solutions Section */}
        <section className="section concerns" id="concerns" style={{ background: 'var(--navy-deep)' }}>
          <div className="services-header">
            <div className="section-label reveal">
              <span className="section-label-line"></span>
              Your Concerns, Our Solutions
            </div>
            <h2 className="section-title reveal">
              Targeted Treatments for <span className="gold">Your Needs</span>
            </h2>
          </div>
          <div className="reveal">
            <DraggableCarousel items={CONCERNS} />
          </div>
        </section>

        {/* Before / After Transformations */}
        <section className="section gallery" id="gallery">
          <div className="gallery-header">
            <div className="section-label reveal" style={{ justifyContent: 'center' }}>
              <span className="section-label-line"></span>
              Transformations
              <span className="section-label-line"></span>
            </div>
            <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
              Real <span className="gold">Results</span>, Real Smiles
            </h2>
          </div>
          <div className="gallery-grid">
            <BASlider id={1} caseLabel="Smile Design — Porcelain Veneers" beforeImg={smileBefore} afterImg={smileAfter} />
            <BASlider id={2} caseLabel="Teeth Whitening — Laser Treatment" beforeImg={whiteningBefore} afterImg={whiteningAfter} />
            <BASlider id={3} caseLabel="Skin Rejuvenation — Anti-Aging" beforeImg={skinBefore} afterImg={skinAfter} />
          </div>
        </section>

        {/* Testimonials section */}
        <section className="section testimonials" id="testimonials">
          <div className="testimonials-header">
            <div className="section-label reveal" style={{ justifyContent: 'center' }}>
              <span className="section-label-line"></span>
              Testimonials
              <span className="section-label-line"></span>
            </div>
            <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
              What Our <span className="gold">Patients</span> Say
            </h2>
          </div>
          <Testimonials />
        </section>

        {/* Inline Booking Form */}
        <section className="section booking" id="booking">
          <div className="booking-container">
            <div className="reveal-left">
              <div className="booking-info">
                <div className="section-label">
                  <span className="section-label-line"></span>
                  Book Appointment
                </div>
                <h2>
                  Begin Your <span className="gold">Transformation</span> Today
                </h2>
                <p>
                  Schedule a complimentary consultation and let our expert team
                  craft your personalized treatment plan. Your journey to a
                  perfect smile starts here.
                </p>
                <div className="booking-contact-item">
                  <div className="booking-contact-icon" aria-hidden="true" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={16} />
                  </div>
                  <div>
                    <div className="booking-contact-label">Phone & WhatsApp</div>
                    <div className="booking-contact-value">+91 96000 88199</div>
                  </div>
                </div>
                <div className="booking-contact-item">
                  <div className="booking-contact-icon" aria-hidden="true" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={16} />
                  </div>
                  <div>
                    <div className="booking-contact-label">Email</div>
                    <div className="booking-contact-value">thesmilekraft2013@gmail.com</div>
                  </div>
                </div>
                <div className="booking-contact-item">
                  <div className="booking-contact-icon" aria-hidden="true" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="booking-contact-label">Location</div>
                    <div className="booking-contact-value">SmileKraft Clinic, Ambattur, Chennai</div>
                  </div>
                </div>
                <div className="booking-contact-item">
                  <div className="booking-contact-icon" aria-hidden="true" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={16} />
                  </div>
                  <div>
                    <div className="booking-contact-label">Hours</div>
                    <div className="booking-contact-value">Mon – Sat: 10 AM – 1 PM & 4 PM – 9 PM</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-right">
              <div className="booking-form" id="bookingFormWrapper">
                <BookingForm />
              </div>
            </div>
          </div>
        </section>

        {/* Global CTA */}
        <section className="cta-section" id="contact">
          <h2 className="cta-title reveal">
            Ready to <span className="gold">Transform</span><br />Your Smile?
          </h2>
          <p className="cta-desc reveal">
            Book your complimentary consultation today and discover
            how SmileKraft can help you achieve the smile of your dreams.
          </p>
          <button className="btn-primary reveal" id="btn-free-consultation" aria-label="Book a free consultation" onClick={() => window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20free%20consultation.', '_blank')}>
            <span>Book Free Consultation</span>
          </button>
        </section>
      </main>
    </div>
  );
}
