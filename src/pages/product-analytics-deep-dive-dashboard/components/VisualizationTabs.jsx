import React, { useState } from 'react';
import Icon from 'components/AppIcon';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, FunnelChart, Funnel, Cell, BarChart, Bar } from 'recharts';

const VisualizationTabs = ({ activeTab, onTabChange, metricsData, filters, isLoading }) => {
  const [zoomDomain, setZoomDomain] = useState(null);

  const tabs = [
    { id: 'cohorts', label: 'User Cohorts', icon: 'Users' },
    { id: 'funnel', label: 'Conversion Funnel', icon: 'Filter' },
    { id: 'sessions', label: 'Session Distribution', icon: 'BarChart3' }
  ];

  // Mock data for cohort analysis
  const cohortData = [
    { date: '2024-01-01', dashboard: 1200, analytics: 800, reports: 600, automation: 400 },
    { date: '2024-01-02', dashboard: 1250, analytics: 850, reports: 620, automation: 420 },
    { date: '2024-01-03', dashboard: 1180, analytics: 820, reports: 580, automation: 380 },
    { date: '2024-01-04', dashboard: 1320, analytics: 900, reports: 680, automation: 450 },
    { date: '2024-01-05', dashboard: 1280, analytics: 880, reports: 660, automation: 440 },
    { date: '2024-01-06', dashboard: 1350, analytics: 920, reports: 700, automation: 480 },
    { date: '2024-01-07', dashboard: 1400, analytics: 950, reports: 720, automation: 500 }
  ];

  // Mock data for funnel analysis
  const funnelData = [
    { name: 'Signup', value: 1000, fill: 'var(--color-primary)' },
    { name: 'Onboarding Complete', value: 873, fill: 'var(--color-primary-500)' },
    { name: 'First Action', value: 721, fill: 'var(--color-success)' },
    { name: 'Power Feature Used', value: 458, fill: 'var(--color-warning)' },
    { name: 'Retained (30d)', value: 342, fill: 'var(--color-accent)' }
  ];

  // Mock data for session distribution
  const sessionData = [
    { duration: '0-5min', users: 1284, percentage: 32.1 },
    { duration: '5-15min', users: 1136, percentage: 28.4 },
    { duration: '15-30min', users: 908, percentage: 22.7 },
    { duration: '30-60min', users: 492, percentage: 12.3 },
    { duration: '60min+', users: 180, percentage: 4.5 }
  ];

  const handleChartClick = (data) => {
    if (data && data.activeLabel) {
      // Mock filter application based on chart interaction
      console.log('Filtering by:', data.activeLabel);
    }
  };

  const handleZoom = (domain) => {
    setZoomDomain(domain);
  };

  const resetZoom = () => {
    setZoomDomain(null);
  };

  const renderCohortChart = () => (
    <div className="h-96">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-text-primary">
          Active User Cohorts by Module
        </h3>
        <div className="flex items-center space-x-2">
          {zoomDomain && (
            <button
              onClick={resetZoom}
              className="px-3 py-1 bg-secondary-100 text-text-secondary rounded text-sm hover:bg-secondary-200 transition-colors duration-150"
            >
              Reset Zoom
            </button>
          )}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span>Dashboard</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded"></div>
              <span>Analytics</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded"></div>
              <span>Reports</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded"></div>
              <span>Automation</span>
            </div>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={cohortData}
          onClick={handleChartClick}
          onMouseDown={(e) => {
            if (e && e.activeLabel) {
              // Start drag-to-zoom
            }
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis 
            dataKey="date" 
            stroke="var(--color-text-secondary)"
            fontSize={12}
            domain={zoomDomain || ['dataMin', 'dataMax']}
          />
          <YAxis 
            stroke="var(--color-text-secondary)"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Area
            type="monotone"
            dataKey="dashboard"
            stackId="1"
            stroke="var(--color-primary)"
            fill="var(--color-primary)"
            fillOpacity={0.8}
          />
          <Area
            type="monotone"
            dataKey="analytics"
            stackId="1"
            stroke="var(--color-success)"
            fill="var(--color-success)"
            fillOpacity={0.8}
          />
          <Area
            type="monotone"
            dataKey="reports"
            stackId="1"
            stroke="var(--color-warning)"
            fill="var(--color-warning)"
            fillOpacity={0.8}
          />
          <Area
            type="monotone"
            dataKey="automation"
            stackId="1"
            stroke="var(--color-accent)"
            fill="var(--color-accent)"
            fillOpacity={0.8}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );

  const renderFunnelChart = () => (
    <div className="h-96">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-text-primary">
          Conversion Funnel Analysis
        </h3>
        <div className="text-sm text-text-secondary">
          Click on funnel steps for detailed breakdown
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        <div>
          <ResponsiveContainer width="100%" height="100%">
            <FunnelChart>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Funnel
                dataKey="value"
                data={funnelData}
                isAnimationActive={!isLoading}
              >
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-medium text-text-primary">Step-by-Step Analysis</h4>
          {funnelData.map((step, index) => {
            const previousValue = index > 0 ? funnelData[index - 1].value : step.value;
            const dropOffRate = index > 0 ? ((previousValue - step.value) / previousValue * 100).toFixed(1) : 0;
            const conversionRate = (step.value / funnelData[0].value * 100).toFixed(1);
            
            return (
              <div key={step.name} className="bg-secondary-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-text-primary">{step.name}</span>
                  <span className="text-lg font-bold text-text-primary">{step.value}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>Conversion Rate: {conversionRate}%</span>
                  {index > 0 && <span>Drop-off: {dropOffRate}%</span>}
                </div>
                <div className="mt-2 bg-border rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${conversionRate}%`,
                      backgroundColor: step.fill
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderSessionChart = () => (
    <div className="h-96">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-text-primary">
          Session Duration Distribution
        </h3>
        <div className="text-sm text-text-secondary">
          Average: {metricsData.sessionDuration.average}m | Median: {metricsData.sessionDuration.median}m
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sessionData} onClick={handleChartClick}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis 
            dataKey="duration" 
            stroke="var(--color-text-secondary)"
            fontSize={12}
          />
          <YAxis 
            stroke="var(--color-text-secondary)"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value, name) => [
              name === 'users' ? `${value} users` : `${value}%`,
              name === 'users' ? 'Users' : 'Percentage'
            ]}
          />
          <Bar 
            dataKey="users" 
            fill="var(--color-primary)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      {/* Tab Navigation */}
      <div className="flex items-center space-x-1 mb-6 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-all duration-150 focus-ring micro-feedback
              ${activeTab === tab.id
                ? 'text-primary border-b-2 border-primary' :'text-text-secondary hover:text-text-primary'
              }
            `}
          >
            <Icon name={tab.icon} size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Chart Content */}
      <div className={`transition-opacity duration-150 ${isLoading ? 'opacity-50' : ''}`}>
        {activeTab === 'cohorts' && renderCohortChart()}
        {activeTab === 'funnel' && renderFunnelChart()}
        {activeTab === 'sessions' && renderSessionChart()}
      </div>

      {/* Chart Controls */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <div className="flex items-center space-x-2">
            <Icon name="MousePointer" size={14} />
            <span>Click to filter</span>
          </div>
          {activeTab === 'cohorts' && (
            <div className="flex items-center space-x-2">
              <Icon name="Move" size={14} />
              <span>Drag to zoom</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 px-3 py-1 bg-secondary-100 text-text-secondary rounded text-sm hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback">
            <Icon name="Download" size={14} />
            <span>Export Chart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VisualizationTabs;