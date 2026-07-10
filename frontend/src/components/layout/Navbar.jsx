import { Activity } from "lucide-react";

const Navbar = () => {
  return (
    <header className="mb-10 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-blue-600 p-3 text-white">
          <Activity size={24} />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            CloudPoint
          </h1>

          <p className="text-sm text-slate-500">
            API Monitoring Platform
          </p>
        </div>
      </div>

      <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
        Live Monitoring
      </span>
    </header>
  );
};

export default Navbar;