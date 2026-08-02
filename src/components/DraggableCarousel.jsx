import { useRef, useEffect, useState } from 'react';
import './DraggableCarousel.css';

export default function DraggableCarousel({ items = [] }) {
  const containerRef = useRef(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [hoveredCardIdx, setHoveredCardIdx] = useState(null);

  // Repeat items for endless infinite drag & scroll
  const displayItems = [...items, ...items, ...items, ...items];

  // Infinite continuous auto-scroll loop
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;

    const scrollStep = () => {
      if (!isMouseDown && hoveredCardIdx === null && container) {
        container.scrollLeft += 0.9;

        const maxScroll = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScroll - 4) {
          // Seamless wrap around when reaching the end
          container.scrollLeft = Math.floor(container.scrollWidth / 4);
        }
      }
      animationFrameId = requestAnimationFrame(scrollStep);
    };

    animationFrameId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isMouseDown, hoveredCardIdx]);

  const handleMouseDown = (e) => {
    const container = containerRef.current;
    if (!container) return;
    setIsMouseDown(true);
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    const container = containerRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    container.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsMouseDown(false);
  };

  return (
    <div className="draggable-carousel-wrapper">
      <div
        className="draggable-carousel-container"
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {displayItems.map((c, idx) => (
          <div 
            className="draggable-card" 
            key={idx} 
            tabIndex={0}
            onMouseEnter={() => setHoveredCardIdx(idx)}
            onMouseLeave={() => setHoveredCardIdx(null)}
          >
            <img src={c.image} alt={c.title} className="draggable-card-img" />
            <div className="draggable-card-gradient" />
            <div className="draggable-card-content">
              <div className="draggable-card-header">
                {c.icon}
                <h3 className="draggable-card-title">{c.title}</h3>
              </div>
              <p className="draggable-card-desc">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
