import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import LiveActivityHeatmap from './components/LiveActivityHeatmap';
import AlertSidebar from './components/AlertSidebar';
import RecentActivity from './components/RecentActivity';

const RealTimeOperationsDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [autoRefreshInterval, setAutoRefreshInterval] = useState(15);
  const [isAutoRefreshEnabled, setIsAutoRefreshEnabled] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [liveMetrics, setLiveMetrics] = useState({
    activeUsers: 2847,
    sessionCreationRate: 156,
    featureUsageVelocity: 89,
    systemHealthScore: 98.5
  });

  // Mock real-time data for charts
  const [realTimeData, setRealTimeData] = useState([
    { time: '10:00', dau: 2400, mau: 45000, sessions: 180 },
    { time: '10:05', dau: 2450, mau: 45100, sessions: 195 },
    { time: '10:10', dau: 2520, mau: 45200, sessions: 210 },
    { time: '10:15', dau: 2580, mau: 45300, sessions: 225 },
    { time: '10:20', dau: 2650, mau: 45400, sessions: 240 },
    { time: '10:25', dau: 2720, mau: 45500, sessions: 255 },
    { time: '10:30', dau: 2800, mau: 45600, sessions: 270 },
    { time: '10:35', dau: 2847, mau: 45700, sessions: 285 }
  ]);

  const [moduleEngagementData, setModuleEngagementData] = useState([
    { time: '10:00', analytics: 450, dashboard: 320, reports: 280, settings: 150 },
    { time: '10:05', analytics: 465, dashboard: 335, reports: 290, settings: 160 },
    { time: '10:10', analytics: 480, dashboard: 350, reports: 300, settings: 170 },
    { time: '10:15', analytics: 495, dashboard: 365, reports: 310, settings: 180 },
    { time: '10:20', analytics: 510, dashboard: 380, reports: 320, settings: 190 },
    { time: '10:25', analytics: 525, dashboard: 395, reports: 330, settings: 200 },
    { time: '10:30', analytics: 540, dashboard: 410, reports: 340, settings: 210 },
    { time: '10:35', analytics: 555, dashboard: 425, reports: 350, settings: 220 }
  ]);

  // Auto-refresh functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      
      if (isAutoRefreshEnabled) {
        // Simulate real-time metric updates
        setLiveMetrics(prev => ({
          activeUsers: prev.activeUsers + Math.floor(Math.random() * 20 - 10),
          sessionCreationRate: prev.sessionCreationRate + Math.floor(Math.random() * 10 - 5),
          featureUsageVelocity: Math.max(0, Math.min(100, prev.featureUsageVelocity + Math.floor(Math.random() * 6 - 3))),
          systemHealthScore: Math.max(90, Math.min(100, prev.systemHealthScore + (Math.random() * 2 - 1)))
        }));

        // Update chart data
        const newTime = new Date().toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit' 
        });
        
        setRealTimeData(prev => {
          const newData = [...prev.slice(1), {
            time: newTime,
            dau: liveMetrics.activeUsers,
            mau: 45700 + Math.floor(Math.random() * 100),
            sessions: 285 + Math.floor(Math.random() * 20)
          }];
          return newData;
        });

        setModuleEngagementData(prev => {
          const newData = [...prev.slice(1), {
            time: newTime,
            analytics: 555 + Math.floor(Math.random() * 30),
            dashboard: 425 + Math.floor(Math.random() * 25),
            reports: 350 + Math.floor(Math.random() * 20),
            settings: 220 + Math.floor(Math.random() * 15)
          }];
          return newData;
        });
      }
    }, autoRefreshInterval * 1000);

    return () => clearInterval(interval);
  }, [autoRefreshInterval, isAutoRefreshEnabled, liveMetrics.activeUsers]);

  // Connection status simulation
  useEffect(() => {
    const statusInterval = setInterval(() => {
      const statuses = ['connected', 'connecting', 'disconnected'];
      const weights = [0.85, 0.10, 0.05]; // 85% connected, 10% connecting, 5% disconnected
      const random = Math.random();
      let cumulative = 0;
      
      for (let i = 0; i < statuses.length; i++) {
        cumulative += weights[i];
        if (random <= cumulative) {
          setConnectionStatus(statuses[i]);
          break;
        }
      }
    }, 8000);

    return () => clearInterval(statusInterval);
  }, []);

  const getMetricColor = (value, thresholds) => {
    if (value >= thresholds.high) return 'text-success';
    if (value >= thresholds.medium) return 'text-warning';
    return 'text-error';
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-success';
      case 'connecting': return 'text-warning';
      case 'disconnected': return 'text-error';
      default: return 'text-secondary';
    }
  };

  const refreshIntervals = [
    { value: 5, label: '5s' },
    { value: 15, label: '15s' },
    { value: 30, label: '30s' },
    { value: 60, label: '1m' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-heading font-bold text-text-primary">
              Real-Time Operations
            </h1>
            <div className={`flex items-center space-x-2 ${getConnectionStatusColor()}`}>
              <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
              <span className="text-sm font-medium capitalize">{connectionStatus}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Live User Count */}
            <div className="flex items-center space-x-2 bg-surface border border-border rounded-lg px-4 py-2">
              <Icon name="Users" size={16} className="text-primary" />
              <span className="text-sm font-medium text-text-secondary">Live Users:</span>
              <span className="text-lg font-bold text-primary">{liveMetrics.activeUsers.toLocaleString()}</span>
            </div>

            {/* Auto-refresh Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsAutoRefreshEnabled(!isAutoRefreshEnabled)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus-ring micro-feedback ${
                  isAutoRefreshEnabled 
                    ? 'bg-success text-white' :'bg-secondary-100 text-text-primary hover:bg-secondary-200'
                }`}
              >
                <Icon name={isAutoRefreshEnabled ? "Pause" : "Play"} size={14} />
                <span className="hidden sm:inline">
                  {isAutoRefreshEnabled ? 'Pause' : 'Resume'}
                </span>
              </button>

              <select
                value={autoRefreshInterval}
                onChange={(e) => setAutoRefreshInterval(Number(e.target.value))}
                className="appearance-none bg-surface border border-border rounded-lg px-3 py-2 pr-8 text-sm font-medium focus-ring"
              >
                {refreshIntervals.map(interval => (
                  <option key={interval.value} value={interval.value}>
                    {interval.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Current Time */}
            <div className="text-sm text-text-secondary">
              {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Critical Metrics Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface border border-border rounded-lg p-6 hover-elevation">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-text-secondary">Active Users</h3>
              <Icon name="Users" size={16} className="text-primary" />
            </div>
            <div className={`text-3xl font-bold ${getMetricColor(liveMetrics.activeUsers, { high: 2500, medium: 2000 })}`}>
              {liveMetrics.activeUsers.toLocaleString()}
            </div>
            <div className="text-xs text-text-secondary mt-1">
              +{Math.floor(Math.random() * 50 + 10)} from last hour
            </div>
          </div>

          <div className="bg-surface border border-border rounded-lg p-6 hover-elevation">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-text-secondary">Session Rate</h3>
              <Icon name="Activity" size={16} className="text-accent" />
            </div>
            <div className={`text-3xl font-bold ${getMetricColor(liveMetrics.sessionCreationRate, { high: 150, medium: 100 })}`}>
              {liveMetrics.sessionCreationRate}
            </div>
            <div className="text-xs text-text-secondary mt-1">sessions/min</div>
          </div>

          <div className="bg-surface border border-border rounded-lg p-6 hover-elevation">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-text-secondary">Feature Velocity</h3>
              <Icon name="Zap" size={16} className="text-warning" />
            </div>
            <div className={`text-3xl font-bold ${getMetricColor(liveMetrics.featureUsageVelocity, { high: 80, medium: 60 })}`}>
              {liveMetrics.featureUsageVelocity}%
            </div>
            <div className="text-xs text-text-secondary mt-1">usage intensity</div>
          </div>

          <div className="bg-surface border border-border rounded-lg p-6 hover-elevation">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-text-secondary">System Health</h3>
              <Icon name="Shield" size={16} className="text-success" />
            </div>
            <div className={`text-3xl font-bold ${getMetricColor(liveMetrics.systemHealthScore, { high: 95, medium: 90 })}`}>
              {liveMetrics.systemHealthScore.toFixed(1)}%
            </div>
            <div className="text-xs text-text-secondary mt-1">all systems operational</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
          {/* Main Monitoring Area */}
          <div className="xl:col-span-8 space-y-6">
            {/* Real-time Activity Stream */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-heading font-semibold text-text-primary">
                  Live User Activity
                </h2>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span>Updating every {autoRefreshInterval}s</span>
                </div>
              </div>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={realTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="time" 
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
                    />
                    <Line 
                      type="monotone" 
                      dataKey="dau" 
                      stroke="var(--color-primary)" 
                      strokeWidth={2}
                      dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                      name="Daily Active Users"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="sessions" 
                      stroke="var(--color-accent)" 
                      strokeWidth={2}
                      dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                      name="Active Sessions"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Module Engagement Patterns */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-heading font-semibold text-text-primary">
                  Module Engagement Patterns
                </h2>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-text-secondary">Analytics</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <span className="text-text-secondary">Dashboard</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-text-secondary">Reports</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-secondary rounded-full"></div>
                    <span className="text-text-secondary">Settings</span>
                  </div>
                </div>
              </div>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={moduleEngagementData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="time" 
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
                    />
                    <Area 
                      type="monotone" 
                      dataKey="analytics" 
                      stackId="1"
                      stroke="var(--color-primary)" 
                      fill="var(--color-primary)"
                      fillOpacity={0.6}
                      name="Analytics"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="dashboard" 
                      stackId="1"
                      stroke="var(--color-accent)" 
                      fill="var(--color-accent)"
                      fillOpacity={0.6}
                      name="Dashboard"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="reports" 
                      stackId="1"
                      stroke="var(--color-success)" 
                      fill="var(--color-success)"
                      fillOpacity={0.6}
                      name="Reports"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="settings" 
                      stackId="1"
                      stroke="var(--color-secondary)" 
                      fill="var(--color-secondary)"
                      fillOpacity={0.6}
                      name="Settings"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Alert Sidebar */}
          <div className="xl:col-span-4">
            <AlertSidebar />
          </div>
        </div>

        {/* Live Activity Heatmap */}
        <div className="mb-8">
          <LiveActivityHeatmap />
        </div>

        {/* Recent Activity Stream */}
        <div>
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default RealTimeOperationsDashboard;