
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('aim', {
    version: '1.0.0'
});
