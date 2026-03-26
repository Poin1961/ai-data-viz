import React from 'react';
import './Dashboard.css';

interface DataPoint {
  label: string;
  value: number;
}

interface DashboardProps {
  data: DataPoint[];
  title: string;
}

const Dashboard: React.FC<DashboardProps> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="dashboard-container">
      <h2>{title}</h2>
      <div className="bar-chart">
        {data.map((item, index) => (
          <div className="bar-item" key={index}>
            <div
              className="bar"
              style={{
                height: `${(item.value / maxValue) * 100}%`,
                backgroundColor: `hsl(${index * 60}, 70%, 50%)`,
              }}
            ></div>
            <span className="bar-label">{item.label} ({item.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
