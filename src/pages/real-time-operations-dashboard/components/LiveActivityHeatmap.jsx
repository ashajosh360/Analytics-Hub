import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';

const LiveActivityHeatmap = () => {
  const [heatmapData, setHeatmapData] = useState([]);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [selectedCells, setSelectedCells] = useState(new Set());

  const modules = ['Analytics', 'Dashboard', 'Reports', 'Settings', 'API', 'Integrations'];
  const timeSlots = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'];

  // Initialize heatmap data
  useEffect(() => {
    const generateHeatmapData = () => {
      const data = [];
      modules.forEach((module, moduleIndex) => {
        timeSlots.forEach((time, timeIndex) => {
          const intensity = Math.floor(Math.random() * 100);
          const activeUsers = Math.floor(Math.random() * 500 + 50);
          const avgSessionDuration = Math.floor(Math.random() * 300 + 60); // 1-5 minutes
          
          data.push({
            id: `${moduleIndex}-${timeIndex}`,
            module,
            time,
            intensity,
            activeUsers,
            avgSessionDuration,
            lastUpdated: new Date()
          });
        });
      });
      return data;
    };

    setHeatmapData(generateHeatmapData());

    // Update heatmap every 30 seconds
    const interval = setInterval(() => {
      setHeatmapData(prev => 
        prev.map(cell => ({
          ...cell,
          intensity: Math.max(0, Math.min(100, cell.intensity + Math.floor(Math.random() * 20 - 10))),
          activeUsers: Math.max(10, cell.activeUsers + Math.floor(Math.random() * 50 - 25)),
          avgSessionDuration: Math.max(30, cell.avgSessionDuration + Math.floor(Math.random() * 60 - 30)),
          lastUpdated: new Date()
        }))
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getIntensityColor = (intensity) => {
    if (intensity >= 80) return 'bg-success';
    if (intensity >= 60) return 'bg-accent';
    if (intensity >= 40) return 'bg-warning';
    if (intensity >= 20) return 'bg-error-300';
    return 'bg-secondary-200';
  };

  const getIntensityTextColor = (intensity) => {
    if (intensity >= 40) return 'text-white';
    return 'text-text-primary';
  };

  const handleCellClick = (cellId) => {
    const newSelected = new Set(selectedCells);
    if (newSelected.has(cellId)) {
      newSelected.delete(cellId);
    } else {
      newSelected.add(cellId);
    }
    setSelectedCells(newSelected);
  };

  const handleCellRightClick = (e, cell) => {
    e.preventDefault();
    // Simulate tagging functionality
    console.log('Tagged cell for customer success action:', cell);
  };

  const getCellData = (module, time) => {
    return heatmapData.find(cell => cell.module === module && cell.time === time);
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
            Live Module Usage Heatmap
          </h2>
          <p className="text-sm text-text-secondary">
            Real-time engagement intensity across product modules • Updates every 30 seconds
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-text-secondary">Intensity:</span>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-secondary-200 rounded"></div>
              <span className="text-xs text-text-secondary">Low</span>
              <div className="w-3 h-3 bg-warning rounded"></div>
              <span className="text-xs text-text-secondary">Medium</span>
              <div className="w-3 h-3 bg-success rounded"></div>
              <span className="text-xs text-text-secondary">High</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Header Row */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            <div className="p-3 text-sm font-medium text-text-secondary">Module</div>
            {timeSlots.map(time => (
              <div key={time} className="p-3 text-sm font-medium text-text-secondary text-center">
                {time}
              </div>
            ))}
          </div>

          {/* Data Rows */}
          {modules.map(module => (
            <div key={module} className="grid grid-cols-7 gap-2 mb-2">
              <div className="p-3 text-sm font-medium text-text-primary bg-secondary-50 rounded-lg flex items-center">
                <Icon name="Box" size={16} className="mr-2 text-secondary" />
                {module}
              </div>
              
              {timeSlots.map(time => {
                const cellData = getCellData(module, time);
                if (!cellData) return null;

                return (
                  <div
                    key={`${module}-${time}`}
                    className={`
                      relative p-3 rounded-lg cursor-pointer transition-all duration-150 hover:scale-105
                      ${getIntensityColor(cellData.intensity)}
                      ${getIntensityTextColor(cellData.intensity)}
                      ${selectedCells.has(cellData.id) ? 'ring-2 ring-primary ring-offset-2' : ''}
                    `}
                    onClick={() => handleCellClick(cellData.id)}
                    onContextMenu={(e) => handleCellRightClick(e, cellData)}
                    onMouseEnter={() => setHoveredCell(cellData)}
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    <div className="text-center">
                      <div className="text-lg font-bold">
                        {cellData.intensity}%
                      </div>
                      <div className="text-xs opacity-80">
                        {cellData.activeUsers} users
                      </div>
                    </div>

                    {selectedCells.has(cellData.id) && (
                      <div className="absolute top-1 right-1">
                        <Icon name="Tag" size={12} className="text-primary" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Hover Tooltip */}
      {hoveredCell && (
        <div className="fixed z-50 bg-surface border border-border rounded-lg shadow-elevation-2 p-4 pointer-events-none context-menu">
          <div className="text-sm font-medium text-text-primary mb-2">
            {hoveredCell.module} - {hoveredCell.time}
          </div>
          <div className="space-y-1 text-xs text-text-secondary">
            <div className="flex justify-between">
              <span>Engagement Intensity:</span>
              <span className="font-medium">{hoveredCell.intensity}%</span>
            </div>
            <div className="flex justify-between">
              <span>Active Users:</span>
              <span className="font-medium">{hoveredCell.activeUsers}</span>
            </div>
            <div className="flex justify-between">
              <span>Avg Session Duration:</span>
              <span className="font-medium">{Math.floor(hoveredCell.avgSessionDuration / 60)}m {hoveredCell.avgSessionDuration % 60}s</span>
            </div>
            <div className="flex justify-between">
              <span>Last Updated:</span>
              <span className="font-medium">{hoveredCell.lastUpdated.toLocaleTimeString()}</span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-border text-xs text-text-secondary">
            Right-click to tag for customer success action
          </div>
        </div>
      )}

      {/* Selected Cells Summary */}
      {selectedCells.size > 0 && (
        <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Tag" size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">
                {selectedCells.size} cell{selectedCells.size !== 1 ? 's' : ''} tagged for review
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => console.log('Export tagged cells')}
                className="text-xs bg-primary text-white px-3 py-1 rounded-lg hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback"
              >
                Export
              </button>
              <button
                onClick={() => setSelectedCells(new Set())}
                className="text-xs bg-secondary-100 text-text-primary px-3 py-1 rounded-lg hover:bg-secondary-200 transition-colors duration-150 focus-ring micro-feedback"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveActivityHeatmap;