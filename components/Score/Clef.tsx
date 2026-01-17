import React from 'react';
import { ClefType } from '../../types';
import { STAFF_CONFIG } from '../../constants';

interface ClefProps {
  type: ClefType;
  selected?: boolean;
}

export const Clef: React.FC<ClefProps> = ({ type, selected }) => {
  const color = selected ? '#3b82f6' : 'currentColor';
  
  // Simplified geometric representations of Gregorian Clefs
  if (type === 'DO') {
    // C Clef (Do) - Looks like two blocks connected
    return (
      <g fill={color}>
        <rect x="-6" y="-14" width="10" height="10" />
        <rect x="-6" y="4" width="10" height="10" />
        <rect x="2" y="-14" width="3" height="28" />
      </g>
    );
  } else {
    // F Clef (Fa) - Looks like three blocks or a stylized C with descender
    return (
      <g fill={color}>
        <rect x="-6" y="-10" width="10" height="8" />
        <rect x="-10" y="2" width="14" height="8" />
        <rect x="0" y="-10" width="4" height="20" />
        <path d="M-6,2 Q-6,15 -12,20" stroke={color} strokeWidth="3" fill="none"/>
      </g>
    );
  }
};
