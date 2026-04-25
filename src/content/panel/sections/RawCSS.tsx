import React, { useState, useEffect } from 'react';
import { useEditorStore } from '../../../store/editorStore';

export const RawCSS: React.FC = () => {
  const { selectedElement } = useEditorStore();
  const [cssText, setCssText] = useState('');

  useEffect(() => {
    try {
      if (selectedElement) {
        // @ts-ignore - Safely handle cases where style might not exist on weird DOM nodes
        const rawStyle = selectedElement?.style?.cssText || '';
        setCssText(rawStyle.replace(/; /g, ';\n'));
      } else {
        setCssText('');
      }
    } catch (err) {
      console.error("Visual CSS Editor Error:", err);
      setCssText('/* Error loading styles */');
    }
  }, [selectedElement]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCss = e.target.value;
    setCssText(newCss);
    
    try {
      if (selectedElement) {
        // @ts-ignore
        if (selectedElement.style) {
          // @ts-ignore
          selectedElement.style.cssText = newCss;
        }
      }
    } catch (err) {
      console.error("Failed to apply inline styles", err);
    }
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      <h3 className="text-sm font-semibold border-b border-gray-700 pb-1 text-blue-400">
        Inline CSS Editor
      </h3>
      <p className="text-xs text-gray-400 leading-relaxed mb-1">
        Directly type CSS below. It will inject instantly into the selected element.
      </p>
      
      {!selectedElement ? (
        <div className="text-xs italic text-gray-500 bg-gray-800 p-4 rounded border border-gray-700 text-center">
          Please click a div using the picker above to begin editing its CSS.
        </div>
      ) : (
        <textarea
          className="w-full h-48 bg-gray-950 text-green-400 font-mono text-[13px] p-3 rounded-lg border border-gray-600 focus:border-blue-400 focus:shadow-outline focus:outline-none resize-y"
          value={cssText}
          onChange={handleChange}
          placeholder="e.g. background-color: purple !important;&#10;border-radius: 12px;&#10;padding: 1rem;"
          spellCheck={false}
        />
      )}
    </div>
  );
};

