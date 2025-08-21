const fs = require("fs");
const path = require("path");

const baseFilePath = path.join(__dirname, "output");
if (!fs.existsSync(baseFilePath)) {
  fs.mkdirSync(baseFilePath);
}

function writeFileSynchronous(fileName, content) {
  const filePath = path.join(baseFilePath, fileName);
  try {
    fs.writeFileSync(filePath, content, "utf8");
    console.log(`\n--- Synchronous Write ---`);
    console.log(`Successfully wrote to ${filePath}`);
  } catch (error) {
    console.error(`\n--- Synchronous Write Error ---`);
    console.error(`Error writing to ${filePath}:`, error.message);
  }
}

async function writeFileAsyncAwait(fileName, content) {
  const filePath = path.join(baseFilePath, fileName);
  try {
    await fs.promises.writeFile(filePath, content, "utf8");
    console.log(`\n--- Async/Await Write ---`);
    console.log(`Successfully wrote to ${filePath}`);
  } catch (error) {
    console.error(`\n--- Async/Await Write Error ---`);
    console.error(`Error writing to ${filePath}:`, error.message);
  }
}

function writeFilePromises(fileName, content) {
  const filePath = path.join(baseFilePath, fileName);
  fs.promises
    .writeFile(filePath, content, "utf8")
    .then(() => {
      console.log(`\n--- Promises Write ---`);
      console.log(`Successfully wrote to ${filePath}`);
    })
    .catch((error) => {
      console.error(`\n--- Promises Write Error ---`);
      console.error(`Error writing to ${filePath}:`, error.message);
    });
}

function writeFileCallbacks(fileName, content) {
  const filePath = path.join(baseFilePath, fileName);
  fs.writeFile(filePath, content, "utf8", (err) => {
    if (err) {
      console.error(`\n--- Callbacks Write Error ---`);
      console.error(`Error writing to ${filePath}:`, err.message);
      return;
    }
    console.log(`\n--- Callbacks Write ---`);
    console.log(`Successfully wrote to ${filePath}`);
  });
}

writeFileSynchronous("sync_file.txt", "Content written synchronously.");
writeFileAsyncAwait(
  "async_await_file.txt",
  "Content written with async/await."
).then(() => {});
writeFilePromises("promises_file.txt", "Content written with Promises.");
writeFileCallbacks("callbacks_file.txt", "Content written with callbacks.");
