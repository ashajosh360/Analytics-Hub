import React, { useState, useEffect, useRef } from 'react';
import Icon from 'components/AppIcon';
import EngagementHeatmap from './components/EngagementHeatmap';
import AtRiskUsersList from './components/AtRiskUsersList';
import CohortRetentionChart from './components/CohortRetentionChart';
import AlertSummary from './components/AlertSummary';
import GlobalControls from './components/GlobalControls';

const CustomerSuccessMonitoringDashboard = () => {
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [engagementThreshold, setEngagementThreshold] = useState(30);
  const [timeRange, setTimeRange] = useState('30d');
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [contextMenu, setContextMenu] = useState(null);
  const [activeTab, setActiveTab] = useState('heatmap');

  // Mock data for customer engagement
  const mockCustomers = [
    {
      id: 'user_001',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@techcorp.com',
      company: 'TechCorp Inc.',
      tier: 'Enterprise',
      signupDate: '2024-01-15',
      lastActivity: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      engagementScore: 85,
      riskLevel: 'healthy',
      modules: {
        'Analytics': 92,
        'Reporting': 78,
        'Automation': 88,
        'Integration': 65,
        'Support': 45
      },
      sessionCount: 45,
      avgSessionDuration: 28,
      tags: ['power-user', 'champion']
    },
    {
      id: 'user_002',
      name: 'Michael Chen',
      email: 'michael.chen@innovate.com',
      company: 'Innovate Solutions',
      tier: 'Professional',
      signupDate: '2024-02-20',
      lastActivity: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      engagementScore: 25,
      riskLevel: 'high-risk',
      modules: {
        'Analytics': 15,
        'Reporting': 35,
        'Automation': 20,
        'Integration': 10,
        'Support': 85
      },
      sessionCount: 8,
      avgSessionDuration: 12,
      tags: ['at-risk', 'needs-training']
    },
    {
      id: 'user_003',
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@startup.io',
      company: 'Startup Dynamics',
      tier: 'Starter',
      signupDate: '2024-03-10',
      lastActivity: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      engagementScore: 55,
      riskLevel: 'medium-risk',
      modules: {
        'Analytics': 60,
        'Reporting': 70,
        'Automation': 40,
        'Integration': 30,
        'Support': 75
      },
      sessionCount: 22,
      avgSessionDuration: 18,
      tags: ['growing', 'potential-champion']
    },
    {
      id: 'user_004',
      name: 'David Kim',
      email: 'david.kim@enterprise.com',
      company: 'Enterprise Global',
      tier: 'Enterprise',
      signupDate: '2023-11-05',
      lastActivity: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      engagementScore: 78,
      riskLevel: 'healthy',
      modules: {
        'Analytics': 85,
        'Reporting': 90,
        'Automation': 75,
        'Integration': 80,
        'Support': 60
      },
      sessionCount: 67,
      avgSessionDuration: 35,
      tags: ['consistent-user', 'feature-adopter']
    },
    {
      id: 'user_005',
      name: 'Lisa Thompson',
      email: 'lisa.thompson@growth.com',
      company: 'Growth Partners',
      tier: 'Professional',
      signupDate: '2024-01-28',
      lastActivity: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      engagementScore: 15,
      riskLevel: 'high-risk',
      modules: {
        'Analytics': 10,
        'Reporting': 25,
        'Automation': 5,
        'Integration': 15,
        'Support': 90
      },
      sessionCount: 3,
      avgSessionDuration: 8,
      tags: ['churning', 'urgent-intervention']
    },
    {
      id: 'user_006',
      name: 'James Wilson',
      email: 'james.wilson@scale.com',
      company: 'Scale Ventures',
      tier: 'Enterprise',
      signupDate: '2023-12-12',
      lastActivity: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      engagementScore: 42,
      riskLevel: 'medium-risk',
      modules: {
        'Analytics': 50,
        'Reporting': 45,
        'Automation': 35,
        'Integration': 40,
        'Support': 55
      },
      sessionCount: 18,
      avgSessionDuration: 22,
      tags: ['declining', 'needs-check-in']
    }
  ];

  const cohortData = [
    {
      cohort: 'Jan 2024',
      week0: 100,
      week1: 85,
      week2: 72,
      week3: 65,
      week4: 58,
      week8: 45,
      week12: 38
    },
    {
      cohort: 'Feb 2024',
      week0: 100,
      week1: 88,
      week2: 75,
      week3: 68,
      week4: 62,
      week8: 48,
      week12: 42
    },
    {
      cohort: 'Mar 2024',
      week0: 100,
      week1: 82,
      week2: 70,
      week3: 63,
      week4: 55,
      week8: 42,
      week12: 35
    },
    {
      cohort: 'Apr 2024',
      week0: 100,
      week1: 90,
      week2: 78,
      week3: 70,
      week4: 65,
      week8: 52,
      week12: null
    }
  ];

  // Filter customers based on selected criteria
  const filteredCustomers = mockCustomers.filter(customer => {
    if (selectedSegment === 'all') return true;
    if (selectedSegment === 'enterprise') return customer.tier === 'Enterprise';
    if (selectedSegment === 'professional') return customer.tier === 'Professional';
    if (selectedSegment === 'starter') return customer.tier === 'Starter';
    if (selectedSegment === 'at-risk') return customer.riskLevel === 'high-risk';
    return true;
  });

  const atRiskUsers = filteredCustomers.filter(customer => 
    customer.riskLevel === 'high-risk' || customer.riskLevel === 'medium-risk'
  );

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
      // Simulate connection status changes
      const statuses = ['connected', 'connecting'];
      setConnectionStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleUserSelection = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleContextMenu = (e, userId) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      userId: userId
    });
  };

  const handleTagUser = (tag) => {
    // Mock tagging functionality
    console.log(`Tagged user ${contextMenu.userId} with ${tag}`);
    setContextMenu(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[1920px] mx-auto p-6">
        {/* Global Controls */}
        <GlobalControls
          selectedSegment={selectedSegment}
          setSelectedSegment={setSelectedSegment}
          engagementThreshold={engagementThreshold}
          setEngagementThreshold={setEngagementThreshold}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
          connectionStatus={connectionStatus}
          lastUpdated={lastUpdated}
        />

        {/* Alert Summary */}
        <AlertSummary 
          customers={filteredCustomers}
          engagementThreshold={engagementThreshold}
        />

        {/* Mobile Tab Navigation */}
        <div className="lg:hidden mb-6">
          <div className="flex bg-secondary-50 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('heatmap')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-150 ${
                activeTab === 'heatmap' ?'bg-surface text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="Grid3X3" size={16} className="inline mr-2" />
              Heatmap
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-150 ${
                activeTab === 'users' ?'bg-surface text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="Users" size={16} className="inline mr-2" />
              At-Risk Users
            </button>
            <button
              onClick={() => setActiveTab('cohort')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-150 ${
                activeTab === 'cohort' ?'bg-surface text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="TrendingUp" size={16} className="inline mr-2" />
              Cohorts
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-16 gap-6">
          {/* Main Content Area - Desktop: 12 cols, Mobile: Full width with tabs */}
          <div className="lg:col-span-12">
            {/* Desktop: Always show heatmap, Mobile: Show based on active tab */}
            <div className={`${activeTab === 'heatmap' ? 'block' : 'hidden lg:block'}`}>
              <EngagementHeatmap
                customers={filteredCustomers}
                onUserSelect={handleUserSelection}
                onContextMenu={handleContextMenu}
                selectedUsers={selectedUsers}
                engagementThreshold={engagementThreshold}
              />
            </div>

            {/* Cohort Retention Chart - Desktop: Below heatmap, Mobile: Tab */}
            <div className={`${activeTab === 'cohort' ? 'block' : 'hidden lg:block'} ${activeTab !== 'cohort' ? 'lg:mt-6' : ''}`}>
              <CohortRetentionChart data={cohortData} />
            </div>
          </div>

          {/* Right Panel - Desktop: 4 cols, Mobile: Tab */}
          <div className={`lg:col-span-4 ${activeTab === 'users' ? 'block' : 'hidden lg:block'}`}>
            <AtRiskUsersList
              users={atRiskUsers}
              onUserSelect={handleUserSelection}
              selectedUsers={selectedUsers}
            />
          </div>
        </div>

        {/* Context Menu */}
        {contextMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setContextMenu(null)}
            />
            <div
              className="fixed z-50 bg-surface border border-border rounded-lg shadow-elevation-2 context-menu py-2 min-w-48"
              style={{
                left: contextMenu.x,
                top: contextMenu.y
              }}
            >
              <button
                onClick={() => handleTagUser('follow-up')}
                className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-secondary-50 transition-colors duration-150"
              >
                <Icon name="Calendar" size={16} className="inline mr-2" />
                Schedule Follow-up
              </button>
              <button
                onClick={() => handleTagUser('training')}
                className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-secondary-50 transition-colors duration-150"
              >
                <Icon name="BookOpen" size={16} className="inline mr-2" />
                Recommend Training
              </button>
              <button
                onClick={() => handleTagUser('escalate')}
                className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-secondary-50 transition-colors duration-150"
              >
                <Icon name="AlertTriangle" size={16} className="inline mr-2" />
                Escalate to Manager
              </button>
              <button
                onClick={() => handleTagUser('success-story')}
                className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-secondary-50 transition-colors duration-150"
              >
                <Icon name="Star" size={16} className="inline mr-2" />
                Mark as Success Story
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerSuccessMonitoringDashboard;