import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logFilePath = path.join(logsDir, 'requests.txt');

// Logging middleware function
export const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;
  const userAgent = req.get('User-Agent') || 'Unknown';
  const ip = req.ip || req.connection.remoteAddress || 'Unknown';
  
  const logEntry = `[${timestamp}] ${method} ${url} - IP: ${ip} - User-Agent: ${userAgent}\n`;
  
  let bodyLog = '';
  if (req.body && Object.keys(req.body).length > 0) {
    bodyLog = ` - Body: ${JSON.stringify(req.body)}`;
  }
  
  const fullLogEntry = logEntry.replace('\n', bodyLog + '\n');
  
  fs.appendFile(logFilePath, fullLogEntry, (err) => {
    if (err) {
      console.error('Error writing to log file:', err);
    }
  });
  
  next();
};

export const responseLogger = (req, res, next) => {
  const originalSend = res.send;
  
  res.send = function(data) {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl || req.url;
    const statusCode = res.statusCode;
    
    const responseLogEntry = `[${timestamp}] Response: ${method} ${url} - Status: ${statusCode}\n`;
    
    fs.appendFile(logFilePath, responseLogEntry, (err) => {
      if (err) {
        console.error('Error writing response log:', err);
      }
    });
    
    console.log(`📤 Response: ${method} ${url} - Status: ${statusCode}`);
    
    originalSend.call(this, data);
  };
  
  next();
};
