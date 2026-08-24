import React from 'react';
import { AlertCircle } from 'lucide-react';

export const AlertBanner = () => {
  return (
    <div className="gov-alert" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
      <div className="gov-alert-icon" style={{ color: 'var(--color-primary)' }}>
        <AlertCircle size={24} />
      </div>
      <div className="gov-alert-content">
        <h4 style={{ fontSize: '0.95rem', marginBottom: '2px' }}>Nationwide High Security Registration Plate (HSRP) & Digital RC Notice</h4>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
          All vehicles registered prior to 2019 must fit color-coded fuel stickers. Physical document carrying is no longer mandatory when verified through Parivahan 2.0 digital wallet.
        </p>
      </div>
    </div>
  );
};
