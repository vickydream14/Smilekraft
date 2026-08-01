import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">SmileKraft</div>
          <p className="footer-brand-desc">
            Premium dental and aesthetic care that combines luxury
            with accessibility. Your smile, our craft.
          </p>
        </div>
        <div>
          <div className="footer-heading">Quick Links</div>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/team">Our Team</Link></li>
            <li><Link to="/treatments">Treatments</Link></li>
            <li><Link to="/booking">Booking</Link></li>
          </ul>
        </div>
        <div>
          <div className="footer-heading">Services</div>
          <ul className="footer-links">
            <li><Link to="/treatments">Dental Implants</Link></li>
            <li><Link to="/treatments">Root Canal Treatment</Link></li>
            <li><Link to="/treatments">Smile Designing</Link></li>
            <li><Link to="/treatments">Skin Rejuvenation</Link></li>
            <li><Link to="/treatments">Hair Restoration</Link></li>
          </ul>
        </div>
        <div>
          <div className="footer-heading">Contact</div>
          <ul className="footer-links">
            <li>
              <a href="tel:+919876543210" aria-label="Call us at +91 98765 43210">
                +91 98765 43210
              </a>
            </li>
            <li>
              <a href="mailto:hello@smilekraft.com" aria-label="Email us at hello@smilekraft.com">
                hello@smilekraft.com
              </a>
            </li>
            <li>
              <address style={{ fontStyle: 'normal', fontSize: '0.83rem', color: 'var(--gray)', lineHeight: '1.75' }}>
                SmileKraft Clinic, Ambattur, Chennai
              </address>
            </li>
            <li>
              <span style={{ fontSize: '0.83rem', color: 'var(--gray)' }}>
                Mon – Sat: 9am – 8pm
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2026 SmileKraft Dental & Aesthetics. All rights reserved.</span>
        <div className="footer-social">
          <a href="#" aria-label="Follow us on Instagram">Instagram</a>
          <a href="#" aria-label="Follow us on Facebook">Facebook</a>
          <a href="#" aria-label="Follow us on LinkedIn">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
