import { createReadStream, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

const filePath = path.join("sample.txt");

const fileContent =
  "This is line 1.\nThis is line 2.\nAnd this is the final line.\n";

try {
  writeFileSync(filePath, fileContent);
  console.log(`Successfully created a sample file at: ${filePath}`);
} catch (error) {
  console.error("Error creating the sample file:", error);
  process.exit(1);
}

const readStream = createReadStream(filePath, { encoding: "utf8" });

readStream.on("data", (chunk) => {
  console.log("--- Received a chunk of data ---");
  console.log(chunk);
});

readStream.on("end", () => {
  console.log("--- End of stream ---");
  console.log("File has been completely read.");

  try {
    unlinkSync(filePath);
    console.log(`Successfully deleted the sample file: ${filePath}`);
  } catch (error) {
    console.error("Error deleting the sample file:", error);
  }
});

readStream.on("error", (err) => {
  console.error("An error occurred while reading the file:");
  console.error(err);
});

console.log("Starting to read the file with a stream...");
