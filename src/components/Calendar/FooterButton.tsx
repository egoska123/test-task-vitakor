import React from 'react';
import styles from './Calendar.module.css';

interface FooterButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

export const FooterButton: React.FC<FooterButtonProps> = ({ onClick, children }) => (
  <button 
    className={styles.footerButton} 
    onClick={onClick}
    type="button"
  >
    {children}
  </button>
);
