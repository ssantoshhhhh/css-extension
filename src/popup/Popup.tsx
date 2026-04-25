import { createRoot } from 'react-dom/client';
import '../index.css';

const Popup = () => {
  const handleActivate = async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.id) {
        await chrome.tabs.sendMessage(tab.id, { type: 'ACTIVATE_PICKER' });
      }
    } catch (error) {
      alert("Error: Cannot activate picker on this page. Please navigate to a standard website (like google.com) and try again. Extensions cannot run on chrome:// pages or new empty tabs.");
    }
  };

  return (
    <div className="p-4 bg-gray-900 text-white flex flex-col gap-4">
      <h1 className="text-lg font-bold">Visual CSS Editor</h1>
      <button
        onClick={handleActivate}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded w-full"
      >
        Activate Picker
      </button>
      <p className="text-xs text-gray-400">Shortcut: Alt+Shift+C</p>
    </div>
  );
};

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(<Popup />);
