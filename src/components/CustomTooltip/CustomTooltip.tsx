import React from 'react';
import {  HOUSE_NAMES } from '../../constants/houses';
import styles from './CustomTooltip.module.css';
import type { CustomTooltipProps } from '../../types';

export const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length || !label) {
    return null;
  }

  const houseName = HOUSE_NAMES[label as keyof typeof HOUSE_NAMES] || label;
  const value = payload[0].value;

  return (
    <div 
      className={styles.tooltip}
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--color-border-secondary)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--spacing-4)',
        boxShadow: 'var(--color-shadow-lg)',
        backdropFilter: 'blur(20px)'
      }}
    >
      <p className={styles.tooltipTitle}>
        {houseName}
      </p>
      <p className={styles.tooltipValue}>
        Студентов: <strong style={{ color: 'var(--color-accent-primary)' }}>{value}</strong>
      </p>
    </div>
  );
};