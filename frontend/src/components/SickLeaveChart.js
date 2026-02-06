import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const SickLeaveChart = ({ data }) => {
  const totalSickDays = data.reduce((sum, e) => sum + e.sickLeaveDays, 0);
  const maxPossibleDays = data.length * 30; // Approximation: 30 jours par mois par personne
  const avgSickDaysPercent = ((totalSickDays / maxPossibleDays) * 100).toFixed(1);
  const healthyPercent = (100 - avgSickDaysPercent).toFixed(1);

  const chartData = [
    { name: 'Sick Leave', value: parseFloat(avgSickDaysPercent) },
    { name: 'Present', value: parseFloat(healthyPercent) }
  ];

  const COLORS = ['#FF6B6B', '#4CAF50'];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Congés Maladie</h3>
      <p className="chart-value">{avgSickDaysPercent}%</p>
      <ResponsiveContainer width="100%" height={150}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SickLeaveChart;
