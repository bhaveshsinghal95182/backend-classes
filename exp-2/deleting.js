const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "output");
const appendOutputDir = path.join(__dirname, "append_output");

function setupFiles() {
  const dirsToSetup = [outputDir, appendOutputDir];

  dirsToSetup.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(
      path.join(dir, "temp_file_1.txt"),
      "Content for deletion demo 1."
    );
    fs.writeFileSync(
      path.join(dir, "temp_file_2.txt"),
      "Content for deletion demo 2."
    );
    fs.writeFileSync(path.join(dir, "sync_created.txt"), "Sync created file.");
    fs.writeFileSync(
      path.join(dir, "async_await_created.txt"),
      "Async/await created file."
    );
    fs.writeFileSync(
      path.join(dir, "promises_created.txt"),
      "Promises created file."
    );
    fs.writeFileSync(
      path.join(dir, "callbacks_created.txt"),
      "Callbacks created file."
    );
  });
  console.log("--- Files setup for deletion demonstration ---");
}

function cleanupEmptyDirectorySynchronous(dirPath) {
  try {
    const files = fs.readdirSync(dirPath);
    if (files.length === 0) {
      fs.rmdirSync(dirPath);
      console.log(`Removed empty directory (sync): ${dirPath}`);
    } else {
      console.log(`Directory ${dirPath} not empty, skipping removal.`);
    }
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error(`Error cleaning up directory ${dirPath}: ${error.message}`);
    }
  }
}

function deleteFilesSynchronous() {
  console.log("\n--- Synchronous Deletion ---");
  [outputDir, appendOutputDir].forEach((dir) => {
    try {
      const files = fs.readdirSync(dir);
      files.forEach((file) => {
        const filePath = path.join(dir, file);
        try {
          fs.unlinkSync(filePath);
          console.log(`Deleted (sync): ${filePath}`);
        } catch (error) {
          console.error(`Error deleting (sync) ${filePath}: ${error.message}`);
        }
      });
      cleanupEmptyDirectorySynchronous(dir);
    } catch (error) {
      if (error.code === "ENOENT") {
        console.log(
          `Directory ${dir} does not exist, skipping synchronous deletion.`
        );
      } else {
        console.error(
          `Error reading directory (sync) ${dir}: ${error.message}`
        );
      }
    }
  });
}

async function cleanupEmptyDirectoryAsyncAwait(dirPath) {
  try {
    const files = await fs.promises.readdir(dirPath);
    if (files.length === 0) {
      await fs.promises.rmdir(dirPath);
      console.log(`Removed empty directory (async/await): ${dirPath}`);
    } else {
      console.log(`Directory ${dirPath} not empty, skipping removal.`);
    }
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error(`Error cleaning up directory ${dirPath}: ${error.message}`);
    }
  }
}

async function deleteFilesAsyncAwait() {
  console.log("\n--- Async/Await Deletion ---");
  for (const dir of [outputDir, appendOutputDir]) {
    try {
      const files = await fs.promises.readdir(dir);
      await Promise.all(
        files.map(async (file) => {
          const filePath = path.join(dir, file);
          try {
            await fs.promises.unlink(filePath);
            console.log(`Deleted (async/await): ${filePath}`);
          } catch (error) {
            console.error(
              `Error deleting (async/await) ${filePath}: ${error.message}`
            );
          }
        })
      );
      await cleanupEmptyDirectoryAsyncAwait(dir);
    } catch (error) {
      if (error.code === "ENOENT") {
        console.log(
          `Directory ${dir} does not exist, skipping async/await deletion.`
        );
      } else {
        console.error(
          `Error reading directory (async/await) ${dir}: ${error.message}`
        );
      }
    }
  }
}

function cleanupEmptyDirectoryPromises(dirPath) {
  return fs.promises
    .readdir(dirPath)
    .then((files) => {
      if (files.length === 0) {
        return fs.promises
          .rmdir(dirPath)
          .then(() =>
            console.log(`Removed empty directory (promises): ${dirPath}`)
          );
      } else {
        console.log(`Directory ${dirPath} not empty, skipping removal.`);
        return Promise.resolve();
      }
    })
    .catch((error) => {
      if (error.code !== "ENOENT") {
        console.error(
          `Error cleaning up directory ${dirPath}: ${error.message}`
        );
      }
      return Promise.resolve(); // Continue even if directory doesn't exist or error
    });
}

function deleteFilesPromises() {
  console.log("\n--- Promises Deletion ---");
  const deletePromises = [];

  [outputDir, appendOutputDir].forEach((dir) => {
    deletePromises.push(
      fs.promises
        .readdir(dir)
        .then((files) => {
          const fileUnlinkPromises = files.map((file) => {
            const filePath = path.join(dir, file);
            return fs.promises
              .unlink(filePath)
              .then(() => console.log(`Deleted (promises): ${filePath}`))
              .catch((error) =>
                console.error(
                  `Error deleting (promises) ${filePath}: ${error.message}`
                )
              );
          });
          return Promise.all(fileUnlinkPromises);
        })
        .then(() => cleanupEmptyDirectoryPromises(dir))
        .catch((error) => {
          if (error.code === "ENOENT") {
            console.log(
              `Directory ${dir} does not exist, skipping promises deletion.`
            );
          } else {
            console.error(
              `Error reading directory (promises) ${dir}: ${error.message}`
            );
          }
          return Promise.resolve(); // Continue even if directory doesn't exist or error
        })
    );
  });
  return Promise.all(deletePromises);
}

function deleteFilesCallbacks() {
  console.log("\n--- Callbacks Deletion ---");
  const dirs = [outputDir, appendOutputDir];
  let completedDirs = 0;

  dirs.forEach((dir) => {
    fs.readdir(dir, (err, files) => {
      if (err) {
        if (err.code === "ENOENT") {
          console.log(
            `Directory ${dir} does not exist, skipping callbacks deletion.`
          );
        } else {
          console.error(
            `Error reading directory (callbacks) ${dir}: ${err.message}`
          );
        }
        completedDirs++;
        if (completedDirs === dirs.length) {
        }
        return;
      }

      if (files.length === 0) {
        fs.rmdir(dir, (rmdirErr) => {
          if (rmdirErr) {
            if (rmdirErr.code === "ENOTEMPTY") {
              console.log(`Directory ${dir} not empty, skipping removal.`);
            } else {
              console.error(
                `Error removing empty directory (callbacks) ${dir}: ${rmdirErr.message}`
              );
            }
          } else {
            console.log(`Removed empty directory (callbacks): ${dir}`);
          }
          completedDirs++;
          if (completedDirs === dirs.length) {
          }
        });
        return;
      }

      let deletedCount = 0;
      files.forEach((file) => {
        const filePath = path.join(dir, file);
        fs.unlink(filePath, (unlinkErr) => {
          if (unlinkErr) {
            console.error(
              `Error deleting (callbacks) ${filePath}: ${unlinkErr.message}`
            );
          } else {
            console.log(`Deleted (callbacks): ${filePath}`);
          }
          deletedCount++;
          if (deletedCount === files.length) {
            fs.rmdir(dir, (rmdirErr) => {
              if (rmdirErr) {
                if (rmdirErr.code === "ENOTEMPTY") {
                  console.log(`Directory ${dir} not empty, skipping removal.`);
                } else {
                  console.error(
                    `Error removing directory (callbacks) ${dir}: ${rmdirErr.message}`
                  );
                }
              } else {
                console.log(`Removed empty directory (callbacks): ${dir}`);
              }
              completedDirs++;
              if (completedDirs === dirs.length) {
              }
            });
          }
        });
      });
    });
  });
}

setupFiles();
deleteFilesSynchronous();

setupFiles();
deleteFilesAsyncAwait()
  .then(() => {
    setupFiles();
    return deleteFilesPromises();
  })
  .then(() => {
    setupFiles();
    deleteFilesCallbacks();
  });
