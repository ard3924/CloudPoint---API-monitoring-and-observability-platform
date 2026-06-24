const express = require("express");
const router = express.Router();

const {
  getMetrics,
  getServices,
  getServiceMetrics,
} = require("../controllers/metricController");

router.get("/", getMetrics);

router.get("/services", getServices);

router.get("/service/:serviceName", getServiceMetrics);

module.exports = router;