import express from "express";

const app = express();

const PORT = 3000;

app.use(express.json());

// --- Routes ---

// 1. Route that uses the request BODY
// This route is designed to handle POST requests to the '/body' endpoint.
// It expects data to be sent in the request's body in JSON format.
// Example usage with curl:
// curl -X POST http://localhost:3000/body -H "Content-Type: application/json" -d '{"message": "Hello from the body!"}'
app.post("/body", (req, res) => {
  console.log("Request Body:", req.body);
  const message = req.body.message || "No message found in body";
  res.status(200).json({
    description: "This route uses the request body.",
    receivedData: req.body,
    responseMessage: `Your message was: "${message}"`,
  });
});

// 2. Route that uses a QUERY parameter
// This route handles GET requests to the '/query' endpoint.
// It looks for data in the URL's query string (the part after '?').
// Example usage in a browser or with curl:
// http://localhost:3000/query?name=Gemini&version=1.0
// curl "http://localhost:3000/query?name=Gemini&version=1.0"
app.get("/query", (req, res) => {
  console.log("Request Query:", req.query);
  const name = req.query.name || "Guest";
  res.status(200).json({
    description: "This route uses URL query parameters.",
    receivedData: req.query,
    responseMessage: `Hello, ${name}!`,
  });
});

// 3. Route that uses a ROUTE parameter
// This route handles GET requests where a value is part of the URL path itself.
// The ':id' part is a placeholder for any value.
// Example usage in a browser or with curl:
// http://localhost:3000/user/12345
// curl http://localhost:3000/user/12345
app.get("/user/:id", (req, res) => {
  console.log("Request Params:", req.params);
  const userId = req.params.id;
  res.status(200).json({
    description: "This route uses a route parameter.",
    receivedData: req.params,
    responseMessage: `You requested data for user ID: ${userId}`,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running and listening on http://localhost:${PORT}`);
  console.log("\n--- How to Test ---");
  console.log(
    'Body Route (POST): curl -X POST http://localhost:3000/body -H "Content-Type: application/json" -d \'{"message": "Hello!"}\''
  );
  console.log(
    'Query Route (GET): curl "http://localhost:3000/query?name=World"'
  );
  console.log("Route Param (GET): curl http://localhost:3000/user/abc");
  console.log("-------------------\n");
});
