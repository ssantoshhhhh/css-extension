import React from 'react';
import { useEditorStore } from '../../store/editorStore';
import { RawCSS } from './sections/RawCSS';

export const Panel: React.FC = () => {
  const { isPanelVisible, setPanelVisible, selectedSelector } = useEditorStore();

  if (!isPanelVisible) return null;

  return (
    <div className="fixed top-4 right-4 w-80 bg-gray-900 text-white rounded-lg shadow-2xl flex flex-col z-[2147483647] overflow-hidden border border-gray-700">
      <div className="bg-gray-800 p-3 flex justify-between items-center cursor-move border-b border-gray-700">
        <h2 className="text-sm font-bold m-0 flex items-center gap-2">
          <span>🎨</span> Visual CSS Editor
        </h2>
        <button 
          onClick={() => setPanelVisible(false)}
          className="text-gray-400 hover:text-white bg-transparent border-none cursor-pointer text-lg p-1"
        >
          &times;
        </button>
      </div>

      <div className="p-4 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-wider mb-1 block">Selected Element</label>
          <div className="bg-gray-800 p-2 rounded text-xs font-mono break-all text-blue-300 border border-gray-700">
            {selectedSelector || 'No element selected'}
          </div>
        </div>
        
        <RawCSS />
      </div>
    </div>
  );
};
