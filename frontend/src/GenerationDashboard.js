 import React from 'react';

const GenerationDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Generation Dashboard</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Placeholder for a chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Energy Production Over Time</h2>
          <div className="h-80 bg-gray-200 rounded-md flex items-center justify-center">
            <p className="text-gray-500">[Chart will be rendered here]</p>
          </div>
        </div>
        {/* Placeholder for stats */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Key Metrics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
              <span className="font-medium text-green-800">Current Output</span>
              <span className="font-bold text-2xl text-green-900">12.5 kW</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
              <span className="font-medium text-blue-800">Today's Total</span>
              <span className="font-bold text-2xl text-blue-900">89 kWh</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationDashboard;
