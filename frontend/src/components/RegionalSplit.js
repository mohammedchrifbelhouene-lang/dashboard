import React from 'react';
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

const RegionalSplit = ({ data }) => {
  const regions = {
    'Nord': data.filter(e => e.region === 'Nord').length,
    'Sud': data.filter(e => e.region === 'Sud').length,
    'Est': data.filter(e => e.region === 'Est').length,
    'Ouest': data.filter(e => e.region === 'Ouest').length
  };

  const chartData = [
    { name: 'Nord', value: regions['Nord'] },
    { name: 'Sud', value: regions['Sud'] },
    { name: 'Est', value: regions['Est'] },
    { name: 'Ouest', value: regions['Ouest'] }
  ];

  const COLORS = ['#4CAF50', '#FF6B6B', '#4CAF50', '#FFC107'];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Répartition Régionale</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius={80}
            label={({ name, value }) => `${name} ${Math.round((value / 10) * 100)}%`}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RegionalSplit;
