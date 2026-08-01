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
    
    // Clear error message when user starts typing/editing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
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
      setSubmitted(true);
      // Trigger a smooth entry animation for the success wrapper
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
      <div className="form-success show" id="formSuccess">
        <div className="form-success-icon" aria-hidden="true">✓</div>
        <h4>Appointment Requested!</h4>
        <p>Thank you for choosing SmileKraft. Our team will contact you within 24 hours to confirm your appointment.</p>
      </div>
    );
  }

  return (
    <form id="bookingForm" onSubmit={handleSubmit}>
      <h3>Book <span className="gold">Consultation</span></h3>
      <p className="form-subtitle">Fill in your details and we'll get back within 24 hours.</p>
      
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
            placeholder="+91 98765 43210"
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
        Book Appointment
      </button>
    </form>
  );
}
