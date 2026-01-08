import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';

const RecentActivity = () => {
  const [activities, setActivities] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isExpanded, setIsExpanded] = useState(false);

  // Mock activity data
  useEffect(() => {
    const generateActivities = () => {
      const activityTypes = [
        {
          type: 'user_login',
          icon: 'LogIn',
          color: 'success',
          title: 'User Login',
          description: 'New user session started'
        },
        {
          type: 'feature_access',
          icon: 'MousePointer',
          color: 'primary',
          title: 'Feature Access',
          description: 'User accessed analytics dashboard'
        },
        {
          type: 'report_generated',
          icon: 'FileText',
          color: 'accent',
          title: 'Report Generated',
          description: 'Monthly engagement report created'
        },
        {
          type: 'api_call',
          icon: 'Zap',
          color: 'warning',
          title: 'API Request',
          description: 'External integration data sync'
        },
        {
          type: 'user_logout',
          icon: 'LogOut',
          color: 'secondary',
          title: 'User Logout',
          description: 'User session ended'
        },
        {
          type: 'error_occurred',
          icon: 'AlertCircle',
          color: 'error',
          title: 'Error Detected',
          description: 'Failed to load dashboard component'
        },
        {
          type: 'data_export',
          icon: 'Download',
          color: 'success',
          title: 'Data Export',
          description: 'User exported engagement metrics'
        },
        {
          type: 'settings_changed',
          icon: 'Settings',
          color: 'secondary',
          title: 'Settings Updated',
          description: 'User preferences modified'
        }
      ];

      const users = [
        'Sarah Chen', 'Michael Rodriguez', 'Emily Johnson', 'David Kim', 
        'Jessica Taylor', 'Alex Thompson', 'Maria Garcia', 'James Wilson',
        'Lisa Anderson', 'Robert Brown', 'Jennifer Davis', 'Christopher Lee'
      ];

      const modules = ['Analytics', 'Dashboard', 'Reports', 'Settings', 'API', 'Integrations'];

      const newActivities = [];
      for (let i = 0; i < 50; i++) {
        const activityTemplate = activityTypes[Math.floor(Math.random() * activityTypes.length)];
        const user = users[Math.floor(Math.random() * users.length)];
        const module = modules[Math.floor(Math.random() * modules.length)];
        
        newActivities.push({
          id: `activity-${i}`,
          ...activityTemplate,
          user,
          module,
          timestamp: new Date(Date.now() - Math.random() * 3600000), // Random time within last hour
          sessionId: `sess-${Math.random().toString(36).substr(2, 9)}`,
          ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
          userAgent: 'Chrome/91.0.4472.124',
          duration: Math.floor(Math.random() * 300 + 30) // 30 seconds to 5 minutes
        });
      }

      return newActivities.sort((a, b) => b.timestamp - a.timestamp);
    };

    setActivities(generateActivities());

    // Add new activities periodically
    const interval = setInterval(() => {
      const activityTypes = [
        {
          type: 'live_activity',
          icon: 'Activity',
          color: 'primary',
          title: 'Live Activity',
          description: 'Real-time user interaction detected'
        }
      ];

      const users = ['Sarah Chen', 'Michael Rodriguez', 'Emily Johnson'];
      const modules = ['Analytics', 'Dashboard', 'Reports'];

      const newActivity = {
        id: `activity-${Date.now()}`,
        ...activityTypes[0],
        user: users[Math.floor(Math.random() * users.length)],
        module: modules[Math.floor(Math.random() * modules.length)],
        timestamp: new Date(),
        sessionId: `sess-${Math.random().toString(36).substr(2, 9)}`,
        ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        userAgent: 'Chrome/91.0.4472.124',
        duration: Math.floor(Math.random() * 300 + 30)
      };

      setActivities(prev => [newActivity, ...prev.slice(0, 49)]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getIconColor = (color) => {
    switch (color) {
      case 'success': return 'text-success';
      case 'primary': return 'text-primary';
      case 'accent': return 'text-accent';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'secondary': return 'text-secondary';
      default: return 'text-secondary';
    }
  };

  const getBgColor = (color) => {
    switch (color) {
      case 'success': return 'bg-success-50';
      case 'primary': return 'bg-primary-50';
      case 'accent': return 'bg-accent-50';
      case 'warning': return 'bg-warning-50';
      case 'error': return 'bg-error-50';
      case 'secondary': return 'bg-secondary-50';
      default: return 'bg-secondary-50';
    }
  };

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    return activity.type === filter;
  });

  const displayedActivities = isExpanded ? filteredActivities : filteredActivities.slice(0, 10);

  const filterOptions = [
    { value: 'all', label: 'All Activities' },
    { value: 'user_login', label: 'User Logins' },
    { value: 'feature_access', label: 'Feature Access' },
    { value: 'error_occurred', label: 'Errors' },
    { value: 'api_call', label: 'API Calls' }
  ];

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (minutes > 0) {
      return `${minutes}m ago`;
    }
    return `${seconds}s ago`;
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
            Recent Activity Stream
          </h2>
          <p className="text-sm text-text-secondary">
            Live user interactions and system events • {activities.length} total activities
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Activity Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-surface border border-border rounded-lg px-3 py-2 pr-8 text-sm font-medium focus-ring"
          >
            {filterOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Live Indicator */}
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live Updates</span>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="space-y-3">
        {displayedActivities.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Activity" size={48} className="text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No Activities</h3>
            <p className="text-sm text-text-secondary">No activities match your current filter</p>
          </div>
        ) : (
          displayedActivities.map(activity => (
            <div
              key={activity.id}
              className="flex items-start space-x-4 p-4 bg-background rounded-lg border border-border hover:shadow-sm transition-all duration-150"
            >
              {/* Activity Icon */}
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getBgColor(activity.color)}`}>
                <Icon 
                  name={activity.icon} 
                  size={18} 
                  className={getIconColor(activity.color)} 
                />
              </div>

              {/* Activity Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-text-primary">
                    {activity.title}
                  </h4>
                  <span className="text-xs text-text-secondary">
                    {formatTimeAgo(activity.timestamp)}
                  </span>
                </div>

                <p className="text-sm text-text-secondary mb-2">
                  {activity.description}
                </p>

                <div className="flex items-center space-x-4 text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="User" size={12} />
                    <span>{activity.user}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Box" size={12} />
                    <span>{activity.module}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{Math.floor(activity.duration / 60)}m {activity.duration % 60}s</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Globe" size={12} />
                    <span>{activity.ipAddress}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => console.log('View details:', activity)}
                  className="text-xs bg-secondary-100 text-text-primary px-2 py-1 rounded hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback"
                >
                  Details
                </button>
                
                {activity.type === 'error_occurred' && (
                  <button
                    onClick={() => console.log('Investigate error:', activity)}
                    className="text-xs bg-error text-white px-2 py-1 rounded hover:bg-error-600 transition-colors duration-150 focus-ring micro-feedback"
                  >
                    Investigate
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Load More / Show Less */}
      {filteredActivities.length > 10 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center space-x-2 text-sm font-medium text-primary hover:text-primary-700 transition-colors duration-150 focus-ring micro-feedback"
          >
            <span>
              {isExpanded 
                ? `Show Less (${filteredActivities.length - 10} hidden)` 
                : `Load More (${filteredActivities.length - 10} remaining)`
              }
            </span>
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
        </div>
      )}

      {/* Activity Summary */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {activities.filter(a => a.type === 'user_login').length}
            </div>
            <div className="text-xs text-text-secondary">User Logins</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {activities.filter(a => a.type === 'feature_access').length}
            </div>
            <div className="text-xs text-text-secondary">Feature Access</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">
              {activities.filter(a => a.type === 'api_call').length}
            </div>
            <div className="text-xs text-text-secondary">API Calls</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-error">
              {activities.filter(a => a.type === 'error_occurred').length}
            </div>
            <div className="text-xs text-text-secondary">Errors</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;