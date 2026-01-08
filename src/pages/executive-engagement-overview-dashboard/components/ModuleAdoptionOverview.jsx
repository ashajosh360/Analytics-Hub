import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from 'components/AppIcon';

const ModuleAdoptionOverview = ({ selectedModule }) => {
  const [viewMode, setViewMode] = useState('percentage');

  // Mock module adoption data
  const moduleData = [
    {
      module: 'Analytics',
      high: 45,
      medium: 35,
      low: 20,
      totalUsers: 8500,
      avgEngagement: 78
    },
    {
      module: 'Reporting',
      high: 38,
      medium: 42,
      low: 20,
      totalUsers: 7200,
      avgEngagement: 72
    },
    {
      module: 'Collaboration',
      high: 52,
      medium: 28,
      low: 20,
      totalUsers: 9100,
      avgEngagement: 82
    },
    {
      module: 'Automation',
      high: 28,
      medium: 45,
      low: 27,
      totalUsers: 5800,
      avgEngagement: 65
    },
    {
      module: 'Integration',
      high: 35,
      medium: 40,
      low: 25,
      totalUsers: 6400,
      avgEngagement: 69
    }
  ];

  const filteredData = selectedModule === 'all' 
    ? moduleData 
    : moduleData.filter(item => item.module.toLowerCase() === selectedModule);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-4 shadow-elevation context-menu">
          <p className="text-sm font-medium text-text-primary mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-xs text-text-secondary">High Engagement:</span>
              </div>
              <span className="text-sm font-medium text-text-primary">{data.high}%</span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span className="text-xs text-text-secondary">Medium Engagement:</span>
              </div>
              <span className="text-sm font-medium text-text-primary">{data.medium}%</span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-error rounded-full"></div>
                <span className="text-xs text-text-secondary">Low Engagement:</span>
              </div>
              <span className="text-sm font-medium text-text-primary">{data.low}%</span>
            </div>
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs text-text-secondary">Total Users:</span>
                <span className="text-sm font-medium text-text-primary">
                  {data.totalUsers.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs text-text-secondary">Avg Engagement:</span>
                <span className="text-sm font-medium text-primary">{data.avgEngagement}%</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-4">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-1">
            Module Adoption Overview
          </h3>
          <p className="text-sm text-text-secondary">
            Engagement levels across product features
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-secondary">View:</span>
            <select
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value)}
              className="bg-surface border border-border rounded px-2 py-1 text-xs focus-ring"
            >
              <option value="percentage">Percentage</option>
              <option value="absolute">Absolute Numbers</option>
            </select>
          </div>
          
          {/* Legend */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success rounded-sm"></div>
              <span className="text-xs text-text-secondary">High</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-warning rounded-sm"></div>
              <span className="text-xs text-text-secondary">Medium</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-error rounded-sm"></div>
              <span className="text-xs text-text-secondary">Low</span>
            </div>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="module" 
              stroke="var(--color-text-secondary)"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="var(--color-text-secondary)"
              fontSize={12}
              tickLine={false}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="high" stackId="a" fill="var(--color-success)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="medium" stackId="a" fill="var(--color-warning)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="low" stackId="a" fill="var(--color-error)" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Statistics */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-4 bg-success-50 border border-success-200 rounded-lg">
          <div className="text-lg font-heading font-bold text-success-700">
            {Math.round(filteredData.reduce((acc, item) => acc + item.high, 0) / filteredData.length)}%
          </div>
          <div className="text-xs text-success-600">Avg High Engagement</div>
        </div>
        
        <div className="text-center p-4 bg-warning-50 border border-warning-200 rounded-lg">
          <div className="text-lg font-heading font-bold text-warning-700">
            {Math.round(filteredData.reduce((acc, item) => acc + item.medium, 0) / filteredData.length)}%
          </div>
          <div className="text-xs text-warning-600">Avg Medium Engagement</div>
        </div>
        
        <div className="text-center p-4 bg-error-50 border border-error-200 rounded-lg">
          <div className="text-lg font-heading font-bold text-error-700">
            {Math.round(filteredData.reduce((acc, item) => acc + item.low, 0) / filteredData.length)}%
          </div>
          <div className="text-xs text-error-600">Avg Low Engagement</div>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-4 p-4 bg-primary-50 border border-primary-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="TrendingUp" size={16} className="text-primary-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-primary-800 mb-1">Key Insights</p>
            <p className="text-xs text-primary-700">
              Collaboration module shows highest engagement (82% avg), while Automation needs attention (65% avg). 
              Focus on improving feature discovery and user onboarding for underperforming modules.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleAdoptionOverview;