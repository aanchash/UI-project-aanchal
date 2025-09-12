const socket = io();

let currentRoom = null;
let username = null;

// DOM Elements
const loginContainer = document.getElementById('login-container');
const chatContainer = document.getElementById('chat-container');
const usernameInput = document.getElementById('username-input');
const loginBtn = document.getElementById('login-btn');
const loginError = document.getElementById('login-error');

const roomList = document.getElementById('room-list');
const newRoomInput = document.getElementById('new-room-input');
const createRoomBtn = document.getElementById('create-room-btn');
const roomError = document.getElementById('room-error');

const currentRoomName = document.getElementById('current-room-name');
const leaveRoomBtn = document.getElementById('leave-room-btn');
const messages = document.getElementById('messages');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');

// Login
loginBtn.addEventListener('click', () => {
  const user = usernameInput.value.trim();
  if (user) {
    username = user;
    loginContainer.classList.add('hidden');
    chatContainer.classList.remove('hidden');
    // Request room list? But server doesn't have initial list, rooms are created dynamically.
    // For now, assume some default rooms or user creates.
    // To get existing rooms, perhaps server sends on connection, but not implemented.
    // Add a default room.
    addRoomToList('General');
  } else {
    loginError.textContent = 'Please enter a username';
  }
});

// Create Room
createRoomBtn.addEventListener('click', () => {
  const roomName = newRoomInput.value.trim();
  if (roomName) {
    socket.emit('createRoom', roomName);
    newRoomInput.value = '';
  } else {
    roomError.textContent = 'Please enter a room name';
  }
});

// Join Room
function joinRoom(roomName) {
  if (currentRoom) {
    socket.emit('leaveRoom'); // Not implemented, but can add
  }
  socket.emit('join', { username, room: roomName });
}

// Leave Room
leaveRoomBtn.addEventListener('click', () => {
  if (currentRoom) {
    socket.emit('leaveRoom', currentRoom);
    currentRoom = null;
    currentRoomName.textContent = 'Select a room';
    messageForm.classList.add('hidden');
    leaveRoomBtn.classList.add('hidden');
    messages.innerHTML = '';
  }
});

// Send Message
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = messageInput.value.trim();
  if (msg && currentRoom) {
    socket.emit('sendMessage', msg);
    messageInput.value = '';
  }
});

// Socket Events
socket.on('joined', (data) => {
  currentRoom = data.room;
  currentRoomName.textContent = `Room: ${currentRoom}`;
  messageForm.classList.remove('hidden');
  leaveRoomBtn.classList.remove('hidden');
  messages.innerHTML = '';
  data.messages.forEach(displayMessage);
  data.users.forEach(user => {
    // Maybe show users, but not implemented
  });
});

socket.on('roomCreated', (roomName) => {
  addRoomToList(roomName);
});

socket.on('message', (msg) => {
  displayMessage(msg);
  scrollToBottom();
});

socket.on('userJoined', (user) => {
  displayMessage({ sender: 'System', message: `${user} joined the room`, timestamp: new Date().toISOString() });
});

socket.on('userLeft', (user) => {
  displayMessage({ sender: 'System', message: `${user} left the room`, timestamp: new Date().toISOString() });
});

socket.on('error', (msg) => {
  alert(msg);
});

// Helper Functions
function addRoomToList(roomName) {
  const li = document.createElement('li');
  li.textContent = roomName;
  li.addEventListener('click', () => joinRoom(roomName));
  roomList.appendChild(li);
}

function displayMessage(msg) {
  const div = document.createElement('div');
  div.className = 'message';
  const sender = document.createElement('div');
  sender.className = 'sender';
  sender.textContent = msg.sender;
  const timestamp = document.createElement('div');
  timestamp.className = 'timestamp';
  timestamp.textContent = new Date(msg.timestamp).toLocaleString();
  const content = document.createElement('div');
  content.className = 'content';
  content.innerHTML = formatMessage(msg.message);
  div.appendChild(sender);
  div.appendChild(timestamp);
  div.appendChild(content);
  messages.appendChild(div);
}

function formatMessage(text) {
  // Simple formatting: *bold*, _italic_, detect links
  text = text.replace(/\*(.*?)\*/g, '<b>$1</b>');
  text = text.replace(/_(.*?)_/g, '<i>$1</i>');
  text = text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
  return text;
}

function scrollToBottom() {
  messages.scrollTop = messages.scrollHeight;
}

// Add default room
addRoomToList('General');
