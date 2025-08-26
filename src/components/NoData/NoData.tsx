import React from 'react';
import styles from './NoData.module.css';

export const NoData: React.FC = () => (
  <div className={styles.noData}>
    Нет данных о студентах для выбранного диапазона дат. 
    Возможно, в это время они ещё не родились или уже закончили Хогвартс.
  </div>
);