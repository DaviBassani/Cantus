import React from 'react';
import { useScore } from '../../store/ScoreContext';
import { 
  MousePointer2, 
  Eraser, 
  Music2, 
  Undo2,
  Redo2,
  Printer
} from 'lucide-react';

export const Toolbar: React.FC = () => {
  const { state, dispatch } = useScore();

  const handlePrint = () => {
    window.print();
  };

  const tools = [
    { id: 'select', icon: <MousePointer2 size={18} />, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'SELECT' } }), label: 'Select' },
    { id: 'punctum', icon: <div className="w-4 h-4 bg-current rounded-sm"></div>, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'NEUME', neumeType: 'PUNCTUM' } }), label: 'Punctum' },
    { id: 'inclinatum', icon: <div className="w-4 h-4 bg-current rotate-45 transform"></div>, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'NEUME', neumeType: 'INCLINATUM' } }), label: 'Inclinatum' },
    { id: 'virga', icon: <Music2 size={18} />, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'NEUME', neumeType: 'VIRGA' } }), label: 'Virga' },
    { id: 'clef_do', icon: <span className="font-bold font-serif text-lg">C</span>, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'CLEF', clefType: 'DO' } }), label: 'Do Clef' },
    { id: 'clef_fa', icon: <span className="font-bold font-serif text-lg">F</span>, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'CLEF', clefType: 'FA' } }), label: 'Fa Clef' },
    { id: 'eraser', icon: <Eraser size={18} />, action: () => dispatch({ type: 'SET_TOOL', payload: { type: 'ERASER' } }), label: 'Eraser' },
  ];

  const isActive = (t: any) => {
    if (t.id === 'select' && state.activeTool.type === 'SELECT') return true;
    if (t.id === 'eraser' && state.activeTool.type === 'ERASER') return true;
    if (state.activeTool.type === 'NEUME' && t.id.toLowerCase().includes(state.activeTool.neumeType?.toLowerCase() || '')) return true;
    if (state.activeTool.type === 'CLEF' && t.id.toLowerCase().includes(state.activeTool.clefType?.toLowerCase() || '')) return true;
    return false;
  };

  const canUndo = state.past.length > 0;
  const canRedo = state.future.length > 0;

  return (
    <div className="h-16 border-b border-stone-300 bg-white flex items-center px-6 shadow-sm sticky top-0 z-50 justify-between no-print">
      <div className="flex items-center gap-2">
         <h1 className="text-2xl font-serif text-accent mr-6 font-bold tracking-tight">Cantus</h1>
         
         <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg border border-stone-200">
            <button
                onClick={() => dispatch({ type: 'UNDO' })}
                disabled={!canUndo}
                title="Undo"
                className={`p-2 rounded-md transition-all flex items-center justify-center min-w-[36px]
                    ${!canUndo ? 'text-stone-300 cursor-not-allowed' : 'text-stone-600 hover:bg-stone-200 hover:text-stone-800'}
                `}
            >
                <Undo2 size={18} />
            </button>
            
            <button
                onClick={() => dispatch({ type: 'REDO' })}
                disabled={!canRedo}
                title="Redo"
                className={`p-2 rounded-md transition-all flex items-center justify-center min-w-[36px]
                    ${!canRedo ? 'text-stone-300 cursor-not-allowed' : 'text-stone-600 hover:bg-stone-200 hover:text-stone-800'}
                `}
            >
                <Redo2 size={18} />
            </button>

            <div className="w-px h-6 bg-stone-300 mx-1"></div>

            {tools.map((tool) => (
                <button
                    key={tool.id}
                    onClick={tool.action}
                    title={tool.label}
                    className={`
                        p-2 rounded-md transition-all flex items-center justify-center min-w-[36px]
                        ${isActive(tool) 
                            ? 'bg-white shadow-sm text-accent border border-stone-200' 
                            : 'text-stone-600 hover:bg-stone-200 hover:text-stone-800'}
                    `}
                >
                    {tool.icon}
                </button>
            ))}
         </div>
      </div>

      <div className="flex items-center gap-4">
          <input 
            value={state.score.title}
            onChange={(e) => dispatch({ type: 'SET_TITLE', payload: e.target.value })}
            className="text-right font-serif text-lg bg-transparent border-b border-transparent hover:border-stone-300 focus:border-accent focus:outline-none transition-colors"
            placeholder="Score Title"
          />
          <button 
            onClick={handlePrint}
            className="bg-ink text-white px-4 py-2 rounded shadow hover:bg-black transition-colors text-sm font-semibold tracking-wide flex items-center gap-2"
          >
            <Printer size={16} />
            Export PDF
          </button>
      </div>
    </div>
  );
};