const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

dotenv.config();

const app = express();

// Configure CORS to allow the frontend origin(s)
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((origin) => origin.trim())
  : ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (e.g., Postman, curl) or allowed frontend origins
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} is not allowed by CORS`));
      }
    },
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Ensure MongoDB is connected before handling API requests (helpful for serverless environments)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed. Please check your MONGO_URI in backend/.env.",
    });
  }
});

// Simple health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "Rentify API is running" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

const PORT = process.env.PORT || 5000;

// Start the server directly when run via `node server.js` or `npm run dev`
if (require.main === module) {
  connectDB()
    .catch((err) => {
      console.error(
        "Warning: Could not connect to MongoDB on startup:",
        err.message
      );
      console.error(
        "Check your backend/.env file and make sure MONGO_URI is valid."
      );
    })
    .finally(() => {
      app.listen(PORT, () => {
        console.log(`Rentify backend server running on http://localhost:${PORT}`);
      });
    });
}

module.exports = app;
