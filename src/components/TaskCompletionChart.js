import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const TaskCompletionChart = ({ completed = 0, pending = 0, inProgress = 0 }) => {
  const data = [
    { name: 'Completed', value: completed, color: '#82ca9d' },
    { name: 'In Progress', value: inProgress, color: '#ffc658' },
    { name: 'Pending', value: pending, color: '#ff7300' }
  ];

  const total = completed + pending + inProgress;
  const completionRate = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
        <p className="text-sm text-gray-600">Completion Rate</p>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TaskCompletionChart;
