import { STAFF_CONFIG, STAFF_LINE_Y_POSITIONS } from '../constants';
import { Pitch } from '../types';

/**
 * Converts a pitch (line number) to an SVG Y-coordinate.
 * Line 1 is the bottom line. Line 4 is the top line.
 */
export const pitchToY = (pitch: Pitch): number => {
  // Line 1 (Bottom) index is 3 in our 0-indexed array of lines drawn top-down
  // Standard geometry: Y increases downwards.
  
  // Base Y is the bottom line (Line 1)
  const bottomLineY = STAFF_LINE_Y_POSITIONS[3]; 
  
  // We subtract because going up in pitch means decreasing Y value
  // pitch.line 1 -> offset 0
  // pitch.line 2 -> offset 1 * lineSpacing
  return bottomLineY - ((pitch.line - 1) * STAFF_CONFIG.lineSpacing);
};

/**
 * Converts an SVG Y-coordinate to the nearest Pitch (line/space).
 */
export const yToPitch = (y: number): Pitch => {
  const bottomLineY = STAFF_LINE_Y_POSITIONS[3];
  
  // Inverse of pitchToY
  const rawLine = 1 + (bottomLineY - y) / STAFF_CONFIG.lineSpacing;
  
  // Snap to nearest 0.5 (line or space)
  const snappedLine = Math.round(rawLine * 2) / 2;
  
  return { line: snappedLine };
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};
