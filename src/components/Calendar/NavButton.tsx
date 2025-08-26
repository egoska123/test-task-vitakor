import React from 'react';
import styles from './Calendar.module.css';

interface NavButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  direction: 'prev' | 'next';
}

export const NavButton: React.FC<NavButtonProps> = ({ onClick, children, direction }) => (
  <button 
    className={styles.navButton} 
    onClick={onClick}
    type="button"
    aria-label={`Перейти к ${direction === 'prev' ? 'предыдущему' : 'следующему'} месяцу`}
  >
    {children}
  </button>
);
