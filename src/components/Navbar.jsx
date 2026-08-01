import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync theme to document body class
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Close mobile menu on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`} id="mainNav" role="navigation" aria-label="Main Navigation">
        <Link to="/" className="nav-logo" aria-label="SmileKraft Home">
          SmileKraft <span>Dental & Aesthetics</span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" style={location.pathname === '/' ? { color: 'var(--gold-light)' } : {}}>Home</Link>
          </li>
          <li>
            <Link to="/treatments" style={location.pathname === '/treatments' ? { color: 'var(--gold-light)' } : {}}>Treatments</Link>
          </li>
          <li>
            <Link to="/team" style={location.pathname === '/team' ? { color: 'var(--gold-light)' } : {}}>Our Team</Link>
          </li>
          <li>
            <Link to="/reviews" style={location.pathname === '/reviews' ? { color: 'var(--gold-light)' } : {}}>Reviews</Link>
          </li>
          <li>
            <Link to="/contact" style={location.pathname === '/contact' ? { color: 'var(--gold-light)' } : {}}>Contact</Link>
          </li>
        </ul>

        <div className="nav-right">
          <button 
            className="theme-toggle-btn"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            style={{ marginRight: '8px' }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="nav-cta"
            id="btn-book-now"
            aria-label="Book an appointment via WhatsApp"
            onClick={() => window.open('https://wa.me/919876543210?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank')}
          >
            <span>Book Now</span>
          </button>

          <button
            className="nav-hamburger"
            id="menuToggle"
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span style={isMenuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
            <span style={isMenuOpen ? { opacity: 0 } : {}} />
            <span style={isMenuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}
        id="mobileMenu"
        aria-hidden={!isMenuOpen}
      >
        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
        <Link to="/treatments" onClick={() => setIsMenuOpen(false)}>Treatments</Link>
        <Link to="/team" onClick={() => setIsMenuOpen(false)}>Our Team</Link>
        <Link to="/reviews" onClick={() => setIsMenuOpen(false)}>Reviews</Link>
        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
        <button
          className="btn-primary"
          style={{ marginTop: '20px' }}
          aria-label="Book Now via WhatsApp"
          onClick={() => {
            setIsMenuOpen(false);
            window.open('https://wa.me/919876543210?text=Hi%20SmileKraft,%20I%20would%20like%20to%20book%20a%20consultation.', '_blank');
          }}
        >
          <span>Book Now</span>
        </button>
      </div>
    </>
  );
}
