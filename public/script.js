const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');
const userCount = document.getElementById('userCount');

// Track connection status
let isConnected = false;

// Load initial messages
socket.on('load messages', (loadedMessages) => {
    loadedMessages.forEach(addMessage);
});

// Handle new messages
socket.on('chat message', (msg) => {
    addMessage(msg);
});

// Send message
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim()) {
        socket.emit('chat message', input.value.trim());
        input.value = '';
    }
});

// Connection status
socket.on('connect', () => {
    isConnected = true;
    console.log('Connected to server');
});

socket.on('disconnect', () => {
    isConnected = false;
    console.log('Disconnected from server');
});

// Add message to UI
function addMessage(msg) {
    const item = document.createElement('li');
    item.className = 'message';
    item.innerHTML = `
        <strong>${msg.text}</strong>
        <span>${msg.timestamp}</span>
    `;
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
}
