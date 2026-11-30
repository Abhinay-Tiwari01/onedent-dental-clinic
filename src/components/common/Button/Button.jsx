import React from 'react';
import { Calendar, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import './Button.css';

const Button = ({ children, variant = "primary", size = "medium", icon: Icon, className = "", ...props }) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size} ${className}`}
      {...props}
    >
      {Icon && (
        <span className="btn-icon">
          {typeof Icon === 'string' ? (
            Icon === 'Calendar' ? <Calendar size={size === 'large' ? 20 : 16} /> :
            Icon === 'ArrowRight' ? <ArrowRight size={size === 'large' ? 20 : 16} /> :
            Icon === 'MessageCircle' ? <MessageCircle size={size === 'large' ? 20 : 16} /> :
            Icon === 'Phone' ? <Phone size={size === 'large' ? 20 : 16} /> : null
          ) : (
            <Icon size={size === 'large' ? 20 : 16} />
          )}
        </span>
      )}
      {children}
    </button>
  );
};

export default Button;