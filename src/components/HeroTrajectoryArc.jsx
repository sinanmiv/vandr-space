import React from 'react';

export default function HeroTrajectoryArc() {
  return (
    <div className="trajectory-arc-container">
      <svg
        viewBox="0 0 400 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="trajectory-arc-svg"
      >
        {/* Underlay dash trajectory */}
        <path
          d="M 60 40 C 180 140, 360 220, 320 520"
          stroke="var(--accent-color)"
          strokeWidth="1"
          strokeOpacity="0.2"
          strokeDasharray="4,6"
        />
        {/* Main solid Bezier trajectory arc */}
        <path
          d="M 90 90 Q 290 220, 210 460"
          stroke="var(--accent-color)"
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />
        {/* Two small brass dots at the endpoints of the trajectory */}
        <circle cx="90" cy="90" r="4.5" fill="var(--brass)" />
        <circle cx="210" cy="460" r="4.5" fill="var(--brass)" />
      </svg>
    </div>
  );
}
