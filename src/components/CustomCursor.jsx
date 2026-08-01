import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const coords = useRef({ mx: -100, my: -100, rx: -100, ry: -100 });
  const animationFrameId = useRef(null);

  useEffect(() => {
    // Check if device supports fine pointers (mouse)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e) => {
      coords.current.mx = e.clientX;
      coords.current.my = e.clientY;
      
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseDown = () => {
      if (ringRef.current) {
        ringRef.current.classList.add('click');
      }
    };

    const handleMouseUp = () => {
      if (ringRef.current) {
        ringRef.current.classList.remove('click');
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Set up hover event listeners for interactive elements
    const addHoverClass = () => {
      if (ringRef.current) ringRef.current.classList.add('hover');
    };
    const removeHoverClass = () => {
      if (ringRef.current) ringRef.current.classList.remove('hover');
    };

    const setupInteractiveListeners = () => {
      document.querySelectorAll('a, button, .service-card, .testimonial-dot, .testimonial-arrow-btn, .ba-slider').forEach((el) => {
        el.addEventListener('mouseenter', addHoverClass);
        el.addEventListener('mouseleave', removeHoverClass);
      });
    };

    // Run layout listeners and observe mutations for dynamically rendered items
    setupInteractiveListeners();
    const observer = new MutationObserver(setupInteractiveListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    // Smooth movement logic using requestAnimationFrame
    const updateRingPosition = () => {
      const c = coords.current;
      c.rx += (c.mx - c.rx) * 0.12;
      c.ry += (c.my - c.ry) * 0.12;
      
      if (ringRef.current) {
        ringRef.current.style.left = `${c.rx}px`;
        ringRef.current.style.top = `${c.ry}px`;
      }
      
      animationFrameId.current = requestAnimationFrame(updateRingPosition);
    };

    updateRingPosition();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationFrameId.current);
      observer.disconnect();
      document.querySelectorAll('a, button, .service-card, .testimonial-dot, .testimonial-arrow-btn, .ba-slider').forEach((el) => {
        el.removeEventListener('mouseenter', addHoverClass);
        el.removeEventListener('mouseleave', removeHoverClass);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
