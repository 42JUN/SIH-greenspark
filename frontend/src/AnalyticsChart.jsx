import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Mock time-series data for power generation over 24 hours
const generateChartData = () => {
  const data = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0') + ':00';
    // Simulate a bell curve for solar power generation
    const peakHour = 13;
    const spread = 4;
    const power = Math.round(750 * Math.exp(-Math.pow(i - peakHour, 2) / (2 * Math.pow(spread, 2))));
    data.push({ time: hour, Power: power });
  }
  return data;
};

const chartData = generateChartData();

const AnalyticsChart = () => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 h-[500px]">
       <h3 className="text-xl font-semibold text-white mb-4">Power Generation (Last 24h)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 40, // Increased bottom margin for labels
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9ca3af" 
            angle={-45} 
            textAnchor="end" 
            height={60}
            interval={2} // Show label every 3 hours
          />
          <YAxis stroke="#9ca3af" label={{ value: 'Power (W)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              borderColor: '#374151',
            }}
            labelStyle={{ color: '#f1f5f9' }}
          />
          <Legend wrapperStyle={{ color: '#f1f5f9' }} />
          <Line type="monotone" dataKey="Power" stroke="#22d3ee" strokeWidth={2} dot={false} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticsChart;