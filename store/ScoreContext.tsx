import React, { createContext, useContext, useReducer, ReactNode, PropsWithChildren } from 'react';
import { Score, Tool, ScoreElement, NeumeType, ClefType, System } from '../types';
import { generateId } from '../utils/geometry';

interface ScoreState {
  score: Score;
  past: Score[];
  future: Score[];
  activeTool: Tool;
  selectedElementId: string | null;
}

type Action =
  | { type: 'SET_TOOL'; payload: Tool }
  | { type: 'ADD_ELEMENT'; payload: { systemId: string; element: ScoreElement } }
  | { type: 'DELETE_ELEMENT'; payload: { id: string } }
  | { type: 'UPDATE_ELEMENT_TEXT'; payload: { id: string; text: string } }
  | { type: 'SELECT_ELEMENT'; payload: string | null }
  | { type: 'SET_TITLE'; payload: string }
  | { type: 'ADD_SYSTEM' }
  | { type: 'DELETE_SYSTEM'; payload: { id: string } }
  | { type: 'UNDO' }
  | { type: 'REDO' };

const initialState: ScoreState = {
  score: {
    id: 'score-1',
    title: 'Untitled Chant',
    systems: [
      {
        id: 'sys-1',
        width: 800,
        elements: [
            { id: 'c1', type: 'CLEF', clefType: 'DO', pitch: { line: 3 }, x: 30 },
            { id: 'n1', type: 'NEUME', neumeType: 'PUNCTUM', pitch: { line: 2 }, x: 100, text: 'Sal' },
            { id: 'n2', type: 'NEUME', neumeType: 'PUNCTUM', pitch: { line: 2.5 }, x: 140, text: 've' },
        ]
      }
    ]
  },
  past: [],
  future: [],
  activeTool: { type: 'SELECT' },
  selectedElementId: null,
};

const scoreReducer = (state: ScoreState, action: Action): ScoreState => {
  // Helper to push current score to past history
  const pushHistory = (currentState: ScoreState): ScoreState => ({
    ...currentState,
    past: [...currentState.past, currentState.score],
    future: []
  });

  switch (action.type) {
    case 'UNDO': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const newPast = state.past.slice(0, -1);
      return {
        ...state,
        score: previous,
        past: newPast,
        future: [state.score, ...state.future],
        selectedElementId: null // Clear selection to avoid issues with deleted IDs
      };
    }

    case 'REDO': {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const newFuture = state.future.slice(1);
      return {
        ...state,
        score: next,
        past: [...state.past, state.score],
        future: newFuture,
        selectedElementId: null
      };
    }

    case 'SET_TOOL':
      return { ...state, activeTool: action.payload, selectedElementId: null };
      
    case 'SELECT_ELEMENT':
      return { ...state, selectedElementId: action.payload };

    case 'SET_TITLE': {
      const nextState = pushHistory(state);
      return { ...nextState, score: { ...nextState.score, title: action.payload } };
    }

    case 'ADD_ELEMENT': {
      const nextState = pushHistory(state);
      const { systemId, element } = action.payload;
      const systems = nextState.score.systems.map(sys => {
        if (sys.id !== systemId) return sys;
        const newElements = [...sys.elements, element].sort((a, b) => a.x - b.x);
        return { ...sys, elements: newElements };
      });
      return { ...nextState, score: { ...nextState.score, systems } };
    }

    case 'DELETE_ELEMENT': {
      const nextState = pushHistory(state);
      const systems = nextState.score.systems.map(sys => ({
        ...sys,
        elements: sys.elements.filter(el => el.id !== action.payload.id)
      }));
      return { ...nextState, score: { ...nextState.score, systems }, selectedElementId: null };
    }
    
    case 'UPDATE_ELEMENT_TEXT': {
       const nextState = pushHistory(state);
       const systems = nextState.score.systems.map(sys => ({
        ...sys,
        elements: sys.elements.map(el => 
            el.id === action.payload.id ? { ...el, text: action.payload.text } : el
        )
      }));
      return { ...nextState, score: { ...nextState.score, systems } };
    }

    case 'ADD_SYSTEM': {
      const nextState = pushHistory(state);
      const newSystem: System = {
        id: generateId(),
        width: 800,
        elements: [
            // Default Clef
            { id: generateId(), type: 'CLEF', clefType: 'DO', pitch: { line: 3 }, x: 30 }
        ]
      };
      return {
        ...nextState,
        score: { ...nextState.score, systems: [...nextState.score.systems, newSystem] }
      };
    }

    case 'DELETE_SYSTEM': {
      // Allowed to delete even the last system
      const nextState = pushHistory(state);
      return {
        ...nextState,
        score: {
          ...nextState.score,
          systems: nextState.score.systems.filter(s => s.id !== action.payload.id)
        }
      };
    }

    default:
      return state;
  }
};

const ScoreContext = createContext<{
  state: ScoreState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export const ScoreProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(scoreReducer, initialState);
  return (
    <ScoreContext.Provider value={{ state, dispatch }}>
      {children}
    </ScoreContext.Provider>
  );
};

export const useScore = () => {
  const context = useContext(ScoreContext);
  if (!context) throw new Error('useScore must be used within a ScoreProvider');
  return context;
};