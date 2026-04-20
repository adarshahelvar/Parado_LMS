import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import compression from "compression";
import "express-async-errors";

import routes from "./routes/index.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

// 🔐 Security Middleware
app.use(helmet());

// ⚡ Performance
app.use(compression());

// 🌐 CORS (adjust origin later for frontend)
app.use(cors());

// 🪵 Logging
app.use(morgan("dev"));

// 📦 Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🏠 Health Check Route
app.get("/", (req, res) => {
res.status(200).json({
success: true,
message: "SAP OTT Backend Running 🚀"
});
});

// 📡 API Routes
app.use("/api", routes);

// ❌ Global Error Handler (must be last)
app.use(errorMiddleware);

export default app;
