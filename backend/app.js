require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const metricRoutes = require("./routes/metricRoutes");
const collectMetrics = require("./services/collectorService");
const startMetricCollector = require("./jobs/metricCollectorJob");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/metrics", metricRoutes);

// Health Check
app.get("/", (req, res) => {
  res.send("CloudPoint API Running");
});

// Manual Metric Collection (for testing)
app.get("/collect", async (req, res) => {
  try {
    await collectMetrics();

    res.status(200).json({
      success: true,
      message: "Metrics collected successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Collection failed",
    });
  }
});

const PORT = process.env.PORT || 5000;

// Server Startup
const startServer = async () => {
  try {
    await connectDB();

    startMetricCollector();

    app.listen(PORT, () => {
      console.log(`CloudPoint running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup Error:", error);
  }
};

startServer();