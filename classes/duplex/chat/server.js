// server.js
// A simple Node.js TCP chat server that supports usernames.

const net = require('net');
const fs = require('fs');

// Port for the server to listen on
const PORT = 3002;

// Array to hold all connected client sockets
let clients = [];

// Create a writable stream to log chat messages
const logStream = fs.createWriteStream('chat-log.txt', { flags: 'a' });

// Function to broadcast a message to all clients except the sender
const broadcast = (message, senderSocket) => {
  clients.forEach(client => {
    // We send the message to every client, including the sender,
    // so they can see their own message in the chat log.
    // The client-side code will handle not duplicating the input.
    if (client.writable) {
      client.write(message);
    }
  });
  // Log the broadcasted message to the console
  process.stdout.write(message);
  // Log to file
  logStream.write(message);
};

// Create the TCP server
const server = net.createServer(socket => {
  // We will wait for the client to send their username first.
  socket.username = null;
  
  const clientId = `${socket.remoteAddress}:${socket.remotePort}`;
  console.log(`New client connected: ${clientId}. Waiting for username...`);

  // Add the new client socket to our list
  clients.push(socket);

  // Handle incoming data from a client
  socket.on('data', data => {
    const message = data.toString().trim();

    // The first message from a client is their username
    if (!socket.username) {
      socket.username = message;
      socket.write(`Welcome to the chat, ${socket.username}!\n`);
      const announcement = `${socket.username} has joined the chat.\n`;
      broadcast(announcement, socket);
      return; // Stop further execution for this data event
    }

    // Subsequent messages are chat messages
    const chatMessage = `${socket.username}: ${message}\n`;
    broadcast(chatMessage, socket);
  });

  // Handle client disconnection
  socket.on('end', () => {
    if (socket.username) {
      console.log(`Client ${socket.username} disconnected.`);
      const message = `${socket.username} has left the chat.\n`;
      broadcast(message, socket);
    } else {
      console.log(`Client ${clientId} disconnected before setting a username.`);
    }
    // Remove the client from the array
    clients = clients.filter(client => client !== socket);
  });
  
  // Handle connection closing
  socket.on('close', () => {
    // This event can fire after 'end', so we ensure the client is removed.
    clients = clients.filter(client => client !== socket);
  });

  // Handle errors
  socket.on('error', err => {
    console.log(`Error with client ${socket.username || clientId}: ${err.message}`);
    // Ensure the socket is removed on error as well
    clients = clients.filter(client => client !== socket);
  });
});

// Start listening for connections
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log('Chat history will be saved in chat-log.txt');
});
