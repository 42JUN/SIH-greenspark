import MetricCard from './MetricCard';
import AnalyticsChart from './AnalyticsChart';
import { Zap, Thermometer, Sun, Bolt } from 'lucide-react';

// Mock data for the cards
const metrics = [
  {
    title: 'Current',
    value: '12.5',
    unit: 'A',
    icon: <Bolt className="h-6 w-6 text-cyan-400" />,
  },
  {
    title: 'Voltage',
    value: '48.2',
    unit: 'V',
    icon: <Zap className="h-6 w-6 text-green-400" />,
  },
  {
    title: 'Power',
    value: '602.5',
    unit: 'W',
    icon: <Zap className="h-6 w-6 text-yellow-400" />,
  },
  {
    title: 'Irradiance',
    value: '850',
    unit: 'W/m²',
    icon: <Sun className="h-6 w-6 text-orange-400" />,
  },
  {
    title: 'Panel Temperature',
    value: '45',
    unit: '°C',
    icon: <Thermometer className="h-6 w-6 text-red-400" />,
  },
];

const Generation = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Generation Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>
      <AnalyticsChart />
    </div>
  );
};

export default Generation;