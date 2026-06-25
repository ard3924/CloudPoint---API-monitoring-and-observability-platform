import { useEffect, useState } from "react";
import api from "../services/api";

const Dashboard = () => {
  const [services, setServices] = useState([]);

  const fetchServices = async () => {
    try {
      const response = await api.get("/metrics");
      setServices(response.data);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div>
      <h1>CloudPoint Dashboard</h1>

      <pre>{JSON.stringify(services, null, 2)}</pre>
    </div>
  );
};

export default Dashboard;