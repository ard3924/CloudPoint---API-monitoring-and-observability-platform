const os = require("os");

setInterval(() => {
  const memory = process.memoryUsage();

  console.log("================================");
  console.log("Time:", new Date().toLocaleTimeString());

  console.log("Memory Usage:");
  console.log("RSS:", (memory.rss / 1024 / 1024).toFixed(2), "MB");
  console.log("Heap Used:", (memory.heapUsed / 1024 / 1024).toFixed(2), "MB");
  console.log("Heap Total:", (memory.heapTotal / 1024 / 1024).toFixed(2), "MB");

  console.log("\nCPU Info:");
  console.log("CPU Cores:", os.cpus().length);
  console.log("Load Average:", os.loadavg());

  console.log("================================\n");
}, 5000);