
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const servidor = http.createServer(app);

const io = new Server(servidor);

app.use(express.static(
    path.join(__dirname, '../public')
));

io.on('connection', (socket) => {

    console.log('Usuario conectado:', socket.id);

    socket.on('chat:message', (datos) => {

        const mensaje = {
            nombre: String(datos.nombre).slice(0, 30),
            texto: String(datos.texto).slice(0, 1000),
            hora: new Date().toLocaleTimeString()
        };

        // Enviar mensaje a todos los usuarios
        io.emit('chat:message', mensaje);

    });

    socket.on('disconnect', () => {
        console.log('Usuario desconectado:', socket.id);
    });

});

const PORT = process.env.PORT || 3000;

servidor.listen(PORT, '0.0.0.0', () => {
    console.log(`AIM Messenger activo en puerto ${PORT}`);
});
// servidor.listen(3000, '127.0.0.1', () => {
//     console.log('AIM Messenger server iniciado');
//     console.log('http://127.0.0.1:3000');
// });
