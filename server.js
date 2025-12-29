const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);
const path = require('path');

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

io.on('connection', (socket) => {
    let currentRoom = 'Geral';
    socket.join(currentRoom);

    socket.on('join-room', (room) => {
        socket.leave(currentRoom);
        currentRoom = room;
        socket.join(currentRoom);
        console.log(`Usuário mudou para a sala: ${room}`);
    });

    socket.on('note', (note) => {
        socket.to(currentRoom).emit('note', note);
    });

    socket.on('chat', (msg) => {
        io.to(currentRoom).emit('chat', msg);
    });

    socket.on('force-crash', () => {
        io.to(currentRoom).emit('crash');
    });
});

http.listen(3000, '0.0.0.0', () => console.log('Piano rodando em http://localhost:3000'));
