import { useState, useEffect, useRef, useCallback } from 'react';

const TESTIMONIALS_DATA = [
  {
    quote: "I had a dental procedure done at SMILEKRAFT Dental under the care of Dr. Santosh and Dr. Priyadharshini, and the experience was excellent. The procedure was smooth, clearly explained, and handled with great care. Both doctors were professional and reassuring, and the overall service was outstanding. Very happy with the results and highly recommended.",
    avatar: "HK",
    name: "Hrushi Kesh",
    role: "Dental Patient",
    stars: 5,
  },
  {
    quote: "Recently visited SmileKraft Dental Hospital for my child’s treatment, and we had a wonderful experience! The clinic has a very kid-friendly environment, and the entire process was smooth and comforting for my little one. Special thanks to Dr. Priya ma'am for her patience, care, and gentle approach — you truly made the treatment stress-free and positive. Highly recommend SmileKraft!",
    avatar: "JW",
    name: "James White",
    role: "Parent of Pediatric Patient",
    stars: 5,
  },
  {
    quote: "Visited smilekraft and Dr.Priya treated my daughter cavity. After cavity filling she was able to eat without any issues. And Dr.Priya knows how to engage kids n get d process done. She is kids friendly. D environment was absolutely kids friendly.",
    avatar: "GP",
    name: "gaja priya",
    role: "Parent of Pediatric Patient",
    stars: 5,
  },
  {
    quote: "Visited SmileKraft Dental & Aesthetics for my child’s dental check-up during Kids Dental health campaign. The doctor was gentle, explained everything clearly, and made my child feel comfortable. Highly recommend this dental clinic in Ambattur.",
    avatar: "VR",
    name: "Victor Rayan",
    role: "Pediatric Check-up Patient",
    stars: 5,
  },
  {
    quote: "Had a great experience at SMILEKRAFT Dental & Aesthetics. Dr. Priya was very friendly and made me feel comfortable throughout the treatment and the clinic is aesthetically pleasing. Truly satisfied with my treatment. Thank you!",
    avatar: "PR",
    name: "Prathiksha",
    role: "Aesthetics Patient",
    stars: 5,
  },
  {
    quote: "I feel Smilekraft clinic is absolutely a friendly environment with skilled doctors. As someone like me with extremely SENSITIVE SKIN, I was very nervous about getting treated. Dr. Priyadarshini was fantastic. She suggested me for skin rejuvenation therapy. The procedure itself was comfortable and I experienced zero irritation afterward. My skin feels soothed, hydrated and genuinely looks brighter. Highly recommended👍",
    avatar: "SS",
    name: "Adv. Sandhiya Sudhakaran",
    role: "Skin Rejuvenation Patient",
    stars: 5,
  },
  {
    quote: "I recently underwent a dental procedure and am thoroughly impressed with the overall experience. Dr. Priya carried out the treatment with exceptional skill and patiently explained my dental condition in detail. The clinic’s thoughtful follow-up through review calls and timely reminder messages further reflects their commitment to patient well-being.",
    avatar: "SC",
    name: "Sangie Chweetie",
    role: "Dental Treatment Patient",
    stars: 5,
  },
  {
    quote: "I recently had a dental cleaning procedure done and I am extremely satisfied with the experience. The doctor did an excellent job and explained my dental issues very clearly. I truly appreciate her professionalism, care, and attention to detail. Highly recommended!",
    avatar: "MS",
    name: "Mr Sathy",
    role: "Dental Cleaning Patient",
    stars: 5,
  },
];

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoplayTimer = useRef(null);

  const goToSlide = useCallback((n) => {
    setCurrentSlide(n);
  }, []);

  const resetAutoplay = useCallback(() => {
    if (autoplayTimer.current) {
      clearInterval(autoplayTimer.current);
    }
    autoplayTimer.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5500);
  }, []);

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [resetAutoplay]);

  const handleDotClick = (i) => {
    goToSlide(i);
    resetAutoplay();
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    resetAutoplay();
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
    resetAutoplay();
  };

  return (
    <div className="testimonial-carousel reveal">
      <div 
        className="testimonial-track" 
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {TESTIMONIALS_DATA.map((t, idx) => (
          <div key={idx} className="testimonial-slide">
            <div className="testimonial-quote-icon" aria-hidden="true">"</div>
            <blockquote className="testimonial-text">
              {t.quote}
            </blockquote>
            <div className="testimonial-avatar" aria-hidden="true">{t.avatar}</div>
            <cite>
              <div className="testimonial-name">{t.name}</div>
              <div className="testimonial-role">{t.role}</div>
            </cite>
            <div className="testimonial-stars" aria-label={`${t.stars} out of 5 stars`}>
              {"★ ".repeat(t.stars).trim()}
            </div>
          </div>
        ))}
      </div>

      <div className="testimonial-nav">
        {TESTIMONIALS_DATA.map((_, i) => (
          <button
            key={i}
            className={`testimonial-dot ${i === currentSlide ? 'active' : ''}`}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>

      <div className="testimonial-arrows">
        <button 
          className="testimonial-arrow-btn" 
          aria-label="Previous testimonial"
          onClick={handlePrev}
        >
          ←
        </button>
        <button 
          className="testimonial-arrow-btn" 
          aria-label="Next testimonial"
          onClick={handleNext}
        >
          →
        </button>
      </div>
    </div>
  );
}
