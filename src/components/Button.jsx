import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

const Button = ({ children, to, variant = 'primary', onClick, type = 'button', disabled = false, className = '', ...props }) => {
  const classNames = `btn btn-${variant} label-md ${className}`;

  if (to) {
    return (
      <Link to={to} className={classNames} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
