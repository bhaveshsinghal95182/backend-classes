const fs = require('fs');
const path = require('path');

const baseFilePath = path.join(__dirname, 'append_output');
if (!fs.existsSync(baseFilePath)) {
  fs.mkdirSync(baseFilePath);
}

function ensureFile(fileName, initialContent) {
  const filePath = path.join(baseFilePath, fileName);
  fs.writeFileSync(filePath, initialContent, 'utf8');
}

function appendFileSynchronous(fileName, contentToAppend) {
  const filePath = path.join(baseFilePath, fileName);
  try {
    ensureFile(fileName, 'Initial content for synchronous file.\n');
    fs.appendFileSync(filePath, contentToAppend, 'utf8');
    console.log(`\n--- Synchronous Append ---`);
    console.log(`Successfully appended to ${filePath}`);
  } catch (error) {
    console.error(`\n--- Synchronous Append Error ---`);
    console.error(`Error appending to ${filePath}:`, error.message);
  }
}

async function appendFileAsyncAwait(fileName, contentToAppend) {
  const filePath = path.join(baseFilePath, fileName);
  try {
    await fs.promises.writeFile(filePath, 'Initial content for async/await file.\n', 'utf8');
    await fs.promises.appendFile(filePath, contentToAppend, 'utf8');
    console.log(`\n--- Async/Await Append ---`);
    console.log(`Successfully appended to ${filePath}`);
  } catch (error) {
    console.error(`\n--- Async/Await Append Error ---`);
    console.error(`Error appending to ${filePath}:`, error.message);
  }
}

function appendFilePromises(fileName, contentToAppend) {
  const filePath = path.join(baseFilePath, fileName);
  fs.promises.writeFile(filePath, 'Initial content for promises file.\n', 'utf8')
    .then(() => fs.promises.appendFile(filePath, contentToAppend, 'utf8'))
    .then(() => {
      console.log(`\n--- Promises Append ---`);
      console.log(`Successfully appended to ${filePath}`);
    })
    .catch(error => {
      console.error(`\n--- Promises Append Error ---`);
      console.error(`Error appending to ${filePath}:`, error.message);
    });
}

function appendFileCallbacks(fileName, contentToAppend) {
  const filePath = path.join(baseFilePath, fileName);
  fs.writeFile(filePath, 'Initial content for callbacks file.\n', 'utf8', (writeErr) => {
    if (writeErr) {
      console.error(`\n--- Callbacks Append Error (Initial Write) ---`);
      console.error(`Error writing to ${filePath}:`, writeErr.message);
      return;
    }
    fs.appendFile(filePath, contentToAppend, 'utf8', (appendErr) => {
      if (appendErr) {
        console.error(`\n--- Callbacks Append Error ---`);
        console.error(`Error appending to ${filePath}:`, appendErr.message);
        return;
      }
      console.log(`\n--- Callbacks Append ---`);
      console.log(`Successfully appended to ${filePath}`);
    });
  });
}

appendFileSynchronous('sync_append.txt', 'This content was appended synchronously.\n');
appendFileAsyncAwait('async_await_append.txt', 'This content was appended with async/await.\n');
appendFilePromises('promises_append.txt', 'This content was appended with Promises.\n');
appendFileCallbacks('callbacks_append.txt', 'This content was appended with callbacks.\n');