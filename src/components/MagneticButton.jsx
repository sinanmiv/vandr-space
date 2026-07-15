import React, { useRef, useState } from 'react';

export default function MagneticButton({ children, className, onClick, ...props }) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    
    // Check user preferences for animation reduction
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const { clientX, clientY } = e;
    const boundingBox = buttonRef.current.getBoundingClientRect();
    
    // Calculate difference between cursor position and the button's center
    const x = clientX - (boundingBox.left + boundingBox.width / 2);
    const y = clientY - (boundingBox.top + boundingBox.height / 2);
    
    // Subtly translate within the bounding box (max 12px)
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <button
      ref={buttonRef}
      className={`magnetic-button ${className || ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: position.x === 0 && position.y === 0 
          ? 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)' // spring back animation
          : 'transform 0.1s ease-out'
      }}
      {...props}
    >
      {children}
    </button>
  );
}
