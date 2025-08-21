// client.js
// A simple Node.js TCP chat client that supports usernames.

const net = require("net");
const readline = require("readline");

// Configuration for connecting to the server
const HOST = "127.0.0.1"; // localhost
const PORT = 3002;

// Create a new TCP client socket
const client = new net.Socket();

// Create an interface to read from the command line
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Connect to the server
client.connect(PORT, HOST, () => {
  console.log(`Connected to chat server at ${HOST}:${PORT}`);

  // Ask for the username after connecting
  rl.question("Please enter your username: ", (username) => {
    // Send the username to the server
    client.write(username);

    // Set the prompt to show we are ready for messages
    rl.setPrompt("> ");
    rl.prompt();
  });
});

// Handle data received from the server
client.on("data", (data) => {
  // To prevent re-printing our own message, we clear the current line
  // and move the cursor to the beginning before writing the new message.
  process.stdout.clearLine();
  process.stdout.cursorTo(0);
  process.stdout.write(data.toString());
  // Re-display the prompt for the user
  rl.prompt(true);
});

// Handle the connection closing
client.on("close", () => {
  console.log("\nConnection closed.");
  process.exit();
});

// Handle errors
client.on("error", (err) => {
  console.error(`\nConnection Error: ${err.message}`);
  process.exit();
});

// Read input from the command line and send it to the server
rl.on("line", (line) => {
  // Send the typed message to the server
  if (line.trim()) {
    // Don't send empty messages
    client.write(line);
  }
  // Re-display the prompt
  rl.prompt(true);
});
