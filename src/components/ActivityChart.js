import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ActivityChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No activity data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="shortlists" fill="#8884d8" name="Shortlists" />
        <Bar dataKey="bookings" fill="#82ca9d" name="Bookings" />
        <Bar dataKey="interviews" fill="#ffc658" name="Interviews" />
        <Bar dataKey="docs_requested" fill="#ff7300" name="Docs Requested" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ActivityChart;
