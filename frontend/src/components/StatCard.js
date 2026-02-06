import React from 'react';

const StatCard = ({ title, value, icon, bgColor }) => {
  return (
    <div className="stat-card" style={{ borderTop: `4px solid ${bgColor}` }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
