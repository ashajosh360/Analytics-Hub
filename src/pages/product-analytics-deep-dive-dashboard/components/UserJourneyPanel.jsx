import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const UserJourneyPanel = ({ filters, isLoading }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'lastActivity', direction: 'desc' });
  const [selectedUsers, setSelectedUsers] = useState([]);

  // Mock user journey data
  const userJourneys = [
    {
      id: 'user_001',
      name: 'Sarah Chen',
      email: 'sarah.chen@company.com',
      signupDate: '2024-01-15',
      lastActivity: '2024-01-20',
      totalSessions: 24,
      avgSessionDuration: 18.5,
      modulesUsed: ['dashboard', 'analytics', 'reports'],
      engagementScore: 8.2,
      status: 'active',
      journey: [
        { step: 'signup', date: '2024-01-15', completed: true },
        { step: 'onboarding', date: '2024-01-15', completed: true },
        { step: 'first_action', date: '2024-01-16', completed: true },
        { step: 'power_feature', date: '2024-01-18', completed: true }
      ]
    },
    {
      id: 'user_002',
      name: 'Michael Rodriguez',
      email: 'michael.r@startup.io',
      signupDate: '2024-01-12',
      lastActivity: '2024-01-19',
      totalSessions: 31,
      avgSessionDuration: 25.3,
      modulesUsed: ['dashboard', 'analytics', 'automation'],
      engagementScore: 9.1,
      status: 'power_user',
      journey: [
        { step: 'signup', date: '2024-01-12', completed: true },
        { step: 'onboarding', date: '2024-01-12', completed: true },
        { step: 'first_action', date: '2024-01-12', completed: true },
        { step: 'power_feature', date: '2024-01-13', completed: true }
      ]
    },
    {
      id: 'user_003',
      name: 'Emily Johnson',
      email: 'emily.j@enterprise.com',
      signupDate: '2024-01-18',
      lastActivity: '2024-01-18',
      totalSessions: 3,
      avgSessionDuration: 8.2,
      modulesUsed: ['dashboard'],
      engagementScore: 4.1,
      status: 'at_risk',
      journey: [
        { step: 'signup', date: '2024-01-18', completed: true },
        { step: 'onboarding', date: '2024-01-18', completed: true },
        { step: 'first_action', date: '2024-01-18', completed: false },
        { step: 'power_feature', date: null, completed: false }
      ]
    },
    {
      id: 'user_004',
      name: 'David Kim',
      email: 'david.kim@techcorp.com',
      signupDate: '2024-01-10',
      lastActivity: '2024-01-20',
      totalSessions: 45,
      avgSessionDuration: 32.1,
      modulesUsed: ['dashboard', 'analytics', 'reports', 'automation'],
      engagementScore: 9.8,
      status: 'power_user',
      journey: [
        { step: 'signup', date: '2024-01-10', completed: true },
        { step: 'onboarding', date: '2024-01-10', completed: true },
        { step: 'first_action', date: '2024-01-10', completed: true },
        { step: 'power_feature', date: '2024-01-11', completed: true }
      ]
    },
    {
      id: 'user_005',
      name: 'Lisa Wang',
      email: 'lisa.wang@agency.co',
      signupDate: '2024-01-16',
      lastActivity: '2024-01-17',
      totalSessions: 7,
      avgSessionDuration: 12.4,
      modulesUsed: ['dashboard', 'reports'],
      engagementScore: 5.8,
      status: 'new',
      journey: [
        { step: 'signup', date: '2024-01-16', completed: true },
        { step: 'onboarding', date: '2024-01-16', completed: true },
        { step: 'first_action', date: '2024-01-17', completed: true },
        { step: 'power_feature', date: null, completed: false }
      ]
    }
  ];

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedUsers = [...userJourneys].sort((a, b) => {
    if (sortConfig.key) {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (sortConfig.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    }
    return 0;
  });

  const handleUserSelect = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleExportSelected = () => {
    const selectedData = userJourneys.filter(user => selectedUsers.includes(user.id));
    const exportData = {
      users: selectedData,
      exportedAt: new Date().toISOString(),
      filters
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `user-journeys-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    const statusColors = {
      active: 'bg-success-50 text-success border-success-200',
      power_user: 'bg-primary-50 text-primary border-primary-200',
      at_risk: 'bg-error-50 text-error border-error-200',
      new: 'bg-warning-50 text-warning border-warning-200'
    };
    return statusColors[status] || statusColors.active;
  };

  const getEngagementColor = (score) => {
    if (score >= 8) return 'text-success';
    if (score >= 6) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary">
            Individual User Journeys
          </h3>
          <p className="text-sm text-text-secondary mt-1">
            Detailed user behavior and progression analysis
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {selectedUsers.length > 0 && (
            <button
              onClick={handleExportSelected}
              className="flex items-center space-x-2 px-3 py-1 bg-primary text-white rounded text-sm hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback"
            >
              <Icon name="Download" size={14} />
              <span>Export ({selectedUsers.length})</span>
            </button>
          )}
          
          <button className="flex items-center space-x-2 px-3 py-1 bg-secondary-100 text-text-secondary rounded text-sm hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback">
            <Icon name="Filter" size={14} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === userJourneys.length}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedUsers(userJourneys.map(user => user.id));
                    } else {
                      setSelectedUsers([]);
                    }
                  }}
                  className="rounded border-border focus-ring"
                />
              </th>
              <th 
                className="text-left py-3 px-2 text-sm font-medium text-text-primary cursor-pointer hover:text-primary transition-colors duration-150"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center space-x-1">
                  <span>User</span>
                  <Icon name="ArrowUpDown" size={12} />
                </div>
              </th>
              <th 
                className="text-left py-3 px-2 text-sm font-medium text-text-primary cursor-pointer hover:text-primary transition-colors duration-150"
                onClick={() => handleSort('engagementScore')}
              >
                <div className="flex items-center space-x-1">
                  <span>Score</span>
                  <Icon name="ArrowUpDown" size={12} />
                </div>
              </th>
              <th 
                className="text-left py-3 px-2 text-sm font-medium text-text-primary cursor-pointer hover:text-primary transition-colors duration-150"
                onClick={() => handleSort('totalSessions')}
              >
                <div className="flex items-center space-x-1">
                  <span>Sessions</span>
                  <Icon name="ArrowUpDown" size={12} />
                </div>
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-text-primary">
                Status
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-text-primary">
                Journey
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedUsers.map((user) => (
              <tr 
                key={user.id} 
                className={`
                  border-b border-border hover:bg-secondary-50 transition-colors duration-150
                  ${isLoading ? 'opacity-50' : ''}
                `}
              >
                <td className="py-3 px-2">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => handleUserSelect(user.id)}
                    className="rounded border-border focus-ring"
                  />
                </td>
                <td className="py-3 px-2">
                  <div>
                    <div className="font-medium text-text-primary text-sm">
                      {user.name}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {user.email}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <div className={`font-medium text-sm ${getEngagementColor(user.engagementScore)}`}>
                    {user.engagementScore}
                  </div>
                </td>
                <td className="py-3 px-2">
                  <div className="text-sm text-text-primary">
                    {user.totalSessions}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {user.avgSessionDuration}m avg
                  </div>
                </td>
                <td className="py-3 px-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(user.status)}`}>
                    {user.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center space-x-1">
                    {user.journey.map((step, index) => (
                      <div
                        key={step.step}
                        className={`
                          w-3 h-3 rounded-full border-2 transition-colors duration-150
                          ${step.completed 
                            ? 'bg-success border-success' :'bg-secondary-200 border-secondary-300'
                          }
                        `}
                        title={`${step.step}: ${step.completed ? 'Completed' : 'Not completed'}`}
                      />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="text-sm text-text-secondary">
          Showing {userJourneys.length} users
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-secondary-100 text-text-secondary rounded text-sm hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback">
            <Icon name="ChevronLeft" size={14} />
          </button>
          <span className="px-3 py-1 bg-primary text-white rounded text-sm">1</span>
          <button className="px-3 py-1 bg-secondary-100 text-text-secondary rounded text-sm hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback">
            <Icon name="ChevronRight" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserJourneyPanel;