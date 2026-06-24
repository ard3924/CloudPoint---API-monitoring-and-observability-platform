const axios = require("axios");
const Metric = require("../models/Metric");
const services = require("./monitoredServices");

const collectMetrics = async () => {
  for (const service of services) {
    try {
      console.log(`Checking ${service.name}...`);

      const start = Date.now();

      const response = await axios.get(service.url);

      const responseTime = Date.now() - start;

      await Metric.create({
        serviceName: service.name,
        url: service.url,
        statusCode: response.status,
        responseTime,
        isHealthy: true,
      });

      console.log(
        `${service.name} | ${response.status} | ${responseTime}ms`
      );
    } catch (error) {
      console.log(`${service.name} DOWN`);

      await Metric.create({
        serviceName: service.name,
        url: service.url,
        statusCode: error.response?.status || 0,
        responseTime: 0,
        isHealthy: false,
      });
    }
  }
};

module.exports = collectMetrics;