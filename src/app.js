import express from "express";
import cors from "cors";
import routes from "./routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import { apiLimiter } from "./middlewares/rateLimit.middleware.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.send(" Backend is running successfully!");
});

app.use("/api/v1", routes);
app.use(errorHandler);

export default app;
