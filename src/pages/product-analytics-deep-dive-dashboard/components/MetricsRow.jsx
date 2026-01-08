import React from 'react';
import Icon from 'components/AppIcon';

const MetricsRow = ({ metricsData, isLoading }) => {
  const metrics = [
    {
      title: 'Module Adoption Rate',
      value: `${metricsData.moduleAdoption.value}%`,
      change: metricsData.moduleAdoption.change,
      trend: metricsData.moduleAdoption.trend,
      icon: 'TrendingUp',
      color: 'primary',
      breakdown: metricsData.moduleAdoption.breakdown
    },
    {
      title: 'Avg Session Duration',
      value: `${metricsData.sessionDuration.average}m`,
      subtitle: `Median: ${metricsData.sessionDuration.median}m`,
      icon: 'Clock',
      color: 'success',
      distribution: metricsData.sessionDuration.distribution
    },
    {
      title: 'Engagement Score',
      value: metricsData.engagementScore.average.toFixed(1),
      subtitle: 'Out of 10',
      icon: 'Star',
      color: 'warning',
      segments: metricsData.engagementScore.segments
    },
    {
      title: 'Conversion Funnel',
      value: `${metricsData.conversionFunnel.retention}%`,
      subtitle: 'End-to-end conversion',
      icon: 'Filter',
      color: 'secondary',
      funnel: metricsData.conversionFunnel
    },
    {
      title: 'Power Feature Adoption',
      value: `${metricsData.conversionFunnel.powerFeature}%`,
      change: 3.2,
      trend: 'up',
      icon: 'Zap',
      color: 'accent'
    },
    {
      title: 'User Retention',
      value: `${metricsData.conversionFunnel.retention}%`,
      change: -1.8,
      trend: 'down',
      icon: 'Users',
      color: 'error'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: 'bg-primary-50 text-primary border-primary-200',
      success: 'bg-success-50 text-success border-success-200',
      warning: 'bg-warning-50 text-warning border-warning-200',
      error: 'bg-error-50 text-error border-error-200',
      secondary: 'bg-secondary-50 text-secondary border-secondary-200',
      accent: 'bg-accent-50 text-accent border-accent-200'
    };
    return colorMap[color] || colorMap.primary;
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 'TrendingUp' : 'TrendingDown';
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success' : 'text-error';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4 mb-6">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className={`
            bg-surface border rounded-lg p-6 hover-elevation transition-all duration-150
            ${isLoading ? 'opacity-50' : ''}
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${getColorClasses(metric.color)}`}>
              <Icon name={metric.icon} size={20} />
            </div>
            {metric.change && (
              <div className={`flex items-center space-x-1 ${getTrendColor(metric.trend)}`}>
                <Icon name={getTrendIcon(metric.trend)} size={14} />
                <span className="text-xs font-medium">
                  {Math.abs(metric.change)}%
                </span>
              </div>
            )}
          </div>

          {/* Value */}
          <div className="mb-2">
            <div className="text-2xl font-heading font-bold text-text-primary">
              {isLoading ? (
                <div className="skeleton-pulse h-8 w-16 rounded"></div>
              ) : (
                metric.value
              )}
            </div>
            {metric.subtitle && (
              <div className="text-sm text-text-secondary mt-1">
                {metric.subtitle}
              </div>
            )}
          </div>

          {/* Title */}
          <div className="text-sm font-medium text-text-primary mb-3">
            {metric.title}
          </div>

          {/* Breakdown/Distribution */}
          {metric.breakdown && (
            <div className="space-y-1">
              {Object.entries(metric.breakdown).slice(0, 3).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between text-xs">
                  <span className="text-text-secondary capitalize">{key}</span>
                  <span className="font-medium text-text-primary">{value}%</span>
                </div>
              ))}
            </div>
          )}

          {metric.distribution && (
            <div className="space-y-1">
              {Object.entries(metric.distribution).slice(0, 3).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between text-xs">
                  <span className="text-text-secondary">{key}</span>
                  <span className="font-medium text-text-primary">{value}%</span>
                </div>
              ))}
            </div>
          )}

          {metric.segments && (
            <div className="space-y-1">
              {Object.entries(metric.segments).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between text-xs">
                  <span className="text-text-secondary capitalize">{key}</span>
                  <span className="font-medium text-text-primary">{value}%</span>
                </div>
              ))}
            </div>
          )}

          {metric.funnel && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">Signup</span>
                <span className="font-medium text-text-primary">{metric.funnel.signup}%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">Onboarding</span>
                <span className="font-medium text-text-primary">{metric.funnel.onboarding}%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">Power Feature</span>
                <span className="font-medium text-text-primary">{metric.funnel.powerFeature}%</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MetricsRow;