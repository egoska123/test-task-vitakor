import React from 'react';
import styles from './Calendar.module.css';
import { NavButton } from './NavButton';
import { monthNames } from '../../utils';

interface CalendarHeaderProps {
  currentDate: Date;
  showMonthPicker: boolean;
  showYearPicker: boolean;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onToggleMonthPicker: () => void;
  onToggleYearPicker: () => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  showMonthPicker,
  showYearPicker,
  onPreviousMonth,
  onNextMonth,
  onToggleMonthPicker,
  onToggleYearPicker
}) => (
  <div className={styles.calendarHeader}>
    <NavButton onClick={onPreviousMonth} direction="prev">
      ‹
    </NavButton>
    
    <div className={styles.monthYearContainer}>
      <button 
        className={`${styles.monthButton} ${showMonthPicker ? styles.active : ''}`}
        onClick={onToggleMonthPicker}
        type="button"
      >
        {monthNames[currentDate.getMonth()]}
      </button>
      <button 
        className={`${styles.yearButton} ${showYearPicker ? styles.active : ''}`}
        onClick={onToggleYearPicker}
        type="button"
      >
        {currentDate.getFullYear()}
      </button>
    </div>
    
    <NavButton onClick={onNextMonth} direction="next">
      ›
    </NavButton>
  </div>
);
