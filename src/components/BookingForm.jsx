import { useState } from 'react';
import gsap from 'gsap';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    service: '',
    message: '',
  });

  const [errors, setErrors] = useState({
    name: false,
    phone: false,
    email: false,
    service: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [waLink, setWaLink] = useState('');

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim().length >= 2;
      case 'phone':
        return /^\+?[\d\s-]{8,15}$/.test(value.trim());
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
      case 'service':
        return value !== '';
      default:
        return true;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleDirectWhatsApp = () => {
    window.open('https://wa.me/919600088199?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      name: !validateField('name', formData.name),
      phone: !validateField('phone', formData.phone),
      email: !validateField('email', formData.email),
      service: !validateField('service', formData.service),
    };

    setErrors(newErrors);

    const isValid = !Object.values(newErrors).some((isErr) => isErr);

    if (isValid) {
      const text = `Hi SmileKraft Dental & Aesthetics, I would like to book an appointment.\n\n👤 Name: ${formData.name}\n📞 Phone: ${formData.phone}\n✉️ Email: ${formData.email}\n🩺 Service: ${formData.service}\n📅 Preferred Date: ${formData.date || 'Flexible'}\n💬 Note: ${formData.message || 'N/A'}`;
      const url = `https://wa.me/919600088199?text=${encodeURIComponent(text)}`;
      
      setWaLink(url);
      setSubmitted(true);

      // Open WhatsApp automatically
      window.open(url, '_blank');

      setTimeout(() => {
        const successEl = document.getElementById('formSuccess');
        if (successEl) {
          gsap.from(successEl, { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
        }
      }, 50);
    }
  };

  if (submitted) {
    return (
      <div className="form-success show" id="formSuccess" style={{ textAlign: 'center', padding: '30px' }}>
        <div className="form-success-icon" aria-hidden="true" style={{ fontSize: '2.5rem', color: 'var(--gold-light)', marginBottom: '15px' }}>✓</div>
        <h4 style={{ color: 'var(--gold-bright)', fontSize: '1.4rem', marginBottom: '10px' }}>Booking Details Submitted!</h4>
        <p style={{ color: 'var(--gray)', fontSize: '0.92rem', marginBottom: '20px', lineHeight: '1.6' }}>
          We are redirecting you to WhatsApp to connect directly with our clinic receptionist (+91 96000 88199).
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => window.open(waLink, '_blank')}
          style={{ width: '100%', padding: '16px' }}
        >
          <span>Open WhatsApp Now 💬</span>
        </button>
      </div>
    );
  }

  return (
    <form id="bookingForm" onSubmit={handleSubmit}>
      <h3>Book <span className="gold">Consultation</span></h3>
      <p className="form-subtitle">Fill in your details to submit or message us directly via WhatsApp (+91 96000 88199).</p>
      
      {/* Direct WhatsApp Quick Booking Pill */}
      <div style={{ marginBottom: '24px' }}>
        <button
          type="button"
          onClick={handleDirectWhatsApp}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '14px 20px',
            fontWeight: '600',
            fontSize: '0.85rem',
            letterSpacing: '0.04em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: '0 8px 25px rgba(37, 211, 102, 0.25)',
            cursor: 'pointer',
            transition: 'transform 0.3s ease'
          }}
        >
          <span>💬 Instant WhatsApp Booking (+91 96000 88199)</span>
        </button>
      </div>

      <div style={{ textAlign: 'center', margin: '16px 0', position: 'relative' }}>
        <span style={{ background: 'var(--navy-deep)', padding: '0 12px', color: 'var(--gray)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          or fill form below
        </span>
      </div>

      <div className="form-row">
        <div className={`form-group ${errors.name ? 'error' : ''}`} id="nameGroup">
          <label htmlFor="booking-name">Full Name *</label>
          <input
            type="text"
            id="booking-name"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <span className="error-msg">Please enter your name (min 2 characters)</span>
        </div>
        
        <div className={`form-group ${errors.phone ? 'error' : ''}`} id="phoneGroup">
          <label htmlFor="booking-phone">Phone *</label>
          <input
            type="tel"
            id="booking-phone"
            name="phone"
            placeholder="+91 96000 88199"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
          <span className="error-msg">Enter a valid phone number</span>
        </div>
      </div>

      <div className="form-row">
        <div className={`form-group ${errors.email ? 'error' : ''}`} id="emailGroup">
          <label htmlFor="booking-email">Email *</label>
          <input
            type="email"
            id="booking-email"
            name="email"
            placeholder="you@email.com"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <span className="error-msg">Enter a valid email address</span>
        </div>
        
        <div className="form-group">
          <label htmlFor="booking-date">Preferred Date</label>
          <input
            type="date"
            id="booking-date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div className="form-row full">
        <div className={`form-group ${errors.service ? 'error' : ''}`} id="serviceGroup">
          <label htmlFor="booking-service">Service Interested In *</label>
          <select
            id="booking-service"
            name="service"
            value={formData.service}
            onChange={handleInputChange}
            required
          >
            <option value="">Select a service...</option>
            <option value="Smile Design">Smile Design</option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Teeth Whitening">Teeth Whitening</option>
            <option value="Skin Rejuvenation">Skin Rejuvenation</option>
            <option value="Botox & Fillers">Botox & Fillers</option>
            <option value="Laser Treatment">Laser Treatment</option>
            <option value="Pediatric Dentistry">Pediatric Dentistry</option>
            <option value="General Consultation">General Consultation</option>
          </select>
          <span className="error-msg">Please select a service</span>
        </div>
      </div>

      <div className="form-row full">
        <div className="form-group">
          <label htmlFor="booking-message">Message (Optional)</label>
          <textarea
            id="booking-message"
            name="message"
            placeholder="Tell us about your goals..."
            value={formData.message}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <button type="submit" className="form-submit" id="btn-submit-booking">
        Submit & Open WhatsApp
      </button>
    </form>
  );
}
