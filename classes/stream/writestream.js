
const fs = require('fs');
const path = require('path');

const filePath = path.join('output.txt');

const writeStream = fs.createWriteStream(filePath, { encoding: 'utf8' });

writeStream.on('finish', () => {
  console.log('--- Finished writing ---');
  console.log('All data has been successfully written to the file.');
  
  const content = fs.readFileSync(filePath, 'utf8');
  console.log('\nFile Content Verification:');
  console.log('--------------------------');
  console.log(content);
  console.log('--------------------------');
  
  fs.unlinkSync(filePath);
  console.log(`Successfully deleted the output file: ${filePath}`);
});

writeStream.on('error', (err) => {
  console.error('An error occurred while writing to the file:');
  console.error(err);
});


console.log('Starting to write to the file with a stream...');

writeStream.write('Hello, this is the first line.\n');
writeStream.write('Writing with streams is memory efficient.\n');
writeStream.write('You can write large amounts of data without loading it all into RAM.\n');

writeStream.end('This is the final line. Goodbye!\n');
