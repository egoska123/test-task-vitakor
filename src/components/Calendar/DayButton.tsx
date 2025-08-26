import React from 'react';
import styles from './Calendar.module.css';

interface DayButtonProps {
  day: { date: Date; isCurrentMonth: boolean; isDisabled: boolean };
  isToday: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export const DayButton: React.FC<DayButtonProps> = ({ day, isToday, isSelected, onClick }) => (
  <button
    className={`${styles.day} ${
      !day.isCurrentMonth ? styles.otherMonth : ''
    } ${
      day.isDisabled ? styles.disabled : ''
    } ${
      isToday ? styles.today : ''
    } ${
      isSelected ? styles.selected : ''
    }`}
    onClick={onClick}
    disabled={day.isDisabled}
    type="button"
  >
    {day.date.getDate()}
  </button>
);
