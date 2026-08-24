import React from 'react';

export const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/assets/emblem.svg" alt="Emblem" style={{ height: '36px', width: 'auto' }} />
              <div>
                <strong style={{ color: '#FFFFFF', fontSize: '1.1rem', letterSpacing: '0.5px' }}>PARIVAHAN 2.0</strong>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-saffron)' }}>GOVERNMENT OF INDIA</div>
              </div>
            </div>
            <p>Making India's transport services simpler, clearer and more accessible for every citizen.</p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#dl">Driving Licence (Sarathi)</a></li>
              <li><a href="#rc">Vehicle Registration (Vahan)</a></li>
              <li><a href="#challan">Check E-Challan</a></li>
              <li><a href="#status">Track Application</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Help & Manuals</h4>
            <ul className="footer-links">
              <li><a href="#manual">Citizen User Manual</a></li>
              <li><a href="#rto">RTO Office Locator</a></li>
              <li><a href="#accessibility">Accessibility Statement</a></li>
              <li><a href="#helpline">Helpline: 1800-180-0151</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal & Technical</h4>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#nic">National Informatics Centre</a></li>
              <li><a href="#morth">Ministry of Transport</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © 2026 Ministry of Road Transport & Highways, Government of India. Independent UI/UX Prototype Concept.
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
