import React from 'react';
import Icon from 'components/AppIcon';

const KPIMetricCard = ({ metric }) => {
  const { title, value, change, trend, sparklineData, description } = metric;

  const getTrendColor = () => {
    return trend === 'up' ? 'text-success' : 'text-error';
  };

  const getTrendIcon = () => {
    return trend === 'up' ? 'TrendingUp' : 'TrendingDown';
  };

  // Simple sparkline using CSS
  const renderSparkline = () => {
    const max = Math.max(...sparklineData);
    const min = Math.min(...sparklineData);
    const range = max - min;

    return (
      <div className="flex items-end space-x-1 h-8">
        {sparklineData.map((value, index) => {
          const height = range > 0 ? ((value - min) / range) * 100 : 50;
          return (
            <div
              key={index}
              className={`w-1 bg-primary-300 rounded-sm transition-all duration-300 ${
                trend === 'up' ? 'hover:bg-success' : 'hover:bg-error'
              }`}
              style={{ height: `${Math.max(height, 10)}%` }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 hover-elevation">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-text-secondary mb-1">{title}</h3>
          <p className="text-xs text-text-secondary opacity-75">{description}</p>
        </div>
        <div className="w-16 ml-4">
          {renderSparkline()}
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-heading font-bold text-text-primary mb-1">
            {value}
          </div>
          <div className={`flex items-center space-x-1 text-sm font-medium ${getTrendColor()}`}>
            <Icon name={getTrendIcon()} size={14} />
            <span>{change}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPIMetricCard;