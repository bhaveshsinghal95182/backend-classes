const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'test.txt');
const fileContent = 'Hello from fs.readFile!\nThis is a sample file content.';

fs.writeFileSync(filePath, fileContent);

function readFileSynchronous(file) {
  try {
    const data = fs.readFileSync(file, 'utf8');
    console.log('\n--- Synchronous Read ---');
    console.log('Content:', data);
  } catch (error) {
    console.error('\n--- Synchronous Read Error ---');
    console.error('Error:', error.message);
  }
}

async function readFileAsyncAwait(file) {
  try {
    const data = await fs.promises.readFile(file, 'utf8');
    console.log('\n--- Async/Await Read ---');
    console.log('Content:', data);
  } catch (error) {
    console.error('\n--- Async/Await Read Error ---');
    console.error('Error:', error.message);
  }
}

function readFilePromises(file) {
  fs.promises.readFile(file, 'utf8')
    .then(data => {
      console.log('\n--- Promises Read ---');
      console.log('Content:', data);
    })
    .catch(error => {
      console.error('\n--- Promises Read Error ---');
      console.error('Error:', error.message);
    });
}

function readFileCallbacks(file) {
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) {
      console.error('\n--- Callbacks Read Error ---');
      console.error('Error:', err.message);
      return;
    }
    console.log('\n--- Callbacks Read ---');
    console.log('Content:', data);
  });
}

readFileSynchronous(filePath);
readFileAsyncAwait(filePath);
readFilePromises(filePath);
readFileCallbacks(filePath);