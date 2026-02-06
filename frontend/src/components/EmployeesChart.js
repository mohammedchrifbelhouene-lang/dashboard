import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EmployeesChart = ({ data }) => {
  const totalEmployees = data.length;
  
  const chartData = [
    { month: 'Jan', employees: 8 },
    { month: 'Feb', employees: 9 },
    { month: 'Mar', employees: 9 },
    { month: 'Apr', employees: 10 },
    { month: 'May', employees: 10 },
    { month: 'Jun', employees: 10 },
    { month: 'Jul', employees: 10 }
  ];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Nombre d'Employés</h3>
      <p className="chart-value">{totalEmployees}</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} domain={[0, 50]} />
          <Tooltip />
          <Bar dataKey="employees" fill="#4CAF50" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmployeesChart;
