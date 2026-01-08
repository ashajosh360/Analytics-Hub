import React from 'react';
import Icon from 'components/AppIcon';

const ConversionFunnelSummary = () => {
  // Mock conversion funnel data
  const funnelStages = [
    {
      id: 'signup',
      name: 'Signup',
      users: 10000,
      percentage: 100,
      dropOff: 0,
      color: 'bg-primary'
    },
    {
      id: 'onboarding',
      name: 'Onboarding Complete',
      users: 7200,
      percentage: 72,
      dropOff: 28,
      color: 'bg-primary-500'
    },
    {
      id: 'first-action',
      name: 'First Key Action',
      users: 5400,
      percentage: 54,
      dropOff: 18,
      color: 'bg-primary-400'
    },
    {
      id: 'power-feature',
      name: 'Power Feature Usage',
      users: 2480,
      percentage: 24.8,
      dropOff: 29.2,
      color: 'bg-primary-300'
    }
  ];

  const getDropOffColor = (dropOff) => {
    if (dropOff > 25) return 'text-error';
    if (dropOff > 15) return 'text-warning';
    return 'text-success';
  };

  const getDropOffIcon = (dropOff) => {
    if (dropOff > 25) return 'AlertTriangle';
    if (dropOff > 15) return 'AlertCircle';
    return 'CheckCircle';
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-1">
            Conversion Funnel Summary
          </h3>
          <p className="text-sm text-text-secondary">
            Stage completion and drop-off analysis
          </p>
        </div>
        <Icon name="TrendingDown" size={16} className="text-text-secondary" />
      </div>

      <div className="space-y-4">
        {funnelStages.map((stage, index) => (
          <div key={stage.id} className="relative">
            {/* Stage Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${stage.color}`}></div>
                <span className="text-sm font-medium text-text-primary">
                  {stage.name}
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-text-primary">
                  {stage.users.toLocaleString()}
                </div>
                <div className="text-xs text-text-secondary">
                  {stage.percentage}%
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative">
              <div className="w-full bg-secondary-100 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${stage.color}`}
                  style={{ width: `${stage.percentage}%` }}
                ></div>
              </div>
            </div>

            {/* Drop-off Indicator */}
            {index < funnelStages.length - 1 && stage.dropOff > 0 && (
              <div className="flex items-center justify-between mt-2 px-2">
                <div className={`flex items-center space-x-1 text-xs ${getDropOffColor(stage.dropOff)}`}>
                  <Icon name={getDropOffIcon(stage.dropOff)} size={12} />
                  <span>{stage.dropOff}% drop-off</span>
                </div>
                <Icon name="ArrowDown" size={12} className="text-text-secondary" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-lg font-heading font-bold text-text-primary">
              24.8%
            </div>
            <div className="text-xs text-text-secondary">
              Overall Conversion
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg font-heading font-bold text-error">
              75.2%
            </div>
            <div className="text-xs text-text-secondary">
              Total Drop-off
            </div>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="mt-4 p-3 bg-warning-50 border border-warning-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Lightbulb" size={14} className="text-warning-600 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-warning-800">
              Optimization Opportunity
            </p>
            <p className="text-xs text-warning-700 mt-1">
              High drop-off at Power Feature stage suggests need for better feature discovery
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionFunnelSummary;