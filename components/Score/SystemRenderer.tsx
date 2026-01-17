import React, { useRef } from 'react';
import { System, ScoreElement } from '../../types';
import { STAFF_CONFIG, STAFF_LINE_Y_POSITIONS } from '../../constants';
import { pitchToY, generateId, yToPitch } from '../../utils/geometry';
import { NoteHead } from './NoteHead';
import { Clef } from './Clef';
import { useScore } from '../../store/ScoreContext';
import { Trash2 } from 'lucide-react';

interface SystemRendererProps {
  system: System;
}

export const SystemRenderer: React.FC<SystemRendererProps> = ({ system }) => {
  const { state, dispatch } = useScore();
  const svgRef = useRef<SVGSVGElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Optional: Add hover preview logic here
  };

  /**
   * Helper to get precise coordinates inside the SVG, handling
   * CSS scaling and viewbox transformations.
   */
  const getSVGCoordinates = (e: React.MouseEvent) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };

    const point = svg.createSVGPoint();
    point.x = e.clientX;
    point.y = e.clientY;

    // Transform screen pixel coordinates to SVG user unit coordinates
    const svgPoint = point.matrixTransform(svg.getScreenCTM()?.inverse());
    
    return { x: svgPoint.x, y: svgPoint.y };
  };

  const handleSystemClick = (e: React.MouseEvent) => {
    if (!svgRef.current) return;
    
    // 1. Calculate precise SVG coordinates
    const { x: clickX, y: clickY } = getSVGCoordinates(e);

    // 2. Identify Pitch based on Y position
    const pitch = yToPitch(clickY);

    // 3. Action based on Tool
    if (state.activeTool.type === 'NEUME') {
      const newElement: ScoreElement = {
        id: generateId(),
        type: 'NEUME',
        x: clickX, // Uses exact transformed X
        pitch: pitch,
        neumeType: state.activeTool.neumeType,
        text: '',
      };
      dispatch({ type: 'ADD_ELEMENT', payload: { systemId: system.id, element: newElement } });
    } else if (state.activeTool.type === 'CLEF') {
      // Snap clefs to lines usually
      const snappedLine = Math.round(pitch.line);
      const newElement: ScoreElement = {
        id: generateId(),
        type: 'CLEF',
        x: clickX,
        pitch: { line: snappedLine },
        clefType: state.activeTool.clefType,
      };
      dispatch({ type: 'ADD_ELEMENT', payload: { systemId: system.id, element: newElement } });
    }
  };

  const handleElementClick = (e: React.MouseEvent, elementId: string) => {
    e.stopPropagation();
    if (state.activeTool.type === 'ERASER') {
      dispatch({ type: 'DELETE_ELEMENT', payload: { id: elementId } });
    } else {
      dispatch({ type: 'SELECT_ELEMENT', payload: elementId });
    }
  };

  const handleDeleteSystem = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Immediate delete for better UX (Undo is available)
    dispatch({ type: 'DELETE_SYSTEM', payload: { id: system.id } });
  };

  return (
    <div className="mb-4 relative group hover:bg-stone-50/50 transition-colors rounded-lg print:break-inside-avoid">
      {/* 
        Delete System Button
        Positioned to the left. We use a larger hit area and ensure it's part of the group.
      */}
      <div className="absolute -left-12 top-0 bottom-0 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity system-actions cursor-pointer z-20">
        <button 
            onClick={handleDeleteSystem}
            className="p-2 text-stone-300 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
            title="Remove Staff"
        >
            <Trash2 size={20} />
        </button>
      </div>

      <svg
        ref={svgRef}
        width="100%"
        viewBox={`0 0 ${system.width} 140`}
        preserveAspectRatio="xMinYMid meet"
        className="cursor-crosshair transition-colors mx-auto"
        onClick={handleSystemClick}
        onMouseMove={handleMouseMove}
      >
        {/* Render Tetragram Lines */}
        {STAFF_LINE_Y_POSITIONS.map((y, index) => (
          <line
            key={`line-${index}`}
            x1={0}
            y1={y}
            x2={system.width}
            y2={y}
            stroke="#2a2a2a"
            strokeWidth="1.5"
          />
        ))}

        {/* Render Elements */}
        {system.elements.map((el) => {
          const y = el.pitch ? pitchToY(el.pitch) : 0;
          const isSelected = state.selectedElementId === el.id;

          return (
            <g 
                key={el.id} 
                transform={`translate(${el.x}, ${y})`}
                onClick={(e) => handleElementClick(e, el.id)}
                className="hover:opacity-80 transition-opacity"
            >
              {/* Hitbox for easier clicking */}
              <rect x="-10" y="-15" width="20" height="30" fill="transparent" />

              {el.type === 'NEUME' && el.neumeType && (
                <>
                  <NoteHead type={el.neumeType} selected={isSelected} />
                </>
              )}
              
              {el.type === 'CLEF' && el.clefType && (
                <Clef type={el.clefType} selected={isSelected} />
              )}

              {/* Lyrics */}
              {el.text && (
                 <text
                 x={0}
                 y={40} // Distance below note
                 textAnchor="middle"
                 className={`text-[14px] font-serif fill-ink select-none ${isSelected ? 'fill-blue-600 font-bold' : ''}`}
               >
                 {el.text}
               </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};