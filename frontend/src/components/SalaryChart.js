import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SalaryChart = ({ data }) => {
  const totalSalary = data.reduce((sum, e) => sum + e.salary, 0);
  
  // Grouper par département et calculer salaire moyen
  const departments = {};
  data.forEach(e => {
    if (!departments[e.department]) {
      departments[e.department] = { sum: 0, count: 0 };
    }
    departments[e.department].sum += e.salary;
    departments[e.department].count += 1;
  });
  
  const chartData = Object.keys(departments).map(dept => ({
    month: dept,
    percentage: Math.round((departments[dept].sum / totalSalary) * 100)
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Salaire</h3>
      <p className="chart-value">TND {totalSalary.toLocaleString()}</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
          <Tooltip formatter={(value) => `${value}%`} />
          <Bar dataKey="percentage" fill="#FF6B6B" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalaryChart;
