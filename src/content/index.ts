import React from 'react';
import { createRoot } from 'react-dom/client';
import { Panel } from './panel/Panel';
import { ElementPicker } from './picker/ElementPicker';
import tailwindCss from '../index.css?inline';

// Initialize picker (no assignment needed to purely run side-effects, but keeping reference if needed later)
new ElementPicker();

// Create container
const container = document.createElement('div');
container.id = 'visual-css-editor-root';
document.body.appendChild(container);

// Create shadow DOM
const shadowRoot = container.attachShadow({ mode: 'closed' });

// Add styles
const styleSheet = document.createElement('style');
styleSheet.textContent = tailwindCss;
shadowRoot.appendChild(styleSheet);

// Add mount point
const appMount = document.createElement('div');
appMount.id = 'visual-css-editor-app';
shadowRoot.appendChild(appMount);

// Mount React
const root = createRoot(appMount);
root.render(React.createElement(Panel));
