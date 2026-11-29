import React from 'react';
import { Calendar, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import './Button.css';

const Button = ({ children, variant = "primary", size = "medium", icon, ...props }) => {
  const getIcon = () => {
    if (icon === 'Calendar') return <Calendar size={size === 'large' ? 20 : 16} />;
    if (icon === 'ArrowRight') return <ArrowRight size={size === 'large' ? 20 : 16} />;
    if (icon === 'MessageCircle') return <MessageCircle size={size === 'large' ? 20 : 16} />;
    if (icon === 'Phone') return <Phone size={size === 'large' ? 20 : 16} />;
    return null;
  };

  const iconElement = getIcon();

  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      {...props}
    >
      {iconElement && <span className="btn-icon">{iconElement}</span>}
      {children}
    </button>
  );
};

export default Button;