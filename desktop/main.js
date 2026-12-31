
// const { app, BrowserWindow } = require('electron');
// const path = require('path');

// function crearVentana() {

//     const ventana = new BrowserWindow({
//         width: 900,
//         height: 650,

//         minWidth: 700,
//         minHeight: 500,

//         title: 'AIM Messenger',

//         backgroundColor: '#dce8f5',

//         webPreferences: {
//             preload: path.join(__dirname, 'preload.js'),
//             contextIsolation: true,
//             nodeIntegration: false
//         }
//     });

//     ventana.loadFile(
//         path.join(__dirname, '../public/index.html')
//     );
// }

// app.whenReady().then(() => {
//     crearVentana();

//     app.on('activate', () => {
//         if (BrowserWindow.getAllWindows().length === 0) {
//             crearVentana();
//         }
//     });
// });

// app.on('window-all-closed', () => {
//     if (process.platform !== 'darwin') {
//         app.quit();
//     }
// });

const { app, BrowserWindow } = require('electron');

function crearVentana() {

    const ventana = new BrowserWindow({
        width: 900,
        height: 650,
        minWidth: 700,
        minHeight: 500,

        title: 'AIM Messenger',

        backgroundColor: '#c9d9eb',

        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });
    ventana.loadURL('https://TU-SERVIDOR.onrender.com');
    // ventana.loadURL('http://127.0.0.1:3000');
}

app.whenReady().then(crearVentana);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
