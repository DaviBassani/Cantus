export const STAFF_CONFIG = {
  lineSpacing: 20,      // Pixels between lines
  staffPaddingY: 40,    // Padding above/below the staff lines
  staffMarginLeft: 60,  // Initial offset for Clef
  noteWidth: 24,        // Width allocated per note for spacing
  noteSize: 14,         // Size of the square note head
};

// Derived height: 3 spaces * 20px = 60px height for the lines themselves
// Line 1 is at Y = staffPaddingY + 3 * lineSpacing
// Line 4 is at Y = staffPaddingY
export const STAFF_LINE_Y_POSITIONS = [0, 1, 2, 3].map(i => STAFF_CONFIG.staffPaddingY + (i * STAFF_CONFIG.lineSpacing));

export const INITIAL_SCORE_ID = 'default-score';
