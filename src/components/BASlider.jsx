import { useState, useRef, useEffect } from 'react';

export default function BASlider({ caseLabel, beforeText = "Before", afterText = "After", beforeImg, afterImg, id }) {
  const [sliderPct, setSliderPct] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const touchStart = useRef({ x: 0, y: 0 });
  const isSwipeDirectionLocked = useRef(null); // 'horizontal', 'vertical', or null

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(5, Math.min(95, pct));
    setSliderPct(pct);
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    updatePosition(e.clientX);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging.current) {
        updatePosition(e.clientX);
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleTouchStart = (e) => {
    isDragging.current = true;
    const touch = e.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
    isSwipeDirectionLocked.current = null;
    updatePosition(touch.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;

    // Detect gesture direction on swipe threshold (5px)
    if (isSwipeDirectionLocked.current === null) {
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      if (absDx > 5 || absDy > 5) {
        if (absDx > absDy) {
          isSwipeDirectionLocked.current = 'horizontal';
        } else {
          isSwipeDirectionLocked.current = 'vertical';
          isDragging.current = false; // Release lock for native vertical scroll
          return;
        }
      }
    }

    if (isSwipeDirectionLocked.current === 'horizontal') {
      // Prevent browser default gestures (like side-swipes or refreshing)
      if (e.cancelable) e.preventDefault();
      updatePosition(touch.clientX);
    }
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    isSwipeDirectionLocked.current = null;
  };

  return (
    <div className="reveal-scale">
      <div 
        ref={containerRef} 
        className="ba-slider" 
        data-slider={id}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* After component background */}
        <div 
          className="ba-after" 
          style={{ 
            fontSize: '1.1rem',
            ...(afterImg ? { backgroundImage: `url(${afterImg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) 
          }}
        >
          {!afterImg && afterText}
        </div>
        
        {/* Before component background with dynamic clip-path */}
        <div 
          className="ba-before" 
          style={{ 
            fontSize: '1.1rem',
            clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
            ...(beforeImg ? { backgroundImage: `url(${beforeImg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) 
          }}
        >
          {!beforeImg && beforeText}
        </div>

        {/* Dynamic Handle line */}
        <div 
          className="ba-handle" 
          style={{ left: `${sliderPct}%` }}
        />

        <span className="ba-label before">Before</span>
        <span className="ba-label after">After</span>
      </div>
      <div className="ba-case-label">{caseLabel}</div>
    </div>
  );
}
