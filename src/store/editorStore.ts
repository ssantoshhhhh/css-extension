import { create } from 'zustand';

interface EditorState {
  isPickerActive: boolean;
  isPanelVisible: boolean;
  selectedElement: HTMLElement | null;
  selectedSelector: string | null;
  setPickerActive: (active: boolean) => void;
  setPanelVisible: (visible: boolean) => void;
  setSelectedElement: (element: HTMLElement | null, selector: string | null) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  isPickerActive: false,
  isPanelVisible: false,
  selectedElement: null,
  selectedSelector: null,
  setPickerActive: (active) => set({ isPickerActive: active }),
  setPanelVisible: (visible) => set({ isPanelVisible: visible }),
  setSelectedElement: (element, selector) => set({ selectedElement: element, selectedSelector: selector }),
}));
