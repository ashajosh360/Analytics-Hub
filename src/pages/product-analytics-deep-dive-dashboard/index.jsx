import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import FilterBar from './components/FilterBar';
import MetricsRow from './components/MetricsRow';
import VisualizationTabs from './components/VisualizationTabs';
import UserJourneyPanel from './components/UserJourneyPanel';
import BookmarkModal from './components/BookmarkModal';

const ProductAnalyticsDeepDiveDashboard = () => {
  const [filters, setFilters] = useState({
    dateRange: '30d',
    userCohort: 'all',
    productModules: ['dashboard', 'analytics', 'reports'],
    comparisonMode: 'period-over-period'
  });
  const [activeTab, setActiveTab] = useState('cohorts');
  const [isBookmarkModalOpen, setIsBookmarkModalOpen] = useState(false);
  const [savedConfigurations, setSavedConfigurations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for metrics
  const metricsData = {
    moduleAdoption: {
      value: 78.5,
      change: 5.2,
      trend: 'up',
      breakdown: {
        dashboard: 92.3,
        analytics: 67.8,
        reports: 45.2,
        automation: 34.1
      }
    },
    sessionDuration: {
      average: 24.7,
      median: 18.3,
      distribution: {
        '0-5min': 32.1,
        '5-15min': 28.4,
        '15-30min': 22.7,
        '30-60min': 12.3,
        '60min+': 4.5
      }
    },
    engagementScore: {
      average: 7.2,
      segments: {
        high: 23.4,
        medium: 51.2,
        low: 25.4
      }
    },
    conversionFunnel: {
      signup: 100,
      onboarding: 87.3,
      firstAction: 72.1,
      powerFeature: 45.8,
      retention: 34.2
    }
  };

  // Simulate data refresh
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 900000); // 15 minutes

    return () => clearInterval(interval);
  }, []);

  const handleFilterChange = (newFilters) => {
    setIsLoading(true);
    setFilters(prev => ({ ...prev, ...newFilters }));
    
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  const handleSaveConfiguration = (name) => {
    const config = {
      id: Date.now(),
      name,
      filters,
      activeTab,
      createdAt: new Date()
    };
    setSavedConfigurations(prev => [...prev, config]);
    setIsBookmarkModalOpen(false);
  };

  const handleLoadConfiguration = (config) => {
    setFilters(config.filters);
    setActiveTab(config.activeTab);
  };

  const handleExportData = () => {
    // Mock export functionality
    const exportData = {
      filters,
      metrics: metricsData,
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `product-analytics-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-full px-4 py-6">
        {/* Header Section */}
        <div className="mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
                Product Analytics Deep Dive
              </h1>
              <p className="text-text-secondary">
                Comprehensive user behavior analysis and feature adoption research
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Clock" size={16} />
                <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
              </div>
              
              <button
                onClick={() => setIsBookmarkModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-secondary-50 border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-secondary-100 transition-colors duration-150 focus-ring micro-feedback"
              >
                <Icon name="Bookmark" size={16} />
                <span className="hidden sm:inline">Save Config</span>
              </button>
              
              <button
                onClick={handleExportData}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback"
              >
                <Icon name="Download" size={16} />
                <span className="hidden sm:inline">Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar 
          filters={filters}
          onFilterChange={handleFilterChange}
          savedConfigurations={savedConfigurations}
          onLoadConfiguration={handleLoadConfiguration}
        />

        {/* Loading Indicator */}
        {isLoading && (
          <div className="mb-6">
            <div className="bg-warning-50 border border-warning-200 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="animate-spin">
                  <Icon name="Loader2" size={20} color="var(--color-warning)" />
                </div>
                <span className="text-warning-700 font-medium">Processing complex query...</span>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Row */}
        <MetricsRow metricsData={metricsData} isLoading={isLoading} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-24 gap-6 mb-6">
          {/* Visualization Area */}
          <div className="xl:col-span-16">
            <VisualizationTabs 
              activeTab={activeTab}
              onTabChange={setActiveTab}
              metricsData={metricsData}
              filters={filters}
              isLoading={isLoading}
            />
          </div>

          {/* User Journey Panel */}
          <div className="xl:col-span-8">
            <UserJourneyPanel 
              filters={filters}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Saved Configurations */}
        {savedConfigurations.length > 0 && (
          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              Saved Analysis Configurations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedConfigurations.map((config) => (
                <div
                  key={config.id}
                  className="bg-secondary-50 border border-border rounded-lg p-4 hover-elevation cursor-pointer"
                  onClick={() => handleLoadConfiguration(config)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-text-primary">{config.name}</h4>
                    <Icon name="BookmarkCheck" size={16} color="var(--color-primary)" />
                  </div>
                  <p className="text-sm text-text-secondary mb-2">
                    Created: {config.createdAt.toLocaleDateString()}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-text-secondary">
                    <span>Range: {config.filters.dateRange}</span>
                    <span>•</span>
                    <span>Modules: {config.filters.productModules.length}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bookmark Modal */}
      <BookmarkModal
        isOpen={isBookmarkModalOpen}
        onClose={() => setIsBookmarkModalOpen(false)}
        onSave={handleSaveConfiguration}
      />
    </div>
  );
};

export default ProductAnalyticsDeepDiveDashboard;