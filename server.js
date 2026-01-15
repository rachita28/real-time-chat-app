const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Store messages in memory (for demo)
let messages = [];

// Handle Socket.IO connections
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Send previous messages to new user
  socket.emit('load messages', messages);
  
  socket.on('chat message', (msg) => {
    const messageData = {
      id: Date.now(),
      text: msg,
      timestamp: new Date().toLocaleTimeString()
    };
    messages.push(messageData);
    // Keep only last 50 messages
    if (messages.length > 50) messages.shift();
    
    io.emit('chat message', messageData);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
