const MetricCard = ({ title, value, unit, icon }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 flex items-center space-x-4">
      <div className="p-3 bg-slate-900 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-white">
          {value} <span className="text-base font-normal text-slate-400">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default MetricCard;