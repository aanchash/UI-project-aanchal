const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3001;

// Serve static files
app.use(express.static(__dirname + '/public'));

// Store active users and rooms
let users = new Set();
let rooms = {}; // roomName: { users: Set, messages: [] }

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // User joins with username
  socket.on('join', (data) => {
    const { username, room } = data;
    if (users.has(username)) {
      socket.emit('error', 'Username already taken');
      return;
    }
    users.add(username);
    socket.username = username;
    socket.room = room;

    socket.join(room);

    if (!rooms[room]) {
      rooms[room] = { users: new Set(), messages: [] };
    }
    rooms[room].users.add(username);

    // Notify others in room
    socket.to(room).emit('userJoined', username);

    // Send room info
    socket.emit('joined', { room, users: Array.from(rooms[room].users), messages: rooms[room].messages });
  });

  // Create room
  socket.on('createRoom', (roomName) => {
    if (!rooms[roomName]) {
      rooms[roomName] = { users: new Set(), messages: [] };
      io.emit('roomCreated', roomName);
    } else {
      socket.emit('error', 'Room already exists');
    }
  });

  // Send message
  socket.on('sendMessage', (message) => {
    const room = socket.room;
    const timestamp = new Date().toISOString();
    const msg = { sender: socket.username, message, timestamp };
    rooms[room].messages.push(msg);
    io.to(room).emit('message', msg);
  });

  // Disconnect
  socket.on('disconnect', () => {
    if (socket.username) {
      users.delete(socket.username);
      if (socket.room && rooms[socket.room]) {
        rooms[socket.room].users.delete(socket.username);
        socket.to(socket.room).emit('userLeft', socket.username);
        if (rooms[socket.room].users.size === 0) {
          delete rooms[socket.room];
        }
      }
    }
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
