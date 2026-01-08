import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const BookmarkModal = ({ isOpen, onClose, onSave }) => {
  const [configName, setConfigName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (configName.trim()) {
      onSave(configName.trim());
      setConfigName('');
      setDescription('');
    }
  };

  const handleClose = () => {
    setConfigName('');
    setDescription('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-surface border border-border rounded-lg shadow-elevation-2 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-heading font-semibold text-text-primary">
            Save Analysis Configuration
          </h2>
          <button
            onClick={handleClose}
            className="text-text-secondary hover:text-text-primary transition-colors duration-150 focus-ring rounded p-1"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="configName" className="block text-sm font-medium text-text-primary mb-2">
                Configuration Name *
              </label>
              <input
                id="configName"
                type="text"
                value={configName}
                onChange={(e) => setConfigName(e.target.value)}
                placeholder="e.g., Q1 Power User Analysis"
                className="w-full px-4 py-2 border border-border rounded-lg text-text-primary bg-background focus-ring"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-text-primary mb-2">
                Description (Optional)
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of this analysis configuration..."
                rows={3}
                className="w-full px-4 py-2 border border-border rounded-lg text-text-primary bg-background focus-ring resize-none"
              />
            </div>

            <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Info" size={16} color="var(--color-secondary)" className="mt-0.5" />
                <div className="text-sm text-text-secondary">
                  <p className="font-medium mb-1">What will be saved:</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Current filter settings</li>
                    <li>• Active visualization tab</li>
                    <li>• Date range selection</li>
                    <li>• Module selections</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors duration-150 focus-ring rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!configName.trim()}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-150 focus-ring micro-feedback disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="Bookmark" size={16} />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookmarkModal;