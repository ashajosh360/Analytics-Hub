import React from 'react';
import Icon from 'components/AppIcon';

const AlertSummary = ({ customers, engagementThreshold }) => {
  const healthyUsers = customers.filter(customer => customer.engagementScore >= 70);
  const mediumRiskUsers = customers.filter(customer => 
    customer.engagementScore >= engagementThreshold && customer.engagementScore < 70
  );
  const highRiskUsers = customers.filter(customer => customer.engagementScore < engagementThreshold);

  const alertCards = [
    {
      title: 'High Risk Users',
      count: highRiskUsers.length,
      percentage: ((highRiskUsers.length / customers.length) * 100).toFixed(1),
      icon: 'AlertTriangle',
      color: 'error',
      bgColor: 'bg-error-50',
      textColor: 'text-error-700',
      iconColor: 'text-error',
      description: 'Require immediate intervention',
      trend: 'up',
      trendValue: '12%'
    },
    {
      title: 'Medium Risk Users',
      count: mediumRiskUsers.length,
      percentage: ((mediumRiskUsers.length / customers.length) * 100).toFixed(1),
      icon: 'AlertCircle',
      color: 'warning',
      bgColor: 'bg-warning-50',
      textColor: 'text-warning-700',
      iconColor: 'text-warning',
      description: 'Need attention and monitoring',
      trend: 'down',
      trendValue: '5%'
    },
    {
      title: 'Healthy Users',
      count: healthyUsers.length,
      percentage: ((healthyUsers.length / customers.length) * 100).toFixed(1),
      icon: 'CheckCircle',
      color: 'success',
      bgColor: 'bg-success-50',
      textColor: 'text-success-700',
      iconColor: 'text-success',
      description: 'Engaged and active users',
      trend: 'up',
      trendValue: '8%'
    },
    {
      title: 'Total Users',
      count: customers.length,
      percentage: '100',
      icon: 'Users',
      color: 'primary',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-700',
      iconColor: 'text-primary',
      description: 'All monitored customers',
      trend: 'up',
      trendValue: '3%'
    }
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-text-primary">
          Engagement Health Summary
        </h2>
        <div className="flex items-center space-x-2 text-text-secondary">
          <Icon name="TrendingUp" size={16} />
          <span className="text-sm">Real-time monitoring active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {alertCards.map((card, index) => (
          <div
            key={index}
            className={`${card.bgColor} border border-border rounded-lg p-6 hover-elevation cursor-pointer transition-all duration-150`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${card.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon name={card.icon} size={24} className={card.iconColor} />
              </div>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={card.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                  size={16} 
                  className={card.trend === 'up' ? 'text-success' : 'text-error'}
                />
                <span className={`text-sm font-medium ${card.trend === 'up' ? 'text-success' : 'text-error'}`}>
                  {card.trendValue}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className={`text-sm font-medium ${card.textColor}`}>
                {card.title}
              </h3>
              <div className="flex items-baseline space-x-2">
                <span className={`text-3xl font-heading font-bold ${card.textColor}`}>
                  {card.count}
                </span>
                <span className={`text-sm font-medium ${card.textColor} opacity-75`}>
                  ({card.percentage}%)
                </span>
              </div>
              <p className="text-xs text-text-secondary">
                {card.description}
              </p>
            </div>

            {/* Progress Bar for Risk Categories */}
            {card.title !== 'Total Users' && (
              <div className="mt-4">
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      card.color === 'error' ? 'bg-error' :
                      card.color === 'warning'? 'bg-warning' : 'bg-success'
                    }`}
                    style={{ width: `${card.percentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="flex items-center space-x-2 px-4 py-2 bg-error-50 text-error-700 border border-error-200 rounded-lg text-sm font-medium hover:bg-error-100 transition-colors duration-150 focus-ring micro-feedback">
          <Icon name="AlertTriangle" size={16} />
          <span>Review High Risk ({highRiskUsers.length})</span>
        </button>
        <button className="flex items-center space-x-2 px-4 py-2 bg-warning-50 text-warning-700 border border-warning-200 rounded-lg text-sm font-medium hover:bg-warning-100 transition-colors duration-150 focus-ring micro-feedback">
          <Icon name="Calendar" size={16} />
          <span>Schedule Check-ins ({mediumRiskUsers.length})</span>
        </button>
        <button className="flex items-center space-x-2 px-4 py-2 bg-success-50 text-success-700 border border-success-200 rounded-lg text-sm font-medium hover:bg-success-100 transition-colors duration-150 focus-ring micro-feedback">
          <Icon name="Star" size={16} />
          <span>Identify Champions ({healthyUsers.length})</span>
        </button>
      </div>
    </div>
  );
};

export default AlertSummary;