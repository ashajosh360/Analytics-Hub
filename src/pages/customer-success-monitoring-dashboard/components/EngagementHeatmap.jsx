import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const EngagementHeatmap = ({ 
  customers, 
  onUserSelect, 
  onContextMenu, 
  selectedUsers, 
  engagementThreshold 
}) => {
  const [hoveredCell, setHoveredCell] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'engagementScore', direction: 'desc' });

  const modules = ['Analytics', 'Reporting', 'Automation', 'Integration', 'Support'];

  const getEngagementColor = (score) => {
    if (score >= 80) return 'bg-success text-success-900';
    if (score >= 60) return 'bg-success-200 text-success-800';
    if (score >= 40) return 'bg-warning-200 text-warning-800';
    if (score >= 20) return 'bg-warning text-warning-900';
    return 'bg-error text-error-900';
  };

  const getRiskBadgeColor = (riskLevel) => {
    switch (riskLevel) {
      case 'healthy':
        return 'bg-success-100 text-success-700 border-success-200';
      case 'medium-risk':
        return 'bg-warning-100 text-warning-700 border-warning-200';
      case 'high-risk':
        return 'bg-error-100 text-error-700 border-error-200';
      default:
        return 'bg-secondary-100 text-secondary-700 border-secondary-200';
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedCustomers = [...customers].sort((a, b) => {
    if (sortConfig.key === 'name') {
      return sortConfig.direction === 'asc' 
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    }
    if (sortConfig.key === 'company') {
      return sortConfig.direction === 'asc' 
        ? a.company.localeCompare(b.company)
        : b.company.localeCompare(a.company);
    }
    if (sortConfig.key === 'lastActivity') {
      return sortConfig.direction === 'asc' 
        ? new Date(a.lastActivity) - new Date(b.lastActivity)
        : new Date(b.lastActivity) - new Date(a.lastActivity);
    }
    return sortConfig.direction === 'asc' 
      ? a[sortConfig.key] - b[sortConfig.key]
      : b[sortConfig.key] - a[sortConfig.key];
  });

  const formatLastActivity = (date) => {
    const now = new Date();
    const diffTime = Math.abs(now - new Date(date));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-heading font-semibold text-text-primary">
            Customer Engagement Heatmap
          </h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <span>Legend:</span>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-success rounded"></div>
                <span>High</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-warning rounded"></div>
                <span>Medium</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-error rounded"></div>
                <span>Low</span>
              </div>
            </div>
            <span className="text-sm text-text-secondary">
              {selectedUsers.length} selected
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-secondary-50">
            <tr>
              <th className="w-8 p-4">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === customers.length}
                  onChange={() => {
                    if (selectedUsers.length === customers.length) {
                      customers.forEach(customer => onUserSelect(customer.id));
                    } else {
                      customers.forEach(customer => {
                        if (!selectedUsers.includes(customer.id)) {
                          onUserSelect(customer.id);
                        }
                      });
                    }
                  }}
                  className="rounded border-border focus-ring"
                />
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150"
                >
                  <span>Customer</span>
                  <Icon 
                    name={sortConfig.key === 'name' && sortConfig.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                    size={14} 
                  />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('company')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150"
                >
                  <span>Company</span>
                  <Icon 
                    name={sortConfig.key === 'company' && sortConfig.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                    size={14} 
                  />
                </button>
              </th>
              <th className="text-center p-4">
                <button
                  onClick={() => handleSort('engagementScore')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150"
                >
                  <span>Score</span>
                  <Icon 
                    name={sortConfig.key === 'engagementScore' && sortConfig.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                    size={14} 
                  />
                </button>
              </th>
              {modules.map(module => (
                <th key={module} className="text-center p-4 text-sm font-medium text-text-primary min-w-24">
                  {module}
                </th>
              ))}
              <th className="text-center p-4">
                <button
                  onClick={() => handleSort('lastActivity')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150"
                >
                  <span>Last Activity</span>
                  <Icon 
                    name={sortConfig.key === 'lastActivity' && sortConfig.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                    size={14} 
                  />
                </button>
              </th>
              <th className="text-center p-4 text-sm font-medium text-text-primary">
                Risk Level
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedCustomers.map((customer, index) => (
              <tr
                key={customer.id}
                className={`border-b border-border hover:bg-secondary-50 transition-colors duration-150 ${
                  selectedUsers.includes(customer.id) ? 'bg-primary-50' : ''
                }`}
              >
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(customer.id)}
                    onChange={() => onUserSelect(customer.id)}
                    className="rounded border-border focus-ring"
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{customer.name}</div>
                      <div className="text-sm text-text-secondary">{customer.email}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <div className="font-medium text-text-primary">{customer.company}</div>
                    <div className="text-sm text-text-secondary">{customer.tier}</div>
                  </div>
                </td>
                <td className="p-4 text-center">
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${getEngagementColor(customer.engagementScore)}`}>
                    {customer.engagementScore}%
                  </div>
                </td>
                {modules.map(module => (
                  <td
                    key={module}
                    className="p-2 text-center cursor-pointer"
                    onMouseEnter={() => setHoveredCell({ userId: customer.id, module })}
                    onMouseLeave={() => setHoveredCell(null)}
                    onContextMenu={(e) => onContextMenu(e, customer.id)}
                  >
                    <div
                      className={`w-12 h-12 mx-auto rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-150 hover:scale-105 ${getEngagementColor(customer.modules[module])}`}
                    >
                      {customer.modules[module]}%
                    </div>
                  </td>
                ))}
                <td className="p-4 text-center text-sm text-text-secondary">
                  {formatLastActivity(customer.lastActivity)}
                </td>
                <td className="p-4 text-center">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRiskBadgeColor(customer.riskLevel)}`}>
                    {customer.riskLevel.replace('-', ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tooltip */}
      {hoveredCell && (
        <div className="fixed z-50 bg-surface border border-border rounded-lg shadow-elevation-2 p-3 pointer-events-none context-menu">
          <div className="text-sm font-medium text-text-primary mb-1">
            {hoveredCell.module} Usage
          </div>
          <div className="text-xs text-text-secondary">
            Customer: {customers.find(c => c.id === hoveredCell.userId)?.name}
          </div>
          <div className="text-xs text-text-secondary">
            Score: {customers.find(c => c.id === hoveredCell.userId)?.modules[hoveredCell.module]}%
          </div>
          <div className="text-xs text-text-secondary mt-1">
            Right-click for actions
          </div>
        </div>
      )}
    </div>
  );
};

export default EngagementHeatmap;