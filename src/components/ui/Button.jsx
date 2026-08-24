import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  isLoading = false, 
  icon: Icon,
  disabled,
  ...props 
}) => {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    navy: 'btn-navy',
    danger: 'btn-danger',
    ghost: 'btn-ghost'
  }[variant] || 'btn-primary';

  const sizeClass = {
    sm: 'btn-sm',
    md: 'btn-md',
    lg: 'btn-lg'
  }[size] || 'btn-md';

  return (
    <button 
      className={`btn ${variantClass} ${sizeClass} ${className}`} 
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="spinner-sm" aria-hidden="true"></span>
      ) : Icon ? (
        <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />
      ) : null}
      <span>{children}</span>
    </button>
  );
};
