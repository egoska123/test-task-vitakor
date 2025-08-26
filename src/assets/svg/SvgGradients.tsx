import React from 'react';
import { HOUSE_GRADIENTS } from '../../constants/houses';

export const SvgGradients: React.FC = () => (
  <svg style={{ position: 'absolute', width: 0, height: 0 }}>
    <defs>
      {Object.entries(HOUSE_GRADIENTS).map(([house, gradient]) => (
        <linearGradient
          key={house}
          id={`${house.toLowerCase()}-gradient`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={gradient.start} stopOpacity={0.8} />
          <stop offset="100%" stopColor={gradient.end} stopOpacity={0.9} />
        </linearGradient>
      ))}
    </defs>
  </svg>
);