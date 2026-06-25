const express = require("express");

const {
  getRecentMetrics,
  getLatestMetrics,
  getServiceMetrics,
} = require("../controllers/metricController");

const router = express.Router();

// Dashboard
router.get("/", getLatestMetrics);

// Recent activity
router.get("/recent", getRecentMetrics);

// Service history
router.get("/history/:serviceName", getServiceMetrics);

module.exports = router;