import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const OvertimeRatio = ({ data }) => {
  const totalOvertimeHours = data.reduce((sum, e) => sum + e.overtimeHours, 0);

  return (
    <div className="chart-card">
      <h3 className="chart-title">Ratio Heures Supplémentaires</h3>
      <p className="chart-value">{(totalOvertimeHours / 10).toFixed(1)}</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={[{ category: 'Hours', overtime: totalOvertimeHours / 10, regular: 50 - (totalOvertimeHours / 20) }]}
          layout="vertical"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 50]} />
          <YAxis dataKey="category" type="category" tick={{ fontSize: 12 }} width={60} />
          <Tooltip />
          <Bar dataKey="overtime" stackId="a" fill="#FF6B6B" />
          <Bar dataKey="regular" stackId="a" fill="#4CAF50" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OvertimeRatio;
