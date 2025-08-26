import React from 'react';
import styles from './DateFilter.module.css';
import { CalendarIcon } from '../../assets/svg';
import { formatDateForDisplay } from '../../utils';

interface DateInputProps {
  label: string;
  date: string;
  onClick: () => void;
}

export const DateInput: React.FC<DateInputProps> = ({ label, date, onClick }) => (
  <label className={styles.label}>
    <span className={styles.labelText}>{label}</span>
    <div 
      className={styles.dateInput}
      onClick={onClick}
    >
      <span className={styles.dateText}>
        {date ? formatDateForDisplay(date) : 'ДД.ММ.ГГГГ'}
      </span>
      <CalendarIcon className={styles.calendarIcon} size={18} />
    </div>
  </label>
);
