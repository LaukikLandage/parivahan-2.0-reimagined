import React from 'react';

export const Input = React.forwardRef(({
  label,
  helperText,
  error,
  icon: Icon,
  required,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="form-group" style={{ marginBottom: '16px' }}>
      {label && (
        <label className="form-label">
          {label}
          {required && <span style={{ color: 'var(--color-danger)', marginLeft: '4px' }}>*</span>}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {Icon && (
          <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center' }}>
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          className={`form-control ${error ? 'is-invalid' : ''} ${className}`}
          style={{ paddingLeft: Icon ? '42px' : '16px' }}
          {...props}
        />
      </div>
      {error ? (
        <div className="invalid-feedback">{error}</div>
      ) : helperText ? (
        <div className="form-hint">{helperText}</div>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';
