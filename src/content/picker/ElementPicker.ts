import { SelectorEngine } from './SelectorEngine';
import { useEditorStore } from '../../store/editorStore';

export class ElementPicker {
  private overlay: HTMLDivElement;
  private isActive: boolean = false;
  private hoveredElement: HTMLElement | null = null;
  private unbindHandlers: (() => void)[] = [];

  constructor() {
    this.overlay = document.createElement('div');
    Object.assign(this.overlay.style, {
      position: 'fixed',
      pointerEvents: 'none',
      border: '2px solid #3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      zIndex: '999999',
      display: 'none',
      transition: 'all 0.1s ease',
    });
    document.body.appendChild(this.overlay);

    useEditorStore.subscribe((state) => {
      if (state.isPickerActive !== this.isActive) {
        if (state.isPickerActive) this.activate();
        else this.deactivate();
      }
    });

    // Handle incoming messages for hotkeys/activation
    chrome.runtime.onMessage.addListener((message: any) => {
      if (message.type === 'ACTIVATE_PICKER') {
        const store = useEditorStore.getState();
        store.setPickerActive(true);
      }
    });
    
    // Add document level hotkey
    const keyHandler = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'c') {
        const store = useEditorStore.getState();
        store.setPickerActive(!store.isPickerActive);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  activate() {
    this.isActive = true;
    this.overlay.style.display = 'block';

    const onMouseMove = (e: MouseEvent) => {
      if (useEditorStore.getState().isPanelVisible) {
        // Prevent selecting the panel itself (which is in Shadow DOM usually)
        const path = e.composedPath();
        if (path.some(el => (el as Element).id === 'visual-css-editor-root')) {
          this.overlay.style.display = 'none';
          this.hoveredElement = null;
          return;
        }
      }

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;
      if (el && el !== this.overlay && el !== this.hoveredElement) {
        this.hoveredElement = el;
        const rect = el.getBoundingClientRect();
        Object.assign(this.overlay.style, {
          top: `${rect.top}px`,
          left: `${rect.left}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
          display: 'block',
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      if (!this.hoveredElement) return;
      e.preventDefault();
      e.stopPropagation();

      const selector = SelectorEngine.generate(this.hoveredElement);
      const store = useEditorStore.getState();
      
      store.setSelectedElement(this.hoveredElement, selector);
      store.setPickerActive(false);
      store.setPanelVisible(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        useEditorStore.getState().setPickerActive(false);
      }
    };

    document.addEventListener('mousemove', onMouseMove, { capture: true });
    document.addEventListener('click', onClick, { capture: true });
    document.addEventListener('keydown', onKeyDown, { capture: true });

    this.unbindHandlers = [
      () => document.removeEventListener('mousemove', onMouseMove, { capture: true }),
      () => document.removeEventListener('click', onClick, { capture: true }),
      () => document.removeEventListener('keydown', onKeyDown, { capture: true }),
    ];
  }

  deactivate() {
    this.isActive = false;
    this.overlay.style.display = 'none';
    this.hoveredElement = null;
    this.unbindHandlers.forEach((unbind) => unbind());
    this.unbindHandlers = [];
  }
}
