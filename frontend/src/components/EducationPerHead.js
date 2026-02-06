import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EducationPerHead = ({ data }) => {
  const avgEducationSpending = (data.reduce((sum, e) => sum + e.educationSpending, 0) / data.length).toFixed(0);

  // Grouper par département et calculer moyenne par personne
  const departments = {};
  data.forEach(e => {
    if (!departments[e.department]) {
      departments[e.department] = { sum: 0, count: 0 };
    }
    departments[e.department].sum += e.educationSpending;
    departments[e.department].count += 1;
  });
  
  const chartData = Object.keys(departments).map(dept => ({
    month: dept,
    amount: Math.round(departments[dept].sum / departments[dept].count)
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Education / Head</h3>
      <p className="chart-value">$ {avgEducationSpending}</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorEducation" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Area type="monotone" dataKey="amount" stroke="#4CAF50" fillOpacity={1} fill="url(#colorEducation)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EducationPerHead;
