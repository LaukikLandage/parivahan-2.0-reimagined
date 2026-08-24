import React from 'react';

export const PrototypeMarquee = () => {
  return (
    <div className="marquee-wrapper" aria-label="Conceptual Prototype Announcement">
      {/* Left 4px Tricolour Vertical Accent */}
      <div className="marquee-tricolour" aria-hidden="true">
        <span className="m-saffron"></span>
        <span className="m-white"></span>
        <span className="m-green"></span>
      </div>

      {/* Marquee Track Container */}
      <div className="marquee-track-wrap">
        <div className="marquee-track">
          {/* Item 1 */}
          <div className="marquee-item">
            <span className="marquee-label">CONCEPTUAL PROTOTYPE:</span>
            <span className="marquee-text">PARIVAHAN 2.0 is an independent citizen UI/UX redesign concept. Not an official replacement for government deployment.</span>
          </div>

          {/* Item 2 (Duplicate for Seamless Infinite Loop) */}
          <div className="marquee-item">
            <span className="marquee-label">CONCEPTUAL PROTOTYPE:</span>
            <span className="marquee-text">PARIVAHAN 2.0 is an independent citizen UI/UX redesign concept. Not an official replacement for government deployment.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
