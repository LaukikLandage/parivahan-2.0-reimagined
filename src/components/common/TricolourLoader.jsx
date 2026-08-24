import React, { useEffect, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';

export const TricolourLoader = () => {
  const { isLoading, setIsLoading } = useAppStore();
  const [statusMsg, setStatusMsg] = useState("Connecting to Parivahan services...");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }

    const messages = [
      "Connecting to Parivahan services...",
      "Securing government digital ledger...",
      "Preparing Laukik's citizen portal..."
    ];

    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      if (messages[idx]) setStatusMsg(messages[idx]);
    }, 700);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setIsLoading(false);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [setIsLoading]);

  if (!isLoading) return null;

  return (
    <div class="parivahan-loader-overlay" role="status" aria-live="polite">
      <div className="loader-badge-container">
        <img src="/assets/emblem.svg" alt="Government of India Emblem" className="loader-emblem-img" />
        <div className="loader-brand-title">PARIVAHAN 2.0</div>
        <div className="loader-brand-subtitle">GOVERNMENT OF INDIA • MINISTRY OF ROAD TRANSPORT & HIGHWAYS</div>
      </div>
      <div className="tricolour-progress-track">
        <div className="tricolour-progress-fill"></div>
      </div>
      <div className="loader-status-msg">{statusMsg}</div>
    </div>
  );
};
