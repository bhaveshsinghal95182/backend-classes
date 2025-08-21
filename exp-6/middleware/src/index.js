import express from "express";
import addRoute from "./router/addRoute.js";
import { requestLogger, responseLogger } from "./middleware/logger.js";
import { auth } from "./middleware/auth.js";
import { errorHandler } from "./middleware/error.js";

const app = express();
const PORT = 3000;

app.use(requestLogger);
app.use(responseLogger);
app.use(auth);
app.use(errorHandler);

app.use(express.json());
app.use("/api", addRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
