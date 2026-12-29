// cầu nối an toàn giữa trang và phần cập nhật của app Windows
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('xpressDesktop', {
  version: () => ipcRenderer.invoke('app-version'),
  checkUpdates: () => ipcRenderer.invoke('check-updates'),
  installUpdate: () => ipcRenderer.invoke('install-update'),
  onUpdate: cb => ipcRenderer.on('update-status', (_e, st) => cb(st)),
});
