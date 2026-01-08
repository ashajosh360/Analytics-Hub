import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from 'components/AppIcon';

const CohortRetentionChart = ({ data }) => {
  const [selectedCohort, setSelectedCohort] = useState(null);
  const [viewMode, setViewMode] = useState('chart');

  // Transform data for chart visualization
  const chartData = data.map(cohort => ({
    cohort: cohort.cohort,
    week0: cohort.week0,
    week1: cohort.week1,
    week2: cohort.week2,
    week3: cohort.week3,
    week4: cohort.week4,
    week8: cohort.week8,
    week12: cohort.week12
  }));

  // Transform data for heatmap visualization
  const heatmapData = data.map(cohort => {
    const weeks = ['week0', 'week1', 'week2', 'week3', 'week4', 'week8', 'week12'];
    return {
      cohort: cohort.cohort,
      retentionRates: weeks.map(week => ({
        week,
        value: cohort[week],
        percentage: cohort[week] ? Math.round((cohort[week] / cohort.week0) * 100) : null
      }))
    };
  });

  const getRetentionColor = (percentage) => {
    if (percentage === null) return 'bg-secondary-100 text-secondary-400';
    if (percentage >= 80) return 'bg-success text-success-900';
    if (percentage >= 60) return 'bg-success-200 text-success-800';
    if (percentage >= 40) return 'bg-warning-200 text-warning-800';
    if (percentage >= 20) return 'bg-warning text-warning-900';
    return 'bg-error text-error-900';
  };

  const weekLabels = {
    week0: 'Week 0',
    week1: 'Week 1',
    week2: 'Week 2',
    week3: 'Week 3',
    week4: 'Week 4',
    week8: 'Week 8',
    week12: 'Week 12'
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border rounded-lg shadow-elevation-2 p-3 context-menu">
          <p className="text-sm font-medium text-text-primary mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-text-secondary">
                {weekLabels[entry.dataKey]}: {entry.value}%
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-heading font-semibold text-text-primary">
            Cohort Retention Analysis
          </h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('chart')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus-ring ${
                viewMode === 'chart' ?'bg-primary text-white' :'bg-secondary-50 text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="TrendingUp" size={16} />
              <span>Chart</span>
            </button>
            <button
              onClick={() => setViewMode('heatmap')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus-ring ${
                viewMode === 'heatmap' ?'bg-primary text-white' :'bg-secondary-50 text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="Grid3X3" size={16} />
              <span>Heatmap</span>
            </button>
          </div>
        </div>

        <p className="text-sm text-text-secondary">
          Track user retention across different signup cohorts to identify patterns and optimize onboarding
        </p>
      </div>

      <div className="p-6">
        {viewMode === 'chart' ? (
          <div className="space-y-6">
            {/* Chart View */}
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="cohort" 
                    stroke="var(--color-text-secondary)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-text-secondary)"
                    fontSize={12}
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="week1"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                    name="Week 1"
                  />
                  <Line
                    type="monotone"
                    dataKey="week2"
                    stroke="var(--color-accent)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                    name="Week 2"
                  />
                  <Line
                    type="monotone"
                    dataKey="week4"
                    stroke="var(--color-success)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
                    name="Week 4"
                  />
                  <Line
                    type="monotone"
                    dataKey="week8"
                    stroke="var(--color-warning)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 4 }}
                    name="Week 8"
                  />
                  <Line
                    type="monotone"
                    dataKey="week12"
                    stroke="var(--color-error)"
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-error)', strokeWidth: 2, r: 4 }}
                    name="Week 12"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { key: 'week1', color: 'var(--color-primary)', label: 'Week 1' },
                { key: 'week2', color: 'var(--color-accent)', label: 'Week 2' },
                { key: 'week4', color: 'var(--color-success)', label: 'Week 4' },
                { key: 'week8', color: 'var(--color-warning)', label: 'Week 8' },
                { key: 'week12', color: 'var(--color-error)', label: 'Week 12' }
              ].map(item => (
                <div key={item.key} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text-secondary">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Heatmap View */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3 text-sm font-medium text-text-primary">
                      Cohort
                    </th>
                    {Object.entries(weekLabels).map(([key, label]) => (
                      <th key={key} className="text-center p-3 text-sm font-medium text-text-primary min-w-20">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heatmapData.map((cohort, index) => (
                    <tr
                      key={cohort.cohort}
                      className={`border-b border-border hover:bg-secondary-50 transition-colors duration-150 cursor-pointer ${
                        selectedCohort === cohort.cohort ? 'bg-primary-50' : ''
                      }`}
                      onClick={() => setSelectedCohort(selectedCohort === cohort.cohort ? null : cohort.cohort)}
                    >
                      <td className="p-3">
                        <div className="font-medium text-text-primary">{cohort.cohort}</div>
                      </td>
                      {cohort.retentionRates.map((rate, rateIndex) => (
                        <td key={rateIndex} className="p-2 text-center">
                          <div
                            className={`w-16 h-12 mx-auto rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all duration-150 hover:scale-105 ${getRetentionColor(rate.percentage)}`}
                          >
                            {rate.value !== null ? (
                              <>
                                <span>{rate.percentage}%</span>
                                <span className="text-xs opacity-75">({rate.value})</span>
                              </>
                            ) : (
                              <span>-</span>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Heatmap Legend */}
            <div className="flex items-center justify-center space-x-4 text-sm">
              <span className="text-text-secondary">Retention Rate:</span>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-error rounded"></div>
                <span className="text-text-secondary">&lt;20%</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-warning rounded"></div>
                <span className="text-text-secondary">20-40%</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-warning-200 rounded"></div>
                <span className="text-text-secondary">40-60%</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-success-200 rounded"></div>
                <span className="text-text-secondary">60-80%</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-success rounded"></div>
                <span className="text-text-secondary">&gt;80%</span>
              </div>
            </div>
          </div>
        )}

        {/* Insights */}
        <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
          <h4 className="text-sm font-medium text-text-primary mb-2">Key Insights</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Best Performing Cohort:</span>
              <div className="font-medium text-text-primary">Feb 2024 (48% at Week 8)</div>
            </div>
            <div>
              <span className="text-text-secondary">Average Week 4 Retention:</span>
              <div className="font-medium text-text-primary">62%</div>
            </div>
            <div>
              <span className="text-text-secondary">Retention Drop (Week 1-4):</span>
              <div className="font-medium text-text-primary">-25% average</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CohortRetentionChart;