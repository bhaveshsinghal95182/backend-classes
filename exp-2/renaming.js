const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'rename_test_files');

function setupFileForRename(fileName, content = 'Content for renaming.') {
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }
  const filePath = path.join(baseDir, fileName);
  fs.writeFileSync(filePath, content, 'utf8');
}

function renameFileSynchronous(oldName, newName) {
  const oldPath = path.join(baseDir, oldName);
  const newPath = path.join(baseDir, newName);
  try {
    setupFileForRename(oldName);
    fs.renameSync(oldPath, newPath);
    console.log(`\n--- Synchronous Rename ---`);
    console.log(`Successfully renamed "${oldName}" to "${newName}"`);
  } catch (error) {
    console.error(`\n--- Synchronous Rename Error ---`);
    console.error(`Error renaming "${oldName}":`, error.message);
  }
}

async function renameFileAsyncAwait(oldName, newName) {
  const oldPath = path.join(baseDir, oldName);
  const newPath = path.join(baseDir, newName);
  try {
    setupFileForRename(oldName);
    await fs.promises.rename(oldPath, newPath);
    console.log(`\n--- Async/Await Rename ---`);
    console.log(`Successfully renamed "${oldName}" to "${newName}"`);
  } catch (error) {
    console.error(`\n--- Async/Await Rename Error ---`);
    console.error(`Error renaming "${oldName}":`, error.message);
  }
}

function renameFilePromises(oldName, newName) {
  const oldPath = path.join(baseDir, oldName);
  const newPath = path.join(baseDir, newName);

  fs.promises.writeFile(oldPath, 'Content for renaming.', 'utf8')
    .then(() => fs.promises.rename(oldPath, newPath))
    .then(() => {
      console.log(`\n--- Promises Rename ---`);
      console.log(`Successfully renamed "${oldName}" to "${newName}"`);
    })
    .catch(error => {
      console.error(`\n--- Promises Rename Error ---`);
      console.error(`Error renaming "${oldName}":`, error.message);
    });
}

function renameFileCallbacks(oldName, newName) {
  const oldPath = path.join(baseDir, oldName);
  const newPath = path.join(baseDir, newName);

  // Use fs.writeFile to ensure the file exists for the callback chain
  fs.writeFile(oldPath, 'Content for renaming.', 'utf8', (writeErr) => {
    if (writeErr) {
      console.error(`\n--- Callbacks Rename Error (Initial Write) ---`);
      console.error(`Error writing to "${oldName}":`, writeErr.message);
      return;
    }
    fs.rename(oldPath, newPath, (renameErr) => {
      if (renameErr) {
        console.error(`\n--- Callbacks Rename Error ---`);
        console.error(`Error renaming "${oldName}":`, renameErr.message);
        return;
      }
      console.log(`\n--- Callbacks Rename ---`);
      console.log(`Successfully renamed "${oldName}" to "${newName}"`);
    });
  });
}

// Ensure base directory exists for all operations
if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
} else {
  // Clean up any old files from previous runs to ensure clean test
  fs.readdirSync(baseDir).forEach(file => {
    fs.unlinkSync(path.join(baseDir, file));
  });
}


renameFileSynchronous('sync_old.txt', 'sync_new.txt');

// Using async/await to sequence the execution for better demonstration
(async () => {
  await renameFileAsyncAwait('async_old.txt', 'async_new.txt');
  renameFilePromises('promises_old.txt', 'promises_new.txt');
  // Add a small delay for callbacks to ensure file exists before next operation if needed
  setTimeout(() => {
    renameFileCallbacks('callbacks_old.txt', 'callbacks_new.txt');
  }, 100); // Give a brief moment for promises to start their write process
})();