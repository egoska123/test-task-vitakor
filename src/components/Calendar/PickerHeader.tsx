import React from 'react';

interface PickerHeaderProps {
  title: string;
  onClose: () => void;
}

export const PickerHeader: React.FC<PickerHeaderProps> = ({ title, onClose }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  }}>
    <div></div>
    <h3 style={{
      color: 'var(--color-accent-primary)',
      fontSize: '18px',
      fontWeight: 'bold',
      margin: 0
    }}>
      {title}
    </h3>
    <button
      onClick={onClose}
      style={{
        background: 'transparent',
        border: 'none',
        color: 'var(--color-text-secondary)',
        fontSize: '20px',
        cursor: 'pointer',
        padding: '5px'
      }}
    >
      ✕
    </button>
  </div>
);
