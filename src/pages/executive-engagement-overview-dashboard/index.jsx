import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import KPIMetricCard from './components/KPIMetricCard';
import EngagementTrendChart from './components/EngagementTrendChart';
import ConversionFunnelSummary from './components/ConversionFunnelSummary';
import ModuleAdoptionOverview from './components/ModuleAdoptionOverview';

const ExecutiveEngagementOverviewDashboard = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [selectedModule, setSelectedModule] = useState('all');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isExporting, setIsExporting] = useState(false);

  // Mock data for KPI metrics
  const kpiMetrics = [
    {
      id: 'dau-mau',
      title: 'DAU/MAU Ratio',
      value: '42.3%',
      change: '+5.2%',
      trend: 'up',
      sparklineData: [38, 39, 41, 40, 42, 43, 42],
      description: 'Daily to Monthly Active Users'
    },
    {
      id: 'session-duration',
      title: 'Avg Session Duration',
      value: '18.5m',
      change: '+2.1%',
      trend: 'up',
      sparklineData: [16, 17, 18, 17, 18, 19, 18],
      description: 'Average time per session'
    },
    {
      id: 'user-stickiness',
      title: 'User Stickiness',
      value: '68.7%',
      change: '-1.3%',
      trend: 'down',
      sparklineData: [70, 69, 68, 69, 68, 67, 69],
      description: 'Percentage of returning users'
    },
    {
      id: 'conversion-rate',
      title: 'Funnel Completion',
      value: '24.8%',
      change: '+3.7%',
      trend: 'up',
      sparklineData: [22, 23, 24, 23, 25, 26, 25],
      description: 'End-to-end conversion rate'
    }
  ];

  // Mock data for time range options
  const timeRangeOptions = [
    { value: '30d', label: 'Last 30 Days' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  // Mock data for module options
  const moduleOptions = [
    { value: 'all', label: 'All Modules' },
    { value: 'analytics', label: 'Analytics' },
    { value: 'reporting', label: 'Reporting' },
    { value: 'collaboration', label: 'Collaboration' },
    { value: 'automation', label: 'Automation' }
  ];

  // Simulate data refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 15 * 60 * 1000); // 15 minutes

    return () => clearInterval(interval);
  }, []);

  const handleExport = async () => {
    setIsExporting(true);
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsExporting(false);
    
    // Create a mock download
    const element = document.createElement('a');
    element.href = 'data:text/plain;charset=utf-8,Executive Engagement Report - ' + new Date().toLocaleDateString();
    element.download = `executive-engagement-report-${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const formatLastUpdated = (date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header Controls */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
                Executive Engagement Overview
              </h1>
              <p className="text-text-secondary">
                Strategic insights for data-driven decision making
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Time Range Selector */}
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-text-secondary" />
                <select
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                  className="bg-surface border border-border rounded-lg px-3 py-2 text-sm font-medium focus-ring"
                >
                  {timeRangeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Module Filter */}
              <div className="flex items-center space-x-2">
                <Icon name="Filter" size={16} className="text-text-secondary" />
                <select
                  value={selectedModule}
                  onChange={(e) => setSelectedModule(e.target.value)}
                  className="bg-surface border border-border rounded-lg px-3 py-2 text-sm font-medium focus-ring"
                >
                  {moduleOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Export Button */}
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 focus-ring micro-feedback"
              >
                <Icon name={isExporting ? "Loader2" : "Download"} size={16} className={isExporting ? "animate-spin" : ""} />
                <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
              </button>
            </div>
          </div>

          {/* Last Updated Indicator */}
          <div className="flex items-center space-x-2 mt-4 text-xs text-text-secondary">
            <Icon name="Clock" size={12} />
            <span>Last updated: {formatLastUpdated(lastUpdated)}</span>
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* KPI Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {kpiMetrics.map((metric) => (
            <KPIMetricCard key={metric.id} metric={metric} />
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
          {/* Main Visualization - DAU/MAU Trends */}
          <div className="xl:col-span-8">
            <EngagementTrendChart timeRange={selectedTimeRange} />
          </div>

          {/* Conversion Funnel Summary */}
          <div className="xl:col-span-4">
            <ConversionFunnelSummary />
          </div>
        </div>

        {/* Module Adoption Overview */}
        <div className="mb-8">
          <ModuleAdoptionOverview selectedModule={selectedModule} />
        </div>
      </div>
    </div>
  );
};

export default ExecutiveEngagementOverviewDashboard;