const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('gmNativeSaves', {
  dir: function () { return ipcRenderer.invoke('gm-saves-dir'); },
  list: function () { return ipcRenderer.invoke('gm-saves-list'); },
  write: function (name, text) { return ipcRenderer.invoke('gm-saves-write', name, text); },
  remove: function (name) { return ipcRenderer.invoke('gm-saves-remove', name); }
});