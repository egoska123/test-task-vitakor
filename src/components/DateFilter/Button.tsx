import React from 'react';
import styles from './DateFilter.module.css';

interface ButtonProps {
  type: 'submit' | 'button';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  type, 
  disabled = false, 
  onClick, 
  children, 
  variant 
}) => {
  const buttonClass = variant === 'primary' ? styles.filterButton : styles.resetButton;
  
  return (
    <button 
      type={type} 
      disabled={disabled} 
      onClick={onClick}
      className={buttonClass}
    >
      {children}
    </button>
  );
};
