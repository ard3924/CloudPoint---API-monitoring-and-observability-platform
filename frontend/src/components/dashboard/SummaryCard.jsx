import Card from "../common/Card";

const SummaryCard = ({
  icon,
  title,
  value,
}) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {value}
          </h2>
        </div>

        {icon}
      </div>
    </Card>
  );
};

export default SummaryCard;