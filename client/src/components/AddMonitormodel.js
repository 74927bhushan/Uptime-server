import { useState } from 'react';
import { X } from 'lucide-react';
import { getMonitorTypeOptions, getIntervalOptions, validateUrl } from '../utils/helper';

export default function AddMonitorModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    type: 'HTTP',
    interval: 60
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Monitor name is required';
    if (!formData.url.trim()) newErrors.url = 'URL is required';
    if (!validateUrl(formData.url, formData.type)) {
      newErrors.url = `Please enter a valid ${formData.type} URL`;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    
    try {
      await onSubmit(formData);
      setFormData({ name: '', url: '', type: 'HTTP', interval: 60 });
      onClose();
    } catch (error) {
      console.error('Error creating monitor:', error);
      setErrors({ submit: 'Failed to create monitor. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({ name: '', url: '', type: 'HTTP', interval: 60 });
      setErrors({});
      onClose();
    }
  };

  const getPlaceholder = (type) => {
    switch (type) {
      case 'HTTP': return 'https://example.com';
      case 'PORT': return 'example.com:80';
      case 'PING': return 'example.com or 192.168.1.1';
      default: return '';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Add New Monitor</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-500 rounded text-red-400 text-sm">
            {errors.submit}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Monitor Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className={`w-full bg-gray-700 border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 ${
                errors.name ? 'border-red-500' : 'border-gray-600'
              }`}
              placeholder="My Website"
              disabled={isSubmitting}
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Monitor Type *
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value, url: ''})}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              disabled={isSubmitting}
            >
              {getMonitorTypeOptions().map(option => (
                <option key={option.value} value={option.value}>
                  {option.label} - {option.description}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              URL or IP *
            </label>
            <input
              type="text"
              value={formData.url}
              onChange={(e) => setFormData({...formData, url: e.target.value})}
              className={`w-full bg-gray-700 border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 ${
                errors.url ? 'border-red-500' : 'border-gray-600'
              }`}
              placeholder={getPlaceholder(formData.type)}
              disabled={isSubmitting}
            />
            {errors.url && <p className="text-red-400 text-xs mt-1">{errors.url}</p>}
            <div className="text-xs text-gray-500 mt-1">
              {formData.type === 'HTTP' && 'Include http:// or https://'}
              {formData.type === 'PORT' && 'Format: hostname:port'}
              {formData.type === 'PING' && 'Domain name or IP address'}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Check Interval
            </label>
            <select
              value={formData.interval}
              onChange={(e) => setFormData({...formData, interval: Number(e.target.value)})}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              disabled={isSubmitting}
            >
              {getIntervalOptions().map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 text-gray-300 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting || !formData.name || !formData.url}
            >
              {isSubmitting ? 'Creating...' : 'Create Monitor'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}