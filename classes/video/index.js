// server.js

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 3001;

// Path to the video file. Make sure you have a 'video.mp4' file in the same directory.
const videoPath = path.join(__dirname, "video.mkv");

// Route to serve the main HTML page with the video player
app.get("/", (req, res) => {
  res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Video Streamer</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background-color: #f0f0f0;
                }
                video {
                    max-width: 90%;
                    border-radius: 8px;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                }
            </style>
        </head>
        <body>
            <div>
                <h1>Video Streaming Example</h1>
                <video id="videoPlayer" width="640" controls muted="muted">
                    <source src="/video" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        </body>
        </html>
    `);
});

// The core video streaming route
app.get("/video", (req, res) => {
  // Ensure the video file exists
  if (!fs.existsSync(videoPath)) {
    return res.status(404).send("Video not found.");
  }

  // Get video file stats
  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    // The 'Range' header is present, so the client is requesting a specific part of the file.
    // It looks like: 'bytes=98304-'

    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    // Ensure the start and end values are valid
    if (start >= fileSize) {
      res
        .status(416)
        .send("Requested range not satisfiable\n" + start + " >= " + fileSize);
      return;
    }

    const chunksize = end - start + 1;
    const file = fs.createReadStream(videoPath, { start, end });

    // Prepare the response headers for a partial content response
    const head = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": "video/mp4",
    };

    res.writeHead(206, head); // 206 Partial Content
    file.pipe(res); // Pipe the video chunk to the response
  } else {
    // No 'Range' header, so send the entire file
    const head = {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    };
    res.writeHead(200, head); // 200 OK
    fs.createReadStream(videoPath).pipe(res);
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
