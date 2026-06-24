const cron = require("node-cron");
const collectMetrics = require("../services/collectorService");

const startMetricCollector = () => {
  cron.schedule("*/10 * * * * *", async () => {
    console.log("Running scheduled metric collection...");

    try {
      await collectMetrics();
    } catch (error) {
      console.error("Metric collection failed:", error.message);
    }
  });

  console.log("Metric collector started");
};

module.exports = startMetricCollector;