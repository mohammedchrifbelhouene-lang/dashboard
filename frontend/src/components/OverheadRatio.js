import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const OverheadRatio = ({ data }) => {
  // Departments de support (overhead)
  const overheadDepts = ['Direction', 'Administration', 'Ressources Humaines'];
  const overheadCount = data.filter(e => overheadDepts.includes(e.department)).length;
  const overheadPercent = ((overheadCount / data.length) * 100).toFixed(1);
  const operationalPercent = (100 - overheadPercent).toFixed(1);

  const chartData = [
    { name: 'Overhead', value: parseFloat(overheadPercent) },
    { name: 'Operational', value: parseFloat(operationalPercent) }
  ];

  const COLORS = ['#F44336', '#4CAF50'];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Ratio Frais Généraux</h3>
      <p className="chart-value">{overheadPercent}%</p>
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

export default OverheadRatio;
