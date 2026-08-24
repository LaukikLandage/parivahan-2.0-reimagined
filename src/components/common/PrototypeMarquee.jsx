import React from 'react';

const DISCLAIMER_TEXT = "CONCEPTUAL PROTOTYPE: PARIVAHAN 2.0 is an independent citizen UI/UX redesign concept. Not an official replacement for government deployment.";

export const PrototypeMarquee = () => {
  return (
    <div className="prototype-marquee-wrapper" aria-label="Conceptual Prototype Announcement">
      {/* Extreme Left 4px Tricolour Vertical Accent */}
      <div className="marquee-tricolour-accent" aria-hidden="true">
        <span className="accent-saffron"></span>
        <span className="accent-white"></span>
        <span className="accent-green"></span>
      </div>

      {/* Marquee Track Container */}
      <div className="marquee-track-container">
        <div className="marquee-track">
          {/* Track 1 */}
          <div className="marquee-content">
            <span className="marquee-bold">CONCEPTUAL PROTOTYPE:</span>
            <span className="marquee-regular"> PARIVAHAN 2.0 is an independent citizen UI/UX redesign concept. Not an official replacement for government deployment.</span>
          </div>

          {/* Track 2 (Duplicate for Seamless Infinite Loop) */}
          <div className="marquee-content">
            <span className="marquee-bold">CONCEPTUAL PROTOTYPE:</span>
            <span className="marquee-regular"> PARIVAHAN 2.0 is an independent citizen UI/UX redesign concept. Not an official replacement for government deployment.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
