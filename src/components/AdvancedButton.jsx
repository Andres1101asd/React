import React from 'react';
import './AdvancedButton.css';

const AdvancedButton = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  loading = false, 
  disabled = false, 
  onClick,
  ...props 
}) => {
  const handleClick = () => {
    if (!loading && !disabled && onClick) {
      onClick();
    }
  };

  return (
    <button
      className={`advanced-btn advanced-btn--${variant} advanced-btn--${size} ${
        loading ? 'advanced-btn--loading' : ''
      } ${disabled ? 'advanced-btn--disabled' : ''}`}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="advanced-btn__spinner"></span>}
      <span className="advanced-btn__content">{children}</span>
    </button>
  );
};

export default AdvancedButton;