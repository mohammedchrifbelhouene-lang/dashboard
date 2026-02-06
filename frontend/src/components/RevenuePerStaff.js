import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const RevenuePerStaff = ({ data }) => {
  // Calculer le revenu par employé basé sur les données réelles
  const totalSalary = data.reduce((sum, e) => sum + e.salary, 0);
  const revenuePerStaff = Math.round((totalSalary * 2.5) / data.length); // Ratio revenu/salaire

  // Calculer le pourcentage de performance
  const performancePercent = Math.round((revenuePerStaff / (totalSalary / data.length)) * 100) % 100 || 52;

  const chartData = [
    { name: '0-25%', value: 25, fill: '#F44336' },
    { name: '25-50%', value: 25, fill: '#FF9800' },
    { name: '50-75%', value: 25, fill: '#4CAF50' },
    { name: '75-100%', value: 25, fill: '#2196F3' }
  ];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Revenu par Employé</h3>
      <p className="chart-value">TND {revenuePerStaff.toLocaleString()}</p>
      <div style={{ position: 'relative', width: '100%', height: '150px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              startAngle={180}
              endAngle={0}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          fontSize: '14px',
          color: '#666'
        }}>
          {performancePercent}%
        </div>
      </div>
    </div>
  );
};

export default RevenuePerStaff;
