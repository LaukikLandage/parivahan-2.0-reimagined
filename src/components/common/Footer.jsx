import React from 'react';
import { useAppStore } from '../../store/useAppStore';

export const Footer = () => {
  const { setActiveTab } = useAppStore();

  return (
    <footer className="main-footer" style={{ marginTop: 'auto', position: 'relative' }}>
      {/* 3px Top Tricolour Accent Line */}
      <div style={{ display: 'flex', height: '3px', width: '100%' }} aria-hidden="true">
        <span style={{ flex: 1, backgroundColor: '#FF9933' }}></span>
        <span style={{ flex: 1, backgroundColor: '#FFFFFF' }}></span>
        <span style={{ flex: 1, backgroundColor: '#138808' }}></span>
      </div>

      <div className="container footer-inner">
        <div className="footer-grid">
          
          {/* Brand Column */}
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/assets/emblem.svg" alt="Emblem of India" style={{ height: '38px', width: 'auto' }} />
              <div>
                <strong style={{ color: '#FFFFFF', fontSize: '1.15rem', letterSpacing: '0.5px', display: 'block' }}>PARIVAHAN 2.0</strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-saffron)', fontWeight: 700, letterSpacing: '0.5px' }}>CITIZEN SERVICE PORTAL</span>
              </div>
            </div>
            <p>
              Making India's transport services simpler, clearer and more accessible for every citizen.
            </p>
          </div>

          {/* Services Links Column */}
          <div>
            <span className="footer-col-heading">Services</span>
            <ul className="footer-links">
              <li><button onClick={() => setActiveTab('application')} className="footer-link">Driving Licence (Sarathi)</button></li>
              <li><button onClick={() => setActiveTab('application')} className="footer-link">Vehicle Registration (Vahan)</button></li>
              <li><button onClick={() => setActiveTab('application')} className="footer-link">Transfer Ownership</button></li>
              <li><button onClick={() => setActiveTab('challan')} className="footer-link">Check E-Challan</button></li>
              <li><button onClick={() => setActiveTab('status')} className="footer-link">Track Application</button></li>
            </ul>
          </div>

          {/* Help Links Column */}
          <div>
            <span className="footer-col-heading">Help & Support</span>
            <ul className="footer-links">
              <li><a href="#manual" className="footer-link">Citizen User Manual</a></li>
              <li><a href="#rto" className="footer-link">RTO Office Locator</a></li>
              <li><a href="#accessibility" className="footer-link">Accessibility Statement</a></li>
              <li><a href="#helpline" className="footer-link">Helpline: 1800-180-0151</a></li>
              <li><a href="#support" className="footer-link">Contact Support</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <span className="footer-col-heading">Legal</span>
            <ul className="footer-links">
              <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
              <li><a href="#terms" className="footer-link">Terms of Service</a></li>
              <li><a href="#disclaimer" className="footer-link">Disclaimer</a></li>
              <li><a href="#accessibility-statement" className="footer-link">Accessibility Statement</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="footer-bottom">
          <div className="footer-bottom-text">
            © 2026 Ministry of Road Transport & Highways, Government of India. Independent UI/UX Redesign Concept.
          </div>
          <div className="footer-badges">
            <img src="/assets/digital-india.svg" alt="Digital India" className="footer-badge-img" />
            <img src="/assets/nic-logo.svg" alt="NIC India" className="footer-badge-img" />
          </div>
        </div>
      </div>
    </footer>
  );
};
