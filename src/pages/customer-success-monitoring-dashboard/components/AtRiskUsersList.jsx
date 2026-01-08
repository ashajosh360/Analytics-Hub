import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const AtRiskUsersList = ({ users, onUserSelect, selectedUsers }) => {
  const [sortBy, setSortBy] = useState('engagementScore');
  const [filterRisk, setFilterRisk] = useState('all');

  const filteredUsers = users.filter(user => {
    if (filterRisk === 'all') return true;
    return user.riskLevel === filterRisk;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === 'engagementScore') return a.engagementScore - b.engagementScore;
    if (sortBy === 'lastActivity') return new Date(a.lastActivity) - new Date(b.lastActivity);
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'high-risk':
        return 'text-error bg-error-50 border-error-200';
      case 'medium-risk':
        return 'text-warning bg-warning-50 border-warning-200';
      default:
        return 'text-success bg-success-50 border-success-200';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'high-risk':
        return 'AlertTriangle';
      case 'medium-risk':
        return 'AlertCircle';
      default:
        return 'CheckCircle';
    }
  };

  const formatLastActivity = (date) => {
    const now = new Date();
    const diffTime = Math.abs(now - new Date(date));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    return `${Math.floor(diffDays / 30)}m ago`;
  };

  const getActionButtons = (user) => {
    const actions = [];
    
    if (user.riskLevel === 'high-risk') {
      actions.push(
        { icon: 'Phone', label: 'Call', color: 'error', urgent: true },
        { icon: 'Mail', label: 'Email', color: 'error', urgent: true }
      );
    } else if (user.riskLevel === 'medium-risk') {
      actions.push(
        { icon: 'Calendar', label: 'Schedule', color: 'warning', urgent: false },
        { icon: 'MessageSquare', label: 'Message', color: 'warning', urgent: false }
      );
    }
    
    return actions;
  };

  return (
    <div className="bg-surface border border-border rounded-lg h-fit">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-heading font-semibold text-text-primary">
            At-Risk Users
          </h3>
          <span className="text-sm text-text-secondary">
            {sortedUsers.length} users
          </span>
        </div>

        {/* Filters and Sort */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Risk Level
            </label>
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus-ring"
            >
              <option value="all">All Risk Levels</option>
              <option value="high-risk">High Risk</option>
              <option value="medium-risk">Medium Risk</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus-ring"
            >
              <option value="engagementScore">Engagement Score</option>
              <option value="lastActivity">Last Activity</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {sortedUsers.length === 0 ? (
          <div className="p-6 text-center">
            <Icon name="Users" size={48} className="mx-auto text-secondary-300 mb-4" />
            <p className="text-text-secondary">No at-risk users found</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {sortedUsers.map((user) => (
              <div
                key={user.id}
                className={`p-4 rounded-lg border transition-all duration-150 hover:shadow-sm cursor-pointer ${
                  selectedUsers.includes(user.id)
                    ? 'bg-primary-50 border-primary-200' :'bg-surface border-border hover:bg-secondary-50'
                }`}
                onClick={() => onUserSelect(user.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-text-primary text-sm">
                        {user.name}
                      </h4>
                      <p className="text-xs text-text-secondary">
                        {user.company}
                      </p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getRiskColor(user.riskLevel)}`}>
                    <Icon name={getRiskIcon(user.riskLevel)} size={12} />
                    <span>{user.riskLevel.replace('-', ' ')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <span className="text-xs text-text-secondary block">Engagement</span>
                    <span className="text-sm font-medium text-text-primary">
                      {user.engagementScore}%
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-text-secondary block">Last Active</span>
                    <span className="text-sm font-medium text-text-primary">
                      {formatLastActivity(user.lastActivity)}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-text-secondary block">Sessions</span>
                    <span className="text-sm font-medium text-text-primary">
                      {user.sessionCount}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-text-secondary block">Avg Duration</span>
                    <span className="text-sm font-medium text-text-primary">
                      {user.avgSessionDuration}m
                    </span>
                  </div>
                </div>

                {/* Tags */}
                {user.tags && user.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {user.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  {getActionButtons(user).map((action, index) => (
                    <button
                      key={index}
                      className={`flex items-center space-x-1 px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 focus-ring micro-feedback ${
                        action.color === 'error' ?'bg-error-50 text-error-700 hover:bg-error-100 border border-error-200'
                          : action.color === 'warning' ?'bg-warning-50 text-warning-700 hover:bg-warning-100 border border-warning-200' :'bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200'
                      } ${action.urgent ? 'animate-pulse' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log(`${action.label} action for ${user.name}`);
                      }}
                    >
                      <Icon name={action.icon} size={12} />
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <div className="p-4 border-t border-border bg-secondary-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-primary">
              {selectedUsers.length} users selected
            </span>
            <button
              onClick={() => selectedUsers.forEach(id => onUserSelect(id))}
              className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-150"
            >
              Clear selection
            </button>
          </div>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-1 px-3 py-2 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback">
              <Icon name="Calendar" size={12} />
              <span>Bulk Schedule</span>
            </button>
            <button className="flex items-center space-x-1 px-3 py-2 bg-secondary-100 text-text-primary rounded-lg text-xs font-medium hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback">
              <Icon name="Tag" size={12} />
              <span>Add Tags</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AtRiskUsersList;