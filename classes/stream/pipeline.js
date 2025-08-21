const fs = require('fs');
const { pipeline } = require('stream');
const path = require('path');

const sourcePath = path.join('input.txt');
const destPath = path.join('output-pipeline.txt');

// Create a sample input file for demonstration
fs.writeFileSync(sourcePath, 'This is a demo file for pipeline example.\nIt will be copied using stream.pipeline!\n');

const readStream = fs.createReadStream(sourcePath);
const writeStream = fs.createWriteStream(destPath);

pipeline(
  readStream,
  writeStream,
  (err) => {
    if (err) {
      console.error('Pipeline failed:', err);
    } else {
      console.log('Pipeline succeeded! File copied.');
      // Verify output
      const content = fs.readFileSync(destPath, 'utf8');
      console.log('\nOutput file content:');
      console.log('---------------------');
      console.log(content);
      console.log('---------------------');
      // Clean up
      fs.unlinkSync(sourcePath);
      fs.unlinkSync(destPath);
      console.log('Cleaned up demo files.');
    }
  }
); 