export type ClefType = 'DO' | 'FA';
export type NeumeType = 'PUNCTUM' | 'INCLINATUM' | 'VIRGA' | 'CUSTOS';
export type ElementType = 'CLEF' | 'NEUME' | 'BARLINE';

export interface Pitch {
  line: number; // 1 = bottom line, 4 = top line. Can be decimals (1.5 = space between 1 and 2)
}

export interface ScoreElement {
  id: string;
  type: ElementType;
  x: number; // Horizontal position in the system
  
  // Specific data based on type
  neumeType?: NeumeType;
  clefType?: ClefType;
  pitch?: Pitch; // For neumes and clefs (clef position)
  
  text?: string; // Associated lyric syllable
  selected?: boolean;
}

export interface System {
  id: string;
  width: number;
  elements: ScoreElement[];
}

export interface Score {
  id: string;
  title: string;
  systems: System[];
}

export type Tool = 
  | { type: 'SELECT' }
  | { type: 'NEUME', neumeType: NeumeType }
  | { type: 'CLEF', clefType: ClefType }
  | { type: 'ERASER' };
