import React from 'react';
import { ArrowRight } from 'lucide-react';

export const ServiceCard = ({ icon: Icon, badge, badgeType = 'info', title, description, actionText, onClick }) => {
  return (
    <a href="#" className="service-card" onClick={(e) => { e.preventDefault(); onClick(); }}>
      <div>
        <div className="card-top">
          <div className="card-icon-wrap">
            <Icon size={22} />
          </div>
          <span className={`badge badge-${badgeType}`}>{badge}</span>
        </div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--color-navy-900)' }}>{title}</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>{description}</p>
      </div>
      <div className="card-arrow-link">
        <span>{actionText}</span>
        <ArrowRight size={16} />
      </div>
    </a>
  );
};
