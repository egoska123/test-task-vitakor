import React from 'react';
import styles from './Calendar.module.css';
import { weekDays } from '../../utils';

export const WeekDays: React.FC = () => (
  <div className={styles.weekDays}>
    {weekDays.map(day => (
      <div key={day} className={styles.weekDay}>
        {day}
      </div>
    ))}
  </div>
);
