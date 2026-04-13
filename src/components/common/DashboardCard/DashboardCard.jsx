import { formatCount, getTrendColor, getTrendIcon } from '../../../utils/dashboardData';
import './DashboardCard.css';
import React from 'react';

const DashboardCard = ({
  title,
  count,
  growth,
  trend,
  icon,
  color = 'primary',
  className = ''
}) => {


  return (
    <div className={`dashboard-card ${className}`}>
      <div className="card h-100 border-0 shadow-sm">
        <div className="card-body">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div className={`icon-wrapper bg-${color} bg-opacity-10`}>
              <i className={`bi bi-${icon} text-${color}`}></i>
            </div>
            <div className={`trend-indicator ${getTrendColor(trend)}`}>
              <span className="trend-arrow">{trend === 'no' ? '' : getTrendIcon(trend)}</span>
              {growth !== 200 && <span className="growth-text ms-1">{growth}% vs previous month</span>}
            </div>
          </div>

          <h3 className="card-title h4  mb-1">{formatCount(count)}</h3>
          <p className="card-text text-muted  mb-0">{title}</p>

        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
