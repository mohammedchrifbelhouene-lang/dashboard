import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const EmployeeStructure = ({ data }) => {
  const totalEmployees = data.length;
  const maleCount = data.filter(e => e.gender === 'male').length;
  const femaleCount = data.filter(e => e.gender === 'female').length;
  
  const malePercent = Math.round((maleCount / totalEmployees) * 100);
  const femalePercent = Math.round((femaleCount / totalEmployees) * 100);

  const chartData = [
    { name: 'Male', value: malePercent },
    { name: 'Female', value: femalePercent }
  ];

  const COLORS = ['#4CAF50', '#F44336'];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Structure des Employés</h3>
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
      <div className="structure-info">
        <div className="info-item">
          <span className="male-icon">🧑</span> {malePercent}%
        </div>
        <div className="info-item">
          <span className="female-icon">👩</span> {femalePercent}%
        </div>
      </div>
    </div>
  );
};

export default EmployeeStructure;
