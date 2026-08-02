import { useState } from 'react';
import { Wrench, X } from 'lucide-react';

export default function ConstructionBanner({ onDismiss }) {
  const [isVisible, setIsVisible] = useState(() => {
    return sessionStorage.getItem('hideConstructionBanner') !== 'true';
  });

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('hideConstructionBanner', 'true');
    if (onDismiss) {
      onDismiss();
    }
  };

  if (!isVisible) return null;

  return (
    <div className="construction-banner" role="status" aria-live="polite">
      <div className="construction-banner-content">
        <span className="construction-badge">
          <Wrench size={13} className="construction-icon" />
          <span>Under Construction</span>
        </span>
        <p className="construction-text">
          Our website is currently under development to serve you better.
        </p>
      </div>
      <button
        className="construction-close-btn"
        onClick={handleDismiss}
        aria-label="Dismiss notice"
        title="Dismiss notice"
      >
        <X size={15} />
      </button>
    </div>
  );
}
