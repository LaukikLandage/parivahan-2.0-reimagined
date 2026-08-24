import React, { useEffect, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';

export const ParivahanLoader = () => {
  const { isLoading, setIsLoading } = useAppStore();
  const [statusMsg, setStatusMsg] = useState("Connecting to Parivahan services...");
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }

    // Change status text half way through (2.4s)
    const textTimer = setTimeout(() => {
      setStatusMsg("Preparing your citizen portal...");
    }, 2400);

    // Fade out loader container at 4.8s
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 4800);

    // Fully unload loader at 5.1s
    const unloadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 5100);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(fadeTimer);
      clearTimeout(unloadTimer);
    };
  }, [setIsLoading]);

  if (!isLoading) return null;

  return (
    <div className={`parivahan-loader-overlay ${fadeOut ? 'fade-out' : ''}`} role="status" aria-live="polite">
      <div className="loader-content-container">
        {/* Emblem & Branding */}
        <div className="loader-branding">
          <img src="/assets/emblem.svg" alt="Emblem of India" className="loader-logo" />
          <h1 className="loader-title">PARIVAHAN</h1>
          <p className="loader-subtitle">Citizen Service Portal</p>
        </div>

        {/* Tricolour Progress Indicator */}
        <div className="loader-progress-track">
          <div className="loader-progress-fill"></div>
        </div>

        {/* Status Message */}
        <p className="loader-status">{statusMsg}</p>
      </div>
    </div>
  );
};
