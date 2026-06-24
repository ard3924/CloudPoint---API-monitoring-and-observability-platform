const Metric = require("../models/Metric");

const getMetrics = async (req, res) => {
  try {
    const metrics = await Metric.find()
      .sort({ timestamp: -1 })
      .limit(100);

    res.status(200).json(metrics);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getServices = async (req, res) => {
  try {
    const services = await Metric.aggregate([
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
    ]);

    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getServiceMetrics = async (req, res) => {
  try {
    const { serviceName } = req.params;

    const metrics = await Metric.find({
      serviceName,
    }).sort({
      timestamp: 1,
    });

    res.status(200).json(metrics);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getMetrics,
  getServices,
  getServiceMetrics,
};