import React from 'react';
import { useScore } from '../../store/ScoreContext';

export const PropertiesPanel: React.FC = () => {
  const { state, dispatch } = useScore();
  const selectedId = state.selectedElementId;
  
  // Find the selected element across all systems
  const selectedElement = React.useMemo(() => {
    if (!selectedId) return null;
    for (const sys of state.score.systems) {
      const el = sys.elements.find(e => e.id === selectedId);
      if (el) return el;
    }
    return null;
  }, [selectedId, state.score.systems]);

  if (!selectedElement) {
    return (
        <div className="w-64 border-l border-stone-300 bg-paper p-6 hidden md:block no-print">
            <h3 className="text-stone-400 font-serif italic text-center mt-10">Select an element to edit properties</h3>
        </div>
    )
  }

  return (
    <div className="w-64 border-l border-stone-300 bg-white shadow-inner p-6 flex flex-col gap-6 h-[calc(100vh-64px)] overflow-y-auto no-print">
      <div>
        <h2 className="text-lg font-bold text-ink mb-1 font-serif">Properties</h2>
        <p className="text-xs text-stone-500 uppercase tracking-widest">{selectedElement.type}</p>
      </div>

      {selectedElement.type === 'NEUME' && (
        <div className="flex flex-col gap-4">
             <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-stone-600">Syllable Text</label>
                <input 
                    type="text" 
                    value={selectedElement.text || ''}
                    onChange={(e) => dispatch({ type: 'UPDATE_ELEMENT_TEXT', payload: { id: selectedElement.id, text: e.target.value } })}
                    className="border border-stone-300 p-2 rounded focus:border-accent focus:ring-1 focus:ring-accent outline-none font-serif text-lg"
                    placeholder="e.g., A-"
                    autoFocus
                />
                <p className="text-xs text-stone-400">Latin text below the note</p>
            </div>
            
            <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-stone-600">Note Type</label>
                <div className="p-2 bg-stone-50 border border-stone-200 rounded text-sm text-stone-700">
                    {selectedElement.neumeType}
                </div>
            </div>
        </div>
      )}

      {selectedElement.type === 'CLEF' && (
           <div className="flex flex-col gap-1">
           <label className="text-sm font-semibold text-stone-600">Clef Type</label>
           <div className="p-2 bg-stone-50 border border-stone-200 rounded text-sm text-stone-700">
               {selectedElement.clefType}
           </div>
       </div>
      )}

      <div className="mt-auto pt-6 border-t border-stone-200">
        <button 
            onClick={() => dispatch({ type: 'DELETE_ELEMENT', payload: { id: selectedElement.id } })}
            className="w-full py-2 px-4 bg-red-50 text-red-700 border border-red-200 rounded hover:bg-red-100 transition-colors text-sm font-semibold"
        >
            Delete Element
        </button>
      </div>
    </div>
  );
};