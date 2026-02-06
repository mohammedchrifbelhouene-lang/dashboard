import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EducationSpending = ({ data }) => {
  const totalSpending = data.reduce((sum, e) => sum + e.educationSpending, 0);

  // Grouper par département
  const departments = {};
  data.forEach(e => {
    if (!departments[e.department]) {
      departments[e.department] = 0;
    }
    departments[e.department] += e.educationSpending;
  });
  
  const chartData = Object.keys(departments).map(dept => ({
    month: dept,
    spending: departments[dept]
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Dépenses d'Éducation</h3>
      <p className="chart-value">TND {totalSpending.toLocaleString()}</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorSpending" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Area type="monotone" dataKey="spending" stroke="#4CAF50" fillOpacity={1} fill="url(#colorSpending)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EducationSpending;
