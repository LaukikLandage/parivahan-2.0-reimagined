import React from 'react';
import { useAppStore } from '../../store/useAppStore';

export const Footer = () => {
  const { setActiveTab } = useAppStore();

  return (
    <footer className="main-footer" style={{ position: 'relative', marginTop: 'auto' }}>
      {/* 3px Top Tricolour Accent Line */}
      <div style={{ display: 'flex', height: '3px', width: '100%' }} aria-hidden="true">
        <span style={{ flex: 1, backgroundColor: '#FF9933' }}></span>
        <span style={{ flex: 1, backgroundColor: '#FFFFFF' }}></span>
        <span style={{ flex: 1, backgroundColor: '#138808' }}></span>
      </div>

      <div className="container" style={{ paddingTop: '48px', paddingBottom: '32px' }}>
        <div className="footer-grid">
          
          {/* Brand Column */}
          <div className="footer-brand-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <img src="/assets/emblem.svg" alt="Emblem of India" style={{ height: '38px', width: 'auto' }} />
              <div>
                <strong style={{ color: '#FFFFFF', fontSize: '1.15rem', letterSpacing: '0.5px', display: 'block' }}>PARIVAHAN 2.0</strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-saffron)', fontWeight: 600, letterSpacing: '0.5px' }}>CITIZEN SERVICE PORTAL</span>
              </div>
            </div>
            <p style={{ color: '#98A2B3', fontSize: '0.875rem', lineHeight: '1.6', maxWidth: '320px' }}>
              Making India's transport services simpler, clearer and more accessible for every citizen.
            </p>
          </div>

          {/* Services Links Column */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul className="footer-links" style={{ listStyle: 'none', padding: 0 }}>
              <li><button onClick={() => setActiveTab('application')} style={{ background: 'none', border: 'none', color: '#98A2B3', cursor: 'pointer', padding: 0, fontSize: '0.875rem' }}>Driving Licence (Sarathi)</button></li>
              <li><button onClick={() => setActiveTab('application')} style={{ background: 'none', border: 'none', color: '#98A2B3', cursor: 'pointer', padding: 0, fontSize: '0.875rem' }}>Vehicle Registration (Vahan)</button></li>
              <li><button onClick={() => setActiveTab('application')} style={{ background: 'none', border: 'none', color: '#98A2B3', cursor: 'pointer', padding: 0, fontSize: '0.875rem' }}>Transfer Ownership</button></li>
              <li><button onClick={() => setActiveTab('challan')} style={{ background: 'none', border: 'none', color: '#98A2B3', cursor: 'pointer', padding: 0, fontSize: '0.875rem' }}>Check E-Challan</button></li>
              <li><button onClick={() => setActiveTab('status')} style={{ background: 'none', border: 'none', color: '#98A2B3', cursor: 'pointer', padding: 0, fontSize: '0.875rem' }}>Track Application</button></li>
            </ul>
          </div>

          {/* Help Links Column */}
          <div className="footer-col">
            <h4>Help & Guidance</h4>
            <ul className="footer-links" style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#manual" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Citizen User Manual</a></li>
              <li><a href="#rto" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>RTO Office Locator</a></li>
              <li><a href="#accessibility" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Accessibility Statement</a></li>
              <li><a href="#helpline" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Helpline: 1800-180-0151</a></li>
              <li><a href="#support" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Contact Support</a></li>
            </ul>
          </div>

          {/* Legal & Government Ecosystem Column */}
          <div className="footer-col">
            <h4>Government Ecosystem</h4>
            <ul className="footer-links" style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#privacy" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Privacy Policy</a></li>
              <li><a href="#terms" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Terms of Service</a></li>
              <li><a href="#morth" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>Ministry of Road Transport</a></li>
              <li><a href="#nic" style={{ color: '#98A2B3', fontSize: '0.875rem' }}>National Informatics Centre</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '24px', marginTop: '32px' }}>
          <div style={{ fontSize: '0.8rem', color: '#98A2B3' }}>
            © 2026 Ministry of Road Transport & Highways, Government of India. Independent UI/UX Redesign Concept.
          </div>
          <div className="footer-badges" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img src="/assets/digital-india.svg" alt="Digital India" className="footer-badge-img" style={{ height: '26px', opacity: 0.85 }} />
            <img src="/assets/nic-logo.svg" alt="NIC India" className="footer-badge-img" style={{ height: '26px', opacity: 0.85 }} />
          </div>
        </div>
      </div>
    </footer>
  );
};
