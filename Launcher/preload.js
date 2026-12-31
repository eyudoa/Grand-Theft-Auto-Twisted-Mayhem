'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('launcherAPI', {
  status: () => ipcRenderer.invoke('launcher:status'),
  pickFolder: (options) => ipcRenderer.invoke('launcher:pick-folder', options || {}),
  pickGame: (options) => ipcRenderer.invoke('launcher:pick-game', options || {}),
  setGame: (exe) => ipcRenderer.invoke('launcher:set-game', { exe }),
  launch: () => ipcRenderer.invoke('launcher:launch'),
  uninstallGame: () => ipcRenderer.invoke('launcher:uninstall-game'),
  openFolder: (which, extraPath) => ipcRenderer.invoke('launcher:open-folder', { which, path: extraPath || '' }),
  startDownload: (targetPath, versionId) => ipcRenderer.invoke('launcher:download-start', { path: targetPath, versionId: versionId || '' }),
  downloadStatus: () => ipcRenderer.invoke('launcher:download-status'),
  workshopList: () => ipcRenderer.invoke('launcher:workshop-list'),
  workshopCheckUpdates: () => ipcRenderer.invoke('launcher:workshop-check-updates'),
  workshopInstall: (id) => ipcRenderer.invoke('launcher:workshop-install', { id }),
  workshopUninstall: (id) => ipcRenderer.invoke('launcher:workshop-uninstall', { id }),
  verifyIntegrity: () => ipcRenderer.invoke('launcher:integrity-start'),
  integrityStatus: () => ipcRenderer.invoke('launcher:integrity-status')
});