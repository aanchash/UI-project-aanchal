# Real-Time Chat Application

## Description
This is a real-time chat application built using Node.js, Express, and Socket.io for WebSocket communication. Users can join chat rooms, send messages with basic formatting, and see who else is in the room.

## Features
- User authentication with unique usernames
- Create and join chat rooms
- Real-time messaging with timestamps
- Basic text formatting: bold (*text*), italics (_text_), and clickable links
- Responsive design for different screen sizes
- Notifications when users join or leave rooms

## Installation

1. Ensure you have Node.js (version 14 or higher) installed.

2. Clone or download this repository.

3. Navigate to the project directory:

```bash
cd chat-app
```

4. Install dependencies:

```bash
npm install
```

## Usage

1. Start the server:

```bash
npm start
```

2. Open your browser and go to:

```
http://localhost:3000
```

3. Enter a unique username to join.

4. Create or join chat rooms and start chatting!

## Notes

- Usernames must be unique; duplicate usernames are not allowed.
- Rooms can be created dynamically.
- Messages support basic formatting using *bold* and _italic_ syntax.
- Links in messages are clickable.

## Troubleshooting

- If you encounter issues with ports, ensure port 3000 is free or modify the `PORT` variable in `server.js`.

## License

This project is provided as-is without any warranty.
