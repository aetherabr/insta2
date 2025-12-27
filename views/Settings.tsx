import React, { useState, useCallback } from 'react';
import {
  Save,
  RefreshCw,
  Trash2,
  Plus,
  Pencil,
  Cloud,
  Zap,
  X,
  Server,
  Lock,
} from 'lucide-react';
import { MOCK_APIS } from '../constants';
import { ApiConfig } from '../types';
import { useTheme } from '../contexts/ThemeContext';

export const Settings: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState<'API' | 'STORAGE'>('API');
  const [apis, setApis] = useState<ApiConfig[]>(MOCK_APIS);
  const [testingConnection, setTestingConnection] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<'STORY' | 'POST' | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    endpoint: '',
    apiKey: '',
    timeout: '5000',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to remove this API configuration?')) {
      setApis(prev => prev.filter(api => api.id !== id));
    }
  }, []);

  const handleAddApi = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.endpoint) {
      alert('Please fill in all required fields');
      return;
    }

    if (!modalCategory) {
      alert('Please select a content type');
      return;
    }

    const newApi: ApiConfig = {
      id: Date.now().toString(),
      name: formData.name,
      endpoint: formData.endpoint,
      category: modalCategory,
      priority: apis.filter(a => a.category === modalCategory).length + 1,
      status: 'ONLINE',
      successRate: 100,
      totalRequests: 0,
      isFallback: false,
    };

    setApis(prev => [...prev, newApi]);
    setIsModalOpen(false);
    setModalCategory(null);
    setFormData({
      name: '',
      endpoint: '',
      apiKey: '',
      timeout: '5000',
    });
  };

  const getApisByCategory = (category: 'STORY' | 'POST') => apis.filter(a => a.category === category);

  const handleTestConnection = () => {
    setTestingConnection(true);
    setTimeout(() => setTestingConnection(false), 2000);
  };

  const openModalForCategory = (category: 'STORY' | 'POST' | null) => {
    setModalCategory(category);
    setIsModalOpen(true);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-all">
          <div className={`rounded-2xl border w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden flex flex-col max-h-[90vh] ${
            isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200'
          }`}>
            {/* Modal Header */}
            <div className={`flex justify-between items-center px-8 py-6 ${
              isDark ? 'border-b border-dark-700 bg-dark-800' : 'border-b border-gray-200 bg-white'
            }`}>
              <div>
                <h2 className={`text-xl font-bold tracking-tight flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <Server className="w-5 h-5 text-brand-yellow" />
                  Add New API Provider
                </h2>
                <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Configure a new scraping provider for content extraction.</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className={`transition-colors p-2 rounded-lg ${
                  isDark ? 'text-gray-500 hover:text-white hover:bg-dark-700' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <div className="overflow-y-auto flex-1">
              <form onSubmit={handleAddApi} className="p-8 space-y-6">
                {/* Category Selection */}
                <div className="space-y-3">
                  <h3 className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Content Type</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setModalCategory('STORY')}
                      className={`p-4 rounded-lg border-2 transition-all text-center ${
                        modalCategory === 'STORY'
                          ? 'bg-brand-yellow/10 border-brand-yellow'
                          : isDark 
                            ? 'bg-dark-900 border-dark-700 hover:border-dark-600' 
                            : 'bg-gray-50 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <p className={`font-bold text-sm ${modalCategory === 'STORY' ? 'text-brand-yellow' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Stories
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Ephemeral content</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalCategory('POST')}
                      className={`p-4 rounded-lg border-2 transition-all text-center ${
                        modalCategory === 'POST'
                          ? 'bg-brand-yellow/10 border-brand-yellow'
                          : isDark 
                            ? 'bg-dark-900 border-dark-700 hover:border-dark-600' 
                            : 'bg-gray-50 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <p className={`font-bold text-sm ${modalCategory === 'POST' ? 'text-brand-yellow' : isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        Posts
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Feed content & Reels</p>
                    </button>
                  </div>
                </div>

                <div className={`h-px ${isDark ? 'bg-dark-700' : 'bg-gray-200'}`} />

                {/* API Details */}
                <div className="space-y-4">
                  <h3 className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Provider Information</h3>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      API Provider Name <span className="text-brand-yellow">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. InstaGraph Pro, RapidAPI Scraper"
                      className={`w-full border rounded-lg px-4 py-2.5 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                        isDark 
                          ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                          : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Base Endpoint URL <span className="text-brand-yellow">*</span>
                    </label>
                    <input
                      type="url"
                      name="endpoint"
                      value={formData.endpoint}
                      onChange={handleInputChange}
                      placeholder="https://api.example.com/v1"
                      className={`w-full border rounded-lg px-4 py-2.5 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                        isDark 
                          ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                          : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      API Key / Token
                    </label>
                    <div className="relative">
                      <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <input
                        type="password"
                        name="apiKey"
                        value={formData.apiKey}
                        onChange={handleInputChange}
                        placeholder="Your API key (optional for public endpoints)"
                        className={`w-full border rounded-lg pl-10 pr-4 py-2.5 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                          isDark 
                            ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                            : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Request Timeout (ms)
                    </label>
                    <input
                      type="number"
                      name="timeout"
                      value={formData.timeout}
                      onChange={handleInputChange}
                      placeholder="5000"
                      min="1000"
                      max="60000"
                      className={`w-full border rounded-lg px-4 py-2.5 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                        isDark 
                          ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                          : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                      }`}
                    />
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>How long to wait for response before timeout</p>
                  </div>
                </div>

                {/* Form Actions */}
                <div className={`pt-6 flex justify-end gap-3 ${isDark ? 'border-t border-dark-700' : 'border-t border-gray-200'}`}>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className={`px-5 py-2.5 rounded-lg border font-medium text-sm transition-colors ${
                      isDark 
                        ? 'border-dark-600 text-gray-300 hover:text-white hover:bg-dark-700' 
                        : 'border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-brand-yellow text-dark-900 font-bold hover:bg-[#eebb20] transition-colors flex items-center gap-2 text-sm"
                  >
                    <Plus className="w-4 h-4" /> Create Provider
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className={`flex gap-4 sm:gap-8 overflow-x-auto ${isDark ? 'border-b border-dark-700' : 'border-b border-gray-200'}`}>
        <button
          onClick={() => setActiveTab('API')}
          className={`pb-4 text-sm font-medium transition-colors relative ${
            activeTab === 'API' ? 'text-brand-yellow' : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            API Integrations
          </div>
          {activeTab === 'API' && <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-brand-yellow"></span>}
        </button>
        <button
          onClick={() => setActiveTab('STORAGE')}
          className={`pb-4 text-sm font-medium transition-colors relative ${
            activeTab === 'STORAGE' ? 'text-brand-yellow' : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4" />
            Storage Configuration
          </div>
          {activeTab === 'STORAGE' && <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-brand-yellow"></span>}
        </button>
      </div>

      {/* API Tab */}
      {activeTab === 'API' && (
        <div className="space-y-8 max-w-6xl">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>API Providers</h2>
              <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Manage extraction providers with fallback strategy</p>
            </div>
            <button className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors border font-medium ${
              isDark 
                ? 'bg-dark-700 hover:bg-dark-600 text-white border-dark-600' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
            }`}>
              <RefreshCw className="w-4 h-4" /> Test All
            </button>
          </div>

          {/* Stories APIs */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-900'}`}>Story Extraction</h3>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>({getApisByCategory('STORY').length} providers)</span>
            </div>

            <div className={`border rounded-xl overflow-hidden ${isDark ? 'border-dark-700' : 'border-gray-200 shadow-sm'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className={`${isDark ? 'bg-dark-800/50 border-b border-dark-700' : 'bg-gray-50 border-b border-gray-200'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Provider</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Priority</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Status</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Success Rate</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Total Extracted</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDark ? 'divide-dark-800' : 'divide-gray-100'}`}>
                    {getApisByCategory('STORY').map((api, idx) => (
                      <tr key={api.id} className={`transition-colors ${isDark ? 'bg-dark-900 hover:bg-dark-800/50' : 'bg-white hover:bg-gray-50'}`}>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{api.name}</p>
                          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{api.endpoint}</p>
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          {idx === 0 ? (
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${isDark ? 'bg-dark-700/80 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                              Primary
                            </span>
                          ) : (
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${isDark ? 'bg-dark-700/80 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                              Fallback
                            </span>
                          )}
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[9px] font-bold uppercase tracking-wide bg-green-500/10 border-green-500/40 text-green-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                            Online
                          </div>
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{api.successRate}%</p>
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{api.totalRequests.toLocaleString()}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className={`p-2 rounded transition-colors ${
                              isDark ? 'text-gray-400 hover:text-white hover:bg-dark-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                            }`}>
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(api.id)}
                              className={`p-2 rounded transition-colors ${
                                isDark ? 'text-gray-400 hover:text-red-400 hover:bg-red-500/10' : 'text-gray-500 hover:text-red-600 hover:bg-red-50'
                              }`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              onClick={() => openModalForCategory('STORY')}
              className={`w-full py-3 border border-dashed rounded-lg transition-all flex items-center justify-center gap-2 text-sm font-medium ${
                isDark 
                  ? 'border-dark-600 text-gray-500 hover:text-brand-yellow hover:border-brand-yellow hover:bg-brand-yellow/5' 
                  : 'border-gray-300 text-gray-500 hover:text-amber-600 hover:border-amber-500 hover:bg-amber-50'
              }`}
            >
              <Plus className="w-4 h-4" /> Add Story Provider
            </button>
          </div>

          {/* Posts APIs */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-900'}`}>Post Extraction</h3>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>({getApisByCategory('POST').length} providers)</span>
            </div>

            <div className={`border rounded-xl overflow-hidden ${isDark ? 'border-dark-700' : 'border-gray-200 shadow-sm'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className={`${isDark ? 'bg-dark-800/50 border-b border-dark-700' : 'bg-gray-50 border-b border-gray-200'}`}>
                    <tr>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Provider</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Priority</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Status</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Success Rate</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'}`}>Total Extracted</th>
                      <th className={`px-6 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDark ? 'divide-dark-800' : 'divide-gray-100'}`}>
                    {getApisByCategory('POST').map((api, idx) => (
                      <tr key={api.id} className={`transition-colors ${isDark ? 'bg-dark-900 hover:bg-dark-800/50' : 'bg-white hover:bg-gray-50'}`}>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{api.name}</p>
                          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{api.endpoint}</p>
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          {idx === 0 ? (
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${isDark ? 'bg-dark-700/80 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                              Primary
                            </span>
                          ) : (
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${isDark ? 'bg-dark-700/80 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                              Fallback
                            </span>
                          )}
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          {api.status === 'ONLINE' ? (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[9px] font-bold uppercase tracking-wide bg-green-500/10 border-green-500/40 text-green-400">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                              Online
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[9px] font-bold uppercase tracking-wide bg-orange-500/10 border-orange-500/40 text-orange-400">
                              <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                              Degraded
                            </div>
                          )}
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{api.successRate}%</p>
                        </td>
                        <td className={`px-6 py-4 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'}`}>
                          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{api.totalRequests.toLocaleString()}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className={`p-2 rounded transition-colors ${
                              isDark ? 'text-gray-400 hover:text-white hover:bg-dark-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                            }`}>
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(api.id)}
                              className={`p-2 rounded transition-colors ${
                                isDark ? 'text-gray-400 hover:text-red-400 hover:bg-red-500/10' : 'text-gray-500 hover:text-red-600 hover:bg-red-50'
                              }`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              onClick={() => openModalForCategory('POST')}
              className={`w-full py-3 border border-dashed rounded-lg transition-all flex items-center justify-center gap-2 text-sm font-medium ${
                isDark 
                  ? 'border-dark-600 text-gray-500 hover:text-brand-yellow hover:border-brand-yellow hover:bg-brand-yellow/5' 
                  : 'border-gray-300 text-gray-500 hover:text-amber-600 hover:border-amber-500 hover:bg-amber-50'
              }`}
            >
              <Plus className="w-4 h-4" /> Add Post Provider
            </button>
          </div>
        </div>
      )}

      {/* Storage Tab */}
      {activeTab === 'STORAGE' && (
        <div className="max-w-3xl space-y-8">
          {/* Header */}
          <div>
            <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Cloud Storage</h2>
            <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Configure S3-compatible storage for media assets</p>
          </div>

          {/* Storage Form */}
          <div className={`border rounded-2xl p-8 space-y-6 ${
            isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200 shadow-sm'
          }`}>
            <form className="space-y-6">
              {/* Provider & Bucket */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Provider</label>
                  <select className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all appearance-none cursor-pointer text-sm ${
                    isDark 
                      ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow' 
                      : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow'
                  }`}>
                    <option>Cloudflare R2</option>
                    <option>AWS S3</option>
                    <option>MinIO</option>
                    <option>Google Cloud Storage</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Bucket Name</label>
                  <input
                    type="text"
                    defaultValue="instagram-tracker-media"
                    className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                      isDark 
                        ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                    }`}
                  />
                </div>
              </div>

              {/* Endpoint & Region */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Endpoint URL</label>
                  <input
                    type="text"
                    defaultValue="https://xxxxxxxx.r2.cloudflarestorage.com"
                    className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                      isDark 
                        ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Region</label>
                  <input
                    type="text"
                    defaultValue="auto"
                    className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                      isDark 
                        ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                    }`}
                  />
                </div>
              </div>

              {/* Credentials */}
              <div className={`space-y-4 pt-4 ${isDark ? 'border-t border-dark-700' : 'border-t border-gray-200'}`}>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Access Key ID</label>
                  <input
                    type="password"
                    defaultValue="••••••••••••••••••••"
                    className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm tracking-widest ${
                      isDark 
                        ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Secret Access Key</label>
                  <input
                    type="password"
                    defaultValue="••••••••••••••••••••••••••••••••••••••••"
                    className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm tracking-widest ${
                      isDark 
                        ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow'
                    }`}
                  />
                </div>
              </div>

              {/* Public URL */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Public Base URL</label>
                <input
                  type="text"
                  defaultValue="https://cdn.instagram-tracker.com"
                  className={`w-full border rounded-lg p-3 focus:ring-1 focus:ring-brand-yellow outline-none transition-all text-sm ${
                    isDark 
                      ? 'bg-dark-900 border-dark-700 text-white focus:border-brand-yellow placeholder-gray-600' 
                      : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-brand-yellow placeholder-gray-400'
                  }`}
                />
              </div>

              {/* Actions */}
              <div className={`flex justify-end gap-3 pt-6 ${isDark ? 'border-t border-dark-700' : 'border-t border-gray-200'}`}>
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={testingConnection}
                  className={`px-4 py-2.5 rounded-lg border font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors ${
                    isDark 
                      ? 'border-dark-600 text-gray-300 hover:text-white hover:bg-dark-700' 
                      : 'border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <RefreshCw className={`w-4 h-4 ${testingConnection ? 'animate-spin' : ''}`} />
                  {testingConnection ? 'Testing...' : 'Test Connection'}
                </button>
                <button className="px-4 py-2.5 rounded-lg bg-brand-yellow text-dark-900 font-bold hover:bg-[#eebb20] transition-colors flex items-center gap-2 text-sm">
                  <Save className="w-4 h-4" /> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
