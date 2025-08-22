import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', raised: 1200000, projects: 5 },
  { name: 'Feb', raised: 1900000, projects: 8 },
  { name: 'Mar', raised: 3200000, projects: 12 },
  { name: 'Apr', raised: 2800000, projects: 10 },
  { name: 'May', raised: 4100000, projects: 15 },
  { name: 'Jun', raised: 5300000, projects: 18 },
];

const PerformanceChart: React.FC = () => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Total Funds Raised</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip 
            formatter={(value: number, name: string) => [
              name === 'raised' ? `$${value.toLocaleString()}` : value,
              name === 'raised' ? 'Amount Raised' : 'Projects'
            ]}
          />
          <Line 
            type="monotone" 
            dataKey="raised" 
            stroke="#0ea5e9" 
            strokeWidth={3}
            dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;