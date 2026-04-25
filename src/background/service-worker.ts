chrome.commands.onCommand.addListener((command: string) => {
  if (command === 'toggle-picker') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: chrome.tabs.Tab[]) => {
      const tabId = tabs[0]?.id;
      if (tabId) {
        chrome.tabs.sendMessage(tabId, { type: 'ACTIVATE_PICKER' });
      }
    });
  }
});
