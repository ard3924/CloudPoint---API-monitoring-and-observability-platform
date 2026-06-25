const cron = require("node-cron");
const collectMetrics = require("../services/collectorService");

let isRunning = false;

const startMetricCollector = () => {
  cron.schedule("* * * * *", async () => {
    if (isRunning) {
      console.log("Previous collection still running. Skipping...");
      return;
    }

    isRunning = true;

    console.log("Running scheduled metric collection...");

    try {
      await collectMetrics();
    } catch (error) {
      console.error(error);
    } finally {
      isRunning = false;
    }
  });

  console.log("Metric collector started");
};

module.exports = startMetricCollector;