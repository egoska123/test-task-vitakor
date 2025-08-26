import React from 'react';
import styles from './Calendar.module.css';

interface PickerItemProps {
  value: string | number;
  isActive: boolean;
  onClick: () => void;
}

export const PickerItem: React.FC<PickerItemProps> = ({ value, isActive, onClick }) => (
  <button
    className={`${styles.pickerItem} ${isActive ? styles.pickerItemActive : ''}`}
    onClick={onClick}
    type="button"
  >
    {value}
  </button>
);
