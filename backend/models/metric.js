const mongoose = require("mongoose");

const metricSchema = new mongoose.Schema({
  serviceName: {
    type: String,
    required: true,
  },

  url: {
    type: String,
    required: true,
  },

  statusCode: {
    type: Number,
    required: true,
  },

  responseTime: {
    type: Number,
    required: true,
  },

  isHealthy: {
    type: Boolean,
    required: true,
  },

  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Metric", metricSchema);