import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const FilterBar = ({ filters, onFilterChange, savedConfigurations, onLoadConfiguration }) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isConfigDropdownOpen, setIsConfigDropdownOpen] = useState(false);

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const userCohortOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'new', label: 'New Users (0-30 days)' },
    { value: 'active', label: 'Active Users' },
    { value: 'power', label: 'Power Users' },
    { value: 'at-risk', label: 'At-Risk Users' }
  ];

  const productModuleOptions = [
    { value: 'dashboard', label: 'Dashboard' },
    { value: 'analytics', label: 'Analytics' },
    { value: 'reports', label: 'Reports' },
    { value: 'automation', label: 'Automation' },
    { value: 'integrations', label: 'Integrations' },
    { value: 'settings', label: 'Settings' }
  ];

  const comparisonModeOptions = [
    { value: 'period-over-period', label: 'Period over Period' },
    { value: 'cohort-to-cohort', label: 'Cohort to Cohort' }
  ];

  const handleModuleToggle = (moduleValue) => {
    const currentModules = filters.productModules;
    const newModules = currentModules.includes(moduleValue)
      ? currentModules.filter(m => m !== moduleValue)
      : [...currentModules, moduleValue];
    
    onFilterChange({ productModules: newModules });
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Date Range Selector */}
        <div className="relative">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Date Range
          </label>
          <div className="relative">
            <button
              onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
              className="flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-secondary-50 transition-colors duration-150 focus-ring micro-feedback min-w-[140px]"
            >
              <Icon name="Calendar" size={16} />
              <span>
                {dateRangeOptions.find(option => option.value === filters.dateRange)?.label}
              </span>
              <Icon name="ChevronDown" size={14} />
            </button>

            {isDatePickerOpen && (
              <div className="absolute top-full mt-2 w-48 bg-surface border border-border rounded-lg shadow-elevation-2 context-menu z-50">
                {dateRangeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onFilterChange({ dateRange: option.value });
                      setIsDatePickerOpen(false);
                    }}
                    className={`
                      w-full text-left px-4 py-2 text-sm hover:bg-secondary-50 transition-colors duration-150
                      ${filters.dateRange === option.value ? 'bg-primary-50 text-primary' : 'text-text-primary'}
                      ${option === dateRangeOptions[0] ? 'rounded-t-lg' : ''}
                      ${option === dateRangeOptions[dateRangeOptions.length - 1] ? 'rounded-b-lg' : ''}
                    `}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* User Cohort Selector */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            User Cohort
          </label>
          <select
            value={filters.userCohort}
            onChange={(e) => onFilterChange({ userCohort: e.target.value })}
            className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium text-text-primary focus-ring min-w-[160px]"
          >
            {userCohortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Product Modules Multi-Select */}
        <div className="flex-1">
          <label className="block text-sm font-medium text-text-primary mb-2">
            Product Modules
          </label>
          <div className="flex flex-wrap gap-2">
            {productModuleOptions.map((module) => (
              <button
                key={module.value}
                onClick={() => handleModuleToggle(module.value)}
                className={`
                  px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150 focus-ring micro-feedback
                  ${filters.productModules.includes(module.value)
                    ? 'bg-primary text-white' :'bg-secondary-100 text-text-secondary hover:bg-secondary-200'
                  }
                `}
              >
                {module.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Mode Toggle */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Comparison Mode
          </label>
          <select
            value={filters.comparisonMode}
            onChange={(e) => onFilterChange({ comparisonMode: e.target.value })}
            className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium text-text-primary focus-ring min-w-[160px]"
          >
            {comparisonModeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Saved Configurations Dropdown */}
        {savedConfigurations.length > 0 && (
          <div className="relative">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Load Config
            </label>
            <button
              onClick={() => setIsConfigDropdownOpen(!isConfigDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 bg-secondary-50 border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-secondary-100 transition-colors duration-150 focus-ring micro-feedback"
            >
              <Icon name="FolderOpen" size={16} />
              <span>Saved</span>
              <Icon name="ChevronDown" size={14} />
            </button>

            {isConfigDropdownOpen && (
              <div className="absolute top-full mt-2 w-64 bg-surface border border-border rounded-lg shadow-elevation-2 context-menu z-50">
                {savedConfigurations.map((config) => (
                  <button
                    key={config.id}
                    onClick={() => {
                      onLoadConfiguration(config);
                      setIsConfigDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-sm hover:bg-secondary-50 transition-colors duration-150 border-b border-border last:border-b-0"
                  >
                    <div className="font-medium text-text-primary">{config.name}</div>
                    <div className="text-xs text-text-secondary mt-1">
                      {config.createdAt.toLocaleDateString()}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Click outside handlers */}
      {isDatePickerOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDatePickerOpen(false)}
        />
      )}
      {isConfigDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsConfigDropdownOpen(false)}
        />
      )}
    </div>
  );
};

export default FilterBar;