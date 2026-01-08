import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from 'components/AppIcon';

const EngagementTrendChart = ({ timeRange }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Mock data for DAU/MAU trends
  const generateTrendData = () => {
    const baseData = {
      '30d': [
        { date: 'Oct 1', dau: 12500, mau: 28000, ratio: 44.6 },
        { date: 'Oct 5', dau: 13200, mau: 29500, ratio: 44.7 },
        { date: 'Oct 10', dau: 12800, mau: 30200, ratio: 42.4 },
        { date: 'Oct 15', dau: 13500, mau: 31000, ratio: 43.5 },
        { date: 'Oct 20', dau: 14200, mau: 32500, ratio: 43.7 },
        { date: 'Oct 25', dau: 13800, mau: 32800, ratio: 42.1 },
        { date: 'Oct 30', dau: 14500, mau: 34200, ratio: 42.4 }
      ],
      'quarter': [
        { date: 'Aug', dau: 11800, mau: 26500, ratio: 44.5 },
        { date: 'Sep', dau: 12900, mau: 29800, ratio: 43.3 },
        { date: 'Oct', dau: 13600, mau: 31200, ratio: 43.6 }
      ],
      'year': [
        { date: 'Q1', dau: 10200, mau: 24000, ratio: 42.5 },
        { date: 'Q2', dau: 11500, mau: 26800, ratio: 42.9 },
        { date: 'Q3', dau: 12800, mau: 29500, ratio: 43.4 },
        { date: 'Q4', dau: 13600, mau: 31200, ratio: 43.6 }
      ]
    };
    return baseData[timeRange] || baseData['30d'];
  };

  const data = generateTrendData();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-4 shadow-elevation context-menu">
          <p className="text-sm font-medium text-text-primary mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between space-x-4">
              <span className="text-xs text-text-secondary">DAU:</span>
              <span className="text-sm font-medium text-text-primary">
                {data.dau.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-xs text-text-secondary">MAU:</span>
              <span className="text-sm font-medium text-text-primary">
                {data.mau.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-xs text-text-secondary">Ratio:</span>
              <span className="text-sm font-medium text-primary">
                {data.ratio}%
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-1">
            DAU/MAU Engagement Trends
          </h3>
          <p className="text-sm text-text-secondary">
            Daily to Monthly Active User ratio over time
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-xs text-text-secondary">DAU/MAU Ratio</span>
          </div>
          <Icon name="TrendingUp" size={16} className="text-success" />
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-text-secondary)"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="var(--color-text-secondary)"
              fontSize={12}
              tickLine={false}
              domain={['dataMin - 2', 'dataMax + 2']}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="ratio"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
              onMouseEnter={(data, index) => setHoveredPoint(index)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
        <span>Hover over data points for detailed metrics</span>
        <span>Updated every 15 minutes</span>
      </div>
    </div>
  );
};

export default EngagementTrendChart;