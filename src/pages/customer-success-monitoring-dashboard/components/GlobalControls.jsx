import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const GlobalControls = ({
  selectedSegment,
  setSelectedSegment,
  engagementThreshold,
  setEngagementThreshold,
  timeRange,
  setTimeRange,
  connectionStatus,
  lastUpdated
}) => {
  const [isSegmentOpen, setIsSegmentOpen] = useState(false);
  const [isTimeRangeOpen, setIsTimeRangeOpen] = useState(false);

  const segmentOptions = [
    { value: 'all', label: 'All Customers', icon: 'Users' },
    { value: 'enterprise', label: 'Enterprise', icon: 'Building2' },
    { value: 'professional', label: 'Professional', icon: 'Briefcase' },
    { value: 'starter', label: 'Starter', icon: 'Zap' },
    { value: 'at-risk', label: 'At-Risk Only', icon: 'AlertTriangle' }
  ];

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '6m', label: 'Last 6 Months' },
    { value: '1y', label: 'Last Year' }
  ];

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'text-success';
      case 'connecting':
        return 'text-warning';
      case 'disconnected':
        return 'text-error';
      default:
        return 'text-secondary';
    }
  };

  const getConnectionStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'Wifi';
      case 'connecting':
        return 'WifiOff';
      case 'disconnected':
        return 'WifiOff';
      default:
        return 'Wifi';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Side Controls */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Customer Segment Filter */}
          <div className="relative">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Customer Segment
            </label>
            <button
              onClick={() => setIsSegmentOpen(!isSegmentOpen)}
              className="flex items-center justify-between w-full sm:w-48 px-4 py-2 bg-secondary-50 border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-secondary-100 transition-colors duration-150 focus-ring"
            >
              <div className="flex items-center space-x-2">
                <Icon 
                  name={segmentOptions.find(opt => opt.value === selectedSegment)?.icon || 'Users'} 
                  size={16} 
                />
                <span>{segmentOptions.find(opt => opt.value === selectedSegment)?.label}</span>
              </div>
              <Icon name="ChevronDown" size={16} />
            </button>

            {isSegmentOpen && (
              <div className="absolute top-full mt-2 w-full sm:w-48 bg-surface border border-border rounded-lg shadow-elevation-2 context-menu z-50">
                {segmentOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSelectedSegment(option.value);
                      setIsSegmentOpen(false);
                    }}
                    className={`
                      w-full text-left px-4 py-3 text-sm hover:bg-secondary-50 transition-colors duration-150 flex items-center space-x-2
                      ${selectedSegment === option.value ? 'bg-primary-50 text-primary' : 'text-text-primary'}
                      ${option === segmentOptions[0] ? 'rounded-t-lg' : ''}
                      ${option === segmentOptions[segmentOptions.length - 1] ? 'rounded-b-lg' : ''}
                    `}
                  >
                    <Icon name={option.icon} size={16} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Engagement Threshold */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Engagement Threshold
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min="0"
                max="100"
                value={engagementThreshold}
                onChange={(e) => setEngagementThreshold(Number(e.target.value))}
                className="flex-1 h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${engagementThreshold}%, var(--color-secondary-200) ${engagementThreshold}%, var(--color-secondary-200) 100%)`
                }}
              />
              <span className="text-sm font-medium text-text-primary w-12 text-center">
                {engagementThreshold}%
              </span>
            </div>
          </div>

          {/* Time Range Picker */}
          <div className="relative">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Time Range
            </label>
            <button
              onClick={() => setIsTimeRangeOpen(!isTimeRangeOpen)}
              className="flex items-center justify-between w-full sm:w-40 px-4 py-2 bg-secondary-50 border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-secondary-100 transition-colors duration-150 focus-ring"
            >
              <span>{timeRangeOptions.find(opt => opt.value === timeRange)?.label}</span>
              <Icon name="ChevronDown" size={16} />
            </button>

            {isTimeRangeOpen && (
              <div className="absolute top-full mt-2 w-full sm:w-40 bg-surface border border-border rounded-lg shadow-elevation-2 context-menu z-50">
                {timeRangeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setTimeRange(option.value);
                      setIsTimeRangeOpen(false);
                    }}
                    className={`
                      w-full text-left px-4 py-2 text-sm hover:bg-secondary-50 transition-colors duration-150
                      ${timeRange === option.value ? 'bg-primary-50 text-primary' : 'text-text-primary'}
                      ${option === timeRangeOptions[0] ? 'rounded-t-lg' : ''}
                      ${option === timeRangeOptions[timeRangeOptions.length - 1] ? 'rounded-b-lg' : ''}
                    `}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side Status */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Connection Status */}
          <div className="flex items-center space-x-2">
            <div className={`flex items-center space-x-1 ${getConnectionStatusColor()}`}>
              <Icon name={getConnectionStatusIcon()} size={16} />
              <span className="text-sm font-medium capitalize">
                {connectionStatus}
              </span>
            </div>
          </div>

          {/* Last Updated */}
          <div className="flex items-center space-x-2 text-text-secondary">
            <Icon name="Clock" size={16} />
            <span className="text-sm">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          </div>

          {/* Export Button */}
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback">
            <Icon name="Download" size={16} />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* Click outside handlers */}
      {isSegmentOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsSegmentOpen(false)}
        />
      )}
      {isTimeRangeOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsTimeRangeOpen(false)}
        />
      )}
    </div>
  );
};

export default GlobalControls;