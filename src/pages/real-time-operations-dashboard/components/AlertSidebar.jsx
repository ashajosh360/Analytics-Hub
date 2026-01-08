import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';

const AlertSidebar = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  // Mock alerts data
  useEffect(() => {
    const generateAlerts = () => {
      const alertTypes = [
        {
          type: 'engagement_drop',
          severity: 'high',
          title: 'Engagement Drop Detected',
          message: 'Analytics module usage dropped 25% in last 15 minutes',
          icon: 'TrendingDown',
          color: 'error'
        },
        {
          type: 'low_activity',
          severity: 'medium',
          title: 'Low Activity Warning',
          message: 'Dashboard module showing below-average engagement',
          icon: 'AlertTriangle',
          color: 'warning'
        },
        {
          type: 'system_health',
          severity: 'low',
          title: 'System Performance',
          message: 'Response time increased to 1.2s (threshold: 1.0s)',
          icon: 'Shield',
          color: 'accent'
        },
        {
          type: 'user_spike',
          severity: 'info',
          title: 'User Activity Spike',
          message: 'Reports module experiencing 40% increase in usage',
          icon: 'TrendingUp',
          color: 'success'
        },
        {
          type: 'session_anomaly',
          severity: 'high',
          title: 'Session Anomaly',
          message: 'Unusual session duration patterns detected in Settings',
          icon: 'Clock',
          color: 'error'
        }
      ];

      const newAlerts = [];
      for (let i = 0; i < 12; i++) {
        const alertTemplate = alertTypes[Math.floor(Math.random() * alertTypes.length)];
        newAlerts.push({
          id: `alert-${i}`,
          ...alertTemplate,
          timestamp: new Date(Date.now() - Math.random() * 3600000), // Random time within last hour
          acknowledged: Math.random() > 0.7,
          escalated: Math.random() > 0.9
        });
      }

      return newAlerts.sort((a, b) => b.timestamp - a.timestamp);
    };

    setAlerts(generateAlerts());

    // Add new alerts periodically
    const interval = setInterval(() => {
      const alertTypes = [
        {
          type: 'new_alert',
          severity: ['high', 'medium', 'low', 'info'][Math.floor(Math.random() * 4)],
          title: 'New Alert Generated',
          message: 'Real-time monitoring detected new activity pattern',
          icon: 'Bell',
          color: 'primary'
        }
      ];

      const newAlert = {
        id: `alert-${Date.now()}`,
        ...alertTypes[0],
        timestamp: new Date(),
        acknowledged: false,
        escalated: false
      };

      setAlerts(prev => [newAlert, ...prev.slice(0, 11)]);
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  const handleAcknowledge = (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, acknowledged: true }
          : alert
      )
    );
  };

  const handleEscalate = (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, escalated: true }
          : alert
      )
    );
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'border-l-error bg-error-50';
      case 'medium': return 'border-l-warning bg-warning-50';
      case 'low': return 'border-l-accent bg-accent-50';
      case 'info': return 'border-l-success bg-success-50';
      default: return 'border-l-secondary bg-secondary-50';
    }
  };

  const getIconColor = (color) => {
    switch (color) {
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'accent': return 'text-accent';
      case 'success': return 'text-success';
      case 'primary': return 'text-primary';
      default: return 'text-secondary';
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'unacknowledged') return !alert.acknowledged;
    if (filter === 'escalated') return alert.escalated;
    return alert.severity === filter;
  });

  const filterOptions = [
    { value: 'all', label: 'All Alerts', count: alerts.length },
    { value: 'unacknowledged', label: 'Unacknowledged', count: alerts.filter(a => !a.acknowledged).length },
    { value: 'high', label: 'High Priority', count: alerts.filter(a => a.severity === 'high').length },
    { value: 'escalated', label: 'Escalated', count: alerts.filter(a => a.escalated).length }
  ];

  return (
    <div className="bg-surface border border-border rounded-lg h-full">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-heading font-semibold text-text-primary">
            Live Alerts
          </h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-error rounded-full animate-pulse"></div>
            <span className="text-xs text-text-secondary">
              {alerts.filter(a => !a.acknowledged).length} active
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`
                px-3 py-1 rounded-lg text-xs font-medium transition-colors duration-150 focus-ring micro-feedback
                ${filter === option.value 
                  ? 'bg-primary text-white' :'bg-secondary-100 text-text-secondary hover:bg-secondary-200'
                }
              `}
            >
              {option.label}
              {option.count > 0 && (
                <span className={`ml-1 ${filter === option.value ? 'text-white' : 'text-text-primary'}`}>
                  ({option.count})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="h-96 overflow-y-auto">
        {filteredAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6">
            <Icon name="CheckCircle" size={48} className="text-success mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">All Clear</h3>
            <p className="text-sm text-text-secondary">No alerts match your current filter</p>
          </div>
        ) : (
          <div className="space-y-2 p-4">
            {filteredAlerts.map(alert => (
              <div
                key={alert.id}
                className={`
                  border-l-4 p-4 rounded-r-lg transition-all duration-150 hover:shadow-sm
                  ${getSeverityColor(alert.severity)}
                  ${alert.acknowledged ? 'opacity-60' : ''}
                `}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={alert.icon} 
                      size={16} 
                      className={getIconColor(alert.color)} 
                    />
                    <h4 className="text-sm font-medium text-text-primary">
                      {alert.title}
                    </h4>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    {alert.escalated && (
                      <Icon name="ArrowUp" size={12} className="text-error" />
                    )}
                    {alert.acknowledged && (
                      <Icon name="Check" size={12} className="text-success" />
                    )}
                  </div>
                </div>

                <p className="text-xs text-text-secondary mb-3 leading-relaxed">
                  {alert.message}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">
                    {alert.timestamp.toLocaleTimeString()}
                  </span>

                  <div className="flex items-center space-x-2">
                    {!alert.acknowledged && (
                      <button
                        onClick={() => handleAcknowledge(alert.id)}
                        className="text-xs bg-success text-white px-2 py-1 rounded hover:bg-success-600 transition-colors duration-150 focus-ring micro-feedback"
                      >
                        Ack
                      </button>
                    )}
                    
                    {!alert.escalated && (
                      <button
                        onClick={() => handleEscalate(alert.id)}
                        className="text-xs bg-error text-white px-2 py-1 rounded hover:bg-error-600 transition-colors duration-150 focus-ring micro-feedback"
                      >
                        Escalate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setAlerts(prev => prev.map(a => ({ ...a, acknowledged: true })))}
            className="text-xs bg-secondary-100 text-text-primary px-3 py-2 rounded-lg hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback"
          >
            Acknowledge All
          </button>
          
          <button
            onClick={() => console.log('Export alerts')}
            className="text-xs bg-primary text-white px-3 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback"
          >
            Export Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertSidebar;