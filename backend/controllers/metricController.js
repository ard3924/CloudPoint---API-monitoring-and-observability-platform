const Metric = require("../models/Metric");

/**
 * Get recent metrics
 * Returns the latest 100 metric records across all services
 */
const getRecentMetrics = async (req, res) => {
  try {
    const metrics = await Metric.find()
      .sort({ timestamp: -1 })
      .limit(100);

    res.status(200).json(metrics);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch recent metrics.",
    });
  }
};

/**
 * Get latest metric for each service
 * Used for the dashboard cards
 */
const getLatestMetrics = async (req, res) => {
  try {
    const metrics = await Metric.aggregate([
      {
        $sort: {
          timestamp: -1,
        },
      },
      {
        $group: {
          _id: "$serviceName",
          latestMetric: {
            $first: "$$ROOT",
          },
        },
      },
      {
        $replaceRoot: {
          newRoot: "$latestMetric",
        },
      },
      {
        $sort: {
          serviceName: 1,
        },
      },
    ]);

    res.status(200).json(metrics);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch latest metrics.",
    });
  }
};

/**
 * Get historical metrics for a specific service
 * Used for charts and analytics
 */
const getServiceMetrics = async (req, res) => {
  try {
    const { serviceName } = req.params;

    const metrics = await Metric.find({
      serviceName,
    })
      .sort({
        timestamp: -1,
      })
      .limit(100);

    res.status(200).json(metrics);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch service metrics.",
    });
  }
};

module.exports = {
  getRecentMetrics,
  getLatestMetrics,
  getServiceMetrics,
};