import {
  CircleCheck,
  CircleX,
  Timer,
} from "lucide-react";

import Badge from "../common/Badge";
import Card from "../common/Card";

import formatRelativeTime from "../../utils/formatRelativeTime";

const ServiceCard = ({ service }) => {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">
          {service.serviceName}
        </h2>

        <Badge
          variant={
            service.isHealthy
              ? "success"
              : "danger"
          }
        >
          {service.isHealthy ? (
            <span className="flex items-center gap-2">
              <CircleCheck size={14} />

              Healthy
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <CircleX size={14} />

              Down
            </span>
          )}
        </Badge>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">
            HTTP Status
          </span>

          <span className="font-semibold">
            {service.statusCode}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-500">
            Response Time
          </span>

          <span className="font-semibold">
            {service.responseTime} ms
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-500">
            Last Checked
          </span>

          <span className="font-semibold">
            {formatRelativeTime(
              service.timestamp
            )}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default ServiceCard;