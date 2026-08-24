import React from 'react';

export const Badge = ({ children, variant = 'info', icon: Icon, className = '' }) => {
  const variantClass = {
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    navy: 'badge-navy'
  }[variant] || 'badge-info';

  return (
    <span className={`badge ${variantClass} ${className}`}>
      {Icon && <Icon size={12} />}
      <span>{children}</span>
    </span>
  );
};
