import React from 'react';
import { NeumeType } from '../../types';
import { STAFF_CONFIG } from '../../constants';

interface NoteHeadProps {
  type: NeumeType;
  selected?: boolean;
}

export const NoteHead: React.FC<NoteHeadProps> = ({ type, selected }) => {
  const { noteSize } = STAFF_CONFIG;
  const half = noteSize / 2;
  const color = selected ? '#3b82f6' : 'currentColor'; // Blue if selected, else inherit (ink)

  switch (type) {
    case 'INCLINATUM': // Diamond shape
      return (
        <rect
          x={-half}
          y={-half}
          width={noteSize}
          height={noteSize}
          fill={color}
          transform="rotate(45)"
        />
      );
      
    case 'VIRGA': // Square with stem right
      return (
        <g>
            <rect
            x={-half}
            y={-half}
            width={noteSize}
            height={noteSize}
            fill={color}
            />
            <rect
            x={half - 2}
            y={-half}
            width={2}
            height={noteSize * 2.5}
            fill={color}
            transform={`translate(0, ${-noteSize})`}
            />
        </g>
      );
      
    case 'CUSTOS': // Small checkmark guide
        return (
            <path 
                d={`M${-half},${-half/2} L${0},${half/2} L${half},${-half*1.5}`}
                stroke={color}
                strokeWidth="2"
                fill="none"
            />
        );

    case 'PUNCTUM':
    default:
      // Standard square
      return (
        <rect
          x={-half}
          y={-half}
          width={noteSize}
          height={noteSize}
          fill={color}
        />
      );
  }
};
