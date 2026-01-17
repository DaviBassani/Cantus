import React from 'react';
import { ScoreProvider, useScore } from './store/ScoreContext';
import { Toolbar } from './components/Editor/Toolbar';
import { SystemRenderer } from './components/Score/SystemRenderer';
import { PropertiesPanel } from './components/Editor/PropertiesPanel';
import { Plus } from 'lucide-react';

const EditorCanvas = () => {
  const { state, dispatch } = useScore();

  return (
    <div className="flex-1 overflow-auto bg-paper p-10 relative print:p-0 print:overflow-visible print:h-auto print:block">
        {/* Paper Sheet Container */}
        <div className="editor-page max-w-4xl mx-auto min-h-[1123px] bg-white shadow-lg border border-stone-200 p-16 print:shadow-none print:border-none print:w-full print:m-0">
            <div className="text-center mb-16">
                <input 
                    value={state.score.title}
                    onChange={(e) => dispatch({ type: 'SET_TITLE', payload: e.target.value })}
                    className="text-4xl font-serif text-accent mb-2 text-center w-full border-none focus:outline-none focus:ring-0 bg-transparent placeholder-stone-300"
                    placeholder="Title"
                />
                <p className="text-stone-500 italic font-serif">Gregorian Mode I</p>
            </div>

            {state.score.systems.map(system => (
                <SystemRenderer key={system.id} system={system} />
            ))}

            <div className="mt-8 flex justify-center no-print">
                 <button
                    onClick={() => dispatch({ type: 'ADD_SYSTEM' })}
                    className="flex items-center gap-2 px-4 py-2 text-stone-400 hover:text-stone-600 hover:bg-stone-50 rounded-full border border-dashed border-stone-300 transition-all"
                 >
                    <Plus size={16} />
                    <span className="text-sm font-semibold">Add Staff</span>
                 </button>
            </div>
        </div>
    </div>
  );
};

const App = () => {
  return (
    <ScoreProvider>
      <div className="flex flex-col h-screen max-h-screen print:h-auto print:max-h-none print:block">
        <Toolbar />
        <div className="flex flex-1 overflow-hidden print:overflow-visible print:h-auto print:block">
            <EditorCanvas />
            <PropertiesPanel />
        </div>
      </div>
    </ScoreProvider>
  );
};

export default App;