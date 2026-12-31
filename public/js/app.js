
// const socket = io('http://127.0.0.1:3000');
const socket = io();

const nombre = document.getElementById('nombre');
const mensaje = document.getElementById('mensaje');
const enviar = document.getElementById('enviar');
const mensajes = document.getElementById('mensajes');
const estado = document.getElementById('estado');

// Detectar conexión
socket.on('connect', () => {
    estado.textContent = '● Conectado';
});

// Detectar desconexión
socket.on('disconnect', () => {
    estado.textContent = '● Desconectado';
});

// Enviar mensaje
function enviarMensaje() {

    const usuario = nombre.value.trim();
    const texto = mensaje.value.trim();

    if (usuario === '' || texto === '') {
        return;
    }

    socket.emit('chat:message', {
        nombre: usuario,
        texto: texto
    });

    mensaje.value = '';
    mensaje.focus();
}

// Recibir mensajes
socket.on('chat:message', (datos) => {

    const nuevo = document.createElement('div');
    nuevo.className = 'message';

    const usuario = document.createElement('strong');
    usuario.textContent = datos.nombre;

    const hora = document.createElement('small');
    hora.textContent = datos.hora;

    const contenido = document.createElement('div');
    contenido.textContent = datos.texto;

    nuevo.appendChild(usuario);
    nuevo.appendChild(hora);
    nuevo.appendChild(contenido);

    mensajes.appendChild(nuevo);

    mensajes.scrollTop = mensajes.scrollHeight;
});

// Botón enviar
enviar.addEventListener('click', enviarMensaje);

// Enviar con Enter
mensaje.addEventListener('keydown', (e) => {

    if (e.key === 'Enter') {
        enviarMensaje();
    }

});
