import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Calendar, Download, Activity, Users, AlertTriangle, HardDrive, RefreshCw } from 'lucide-react';
import { StatCard, StorageStatCard } from '../components/StatCard';
import { MOCK_LOGS, CHART_DATA } from '../constants';
import { useTheme } from '../contexts/ThemeContext';

export const Dashboard: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const [period, setPeriod] = useState<'today' | 'yesterday' | '7days' | 'custom'>('7days');
  const [contentType, setContentType] = useState<'all' | 'stories' | 'posts'>('all');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customDateStart, setCustomDateStart] = useState('');
  const [customDateEnd, setCustomDateEnd] = useState('');

  const topProfiles = [
    { username: 'marketing_guru', extracted: 1247 },
    { username: 'tech_insider', extracted: 892 },
    { username: 'lifestyle_daily', extracted: 756 },
    { username: 'news_update', extracted: 634 },
    { username: 'brand_official', extracted: 521 },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
      {/* Header with Selectors */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Dashboard Overview</h1>
            <button className={`p-1.5 rounded-lg transition-colors ${
              isDark 
                ? 'text-gray-500 hover:text-brand-yellow hover:bg-dark-700' 
                : 'text-gray-400 hover:text-amber-600 hover:bg-gray-100'
            }`}>
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
          <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Real-time extraction metrics and performance</p>
        </div>

        {/* Selectors */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 overflow-x-auto lg:justify-end">
          {/* Period Selector */}
          <div className={`flex items-center rounded-lg p-1 flex-shrink-0 ${
            isDark ? 'bg-dark-800 border border-dark-700' : 'bg-gray-100 border border-gray-200'
          }`}>
            <button
              onClick={() => setPeriod('today')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                period === 'today' 
                  ? 'bg-brand-yellow text-dark-900' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setPeriod('yesterday')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                period === 'yesterday' 
                  ? 'bg-brand-yellow text-dark-900' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yesterday
            </button>
            <button
              onClick={() => setPeriod('7days')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                period === '7days' 
                  ? 'bg-brand-yellow text-dark-900' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setShowDatePicker(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                period === 'custom' 
                  ? 'bg-brand-yellow text-dark-900' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calendar className="w-3 h-3" />
              {period === 'custom' && customDateStart && customDateEnd 
                ? <>
                    <span className="font-semibold">{customDateStart.split('-').reverse().join('/')}</span>
                    <span className="mx-1">→</span>
                    <span className="font-semibold">{customDateEnd.split('-').reverse().join('/')}</span>
                  </>
                : 'Custom'}
            </button>
          </div>

          {/* Content Type Selector */}
          <div className={`flex items-center rounded-lg p-1 flex-shrink-0 ${
            isDark ? 'bg-dark-800 border border-dark-700' : 'bg-gray-100 border border-gray-200'
          }`}>
            <button
              onClick={() => setContentType('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                contentType === 'all' 
                  ? 'bg-blue-500 text-white' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setContentType('stories')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                contentType === 'stories' 
                  ? 'bg-blue-500 text-white' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Stories
            </button>
            <button
              onClick={() => setContentType('posts')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                contentType === 'posts' 
                  ? 'bg-blue-500 text-white' 
                  : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Posts
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid - 5 cards in a row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
        <StatCard 
          label="Total Extracted" 
          value="45.2k" 
          icon={Download}
        />
        <StatCard 
          label="API Success Rate" 
          value="98.2%" 
          icon={Activity}
        />
        <StatCard 
          label="Active Profiles" 
          value="128" 
          icon={Users}
        />
        <StatCard 
          label="Failed Extractions" 
          value="24" 
          icon={AlertTriangle}
        />
        <StorageStatCard 
          label="Storage Used" 
          value="847 GB"
          total="5 TB"
          icon={HardDrive}
        />
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Large Chart */}
        <div className={`lg:col-span-2 p-4 sm:p-6 rounded-xl border backdrop-blur-md ${
          isDark ? 'bg-dark-800/50 border-dark-700' : 'bg-white/80 border-gray-200 shadow-sm'
        }`}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mb-4 sm:mb-6">
            <div>
              <h3 className={`text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Extraction Volume</h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Content extracted over time</p>
            </div>
            <div className="flex gap-4">
              <span className={`flex items-center text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <div className="w-2 h-2 rounded-full bg-brand-yellow mr-2"></div> Stories
              </span>
              <span className={`flex items-center text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div> Posts
              </span>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorStories" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffcd38" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ffcd38" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPosts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#27272a' : '#e5e7eb'} vertical={false} />
                <XAxis dataKey="name" stroke={isDark ? '#71717a' : '#9ca3af'} axisLine={false} tickLine={false} tick={{fontSize: 11}} dy={10} />
                <YAxis stroke={isDark ? '#71717a' : '#9ca3af'} axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDark ? '#18181b' : '#ffffff', 
                    borderColor: isDark ? '#27272a' : '#e5e7eb', 
                    color: isDark ? '#fff' : '#111827', 
                    borderRadius: '8px', 
                    fontSize: '12px',
                    boxShadow: isDark ? 'none' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                  itemStyle={{ color: isDark ? '#fff' : '#111827' }}
                />
                <Area type="monotone" dataKey="stories" stroke="#ffcd38" strokeWidth={2} fillOpacity={1} fill="url(#colorStories)" />
                <Area type="monotone" dataKey="posts" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorPosts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Profiles */}
        <div className={`p-4 sm:p-6 rounded-xl border backdrop-blur-md ${
          isDark ? 'bg-dark-800/50 border-dark-700' : 'bg-white/80 border-gray-200 shadow-sm'
        }`}>
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className={`text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Top Profiles</h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>By extraction volume</p>
            </div>
            <button className="text-xs text-brand-yellow hover:text-amber-600 transition-colors font-medium">View All</button>
          </div>
          <div className={`divide-y ${isDark ? 'divide-dark-700' : 'divide-gray-200'}`}>
            {topProfiles.map((profile, idx) => (
              <div key={profile.username} className={`flex items-center gap-3 py-3.5 transition-colors ${
                isDark 
                  ? 'hover:bg-dark-700/30' 
                  : 'hover:bg-gray-50'
              }`}>
                <span className={`text-sm font-bold w-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{idx + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm truncate ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>@{profile.username}</p>
                </div>
                <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{profile.extracted.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Error Distribution & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Error Distribution */}
        <div className={`p-4 sm:p-6 rounded-xl border backdrop-blur-md ${
          isDark ? 'bg-dark-800/50 border-dark-700' : 'bg-white/80 border-gray-200 shadow-sm'
        }`}>
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className={`text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Error Distribution</h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Last 7 days breakdown</p>
            </div>
          </div>
          <div className="h-32 w-full mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#27272a' : '#e5e7eb'} vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip 
                  cursor={{fill: isDark ? '#27272a' : '#f3f4f6'}} 
                  contentStyle={{ 
                    backgroundColor: isDark ? '#18181b' : '#ffffff', 
                    borderColor: isDark ? '#27272a' : '#e5e7eb', 
                    borderRadius: '8px', 
                    color: isDark ? 'white' : '#111827', 
                    fontSize: '12px' 
                  }} 
                />
                <Bar dataKey="errors" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            <div className={`flex justify-between items-center p-2.5 rounded-lg border transition-colors ${
              isDark ? 'border-dark-700 hover:border-dark-600' : 'border-gray-200 hover:border-gray-300'
            }`}>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Rate Limit</span>
              <span className="text-xs font-bold text-red-400">12 events</span>
            </div>
            <div className={`flex justify-between items-center p-2.5 rounded-lg border transition-colors ${
              isDark ? 'border-dark-700 hover:border-dark-600' : 'border-gray-200 hover:border-gray-300'
            }`}>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Timeout</span>
              <span className="text-xs font-bold text-orange-400">8 events</span>
            </div>
            <div className={`flex justify-between items-center p-2.5 rounded-lg border transition-colors ${
              isDark ? 'border-dark-700 hover:border-dark-600' : 'border-gray-200 hover:border-gray-300'
            }`}>
              <span className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>API Down</span>
              <span className="text-xs font-bold text-yellow-500">4 events</span>
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className={`lg:col-span-2 border rounded-xl overflow-hidden backdrop-blur-md ${
          isDark ? 'bg-dark-800/50 border-dark-700' : 'bg-white/80 border-gray-200 shadow-sm'
        }`}>
          <div className={`p-4 flex justify-between items-center ${
            isDark ? 'border-b border-dark-700' : 'border-b border-gray-200'
          }`}>
            <div>
              <h3 className={`text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Live Activity</h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Real-time extraction log</p>
            </div>
            <button className="text-xs text-brand-yellow hover:text-amber-600 transition-colors font-medium">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className={`${isDark ? 'bg-dark-900/50 border-b border-dark-700' : 'bg-gray-50 border-b border-gray-200'}`}>
                <tr>
                  <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Time</th>
                  <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Profile</th>
                  <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Action</th>
                  <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Status</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDark ? 'divide-dark-700' : 'divide-gray-200'}`}>
                {MOCK_LOGS.slice(0, 5).map((log) => (
                  <tr key={log.id} className={`transition-colors ${isDark ? 'hover:bg-dark-700/30' : 'hover:bg-gray-50'}`}>
                    <td className={`px-4 py-3 text-sm whitespace-nowrap ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{log.timestamp}</td>
                    <td className={`px-4 py-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>@{log.profile}</td>
                    <td className={`px-4 py-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{log.action}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        log.status === 'SUCCESS' ? 'bg-green-500/10 text-green-500' :
                        log.status === 'FAILURE' ? 'bg-red-500/10 text-red-500' :
                        'bg-orange-500/10 text-orange-500'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Custom Date Picker Modal */}
      {showDatePicker && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className={`border rounded-xl p-6 w-full max-w-sm ${
            isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200 shadow-xl'
          }`}>
            <div className="flex justify-between items-center mb-5">
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Custom Date Range</h3>
              <button 
                onClick={() => setShowDatePicker(false)}
                className={`transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-xs font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Quick Select</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'This Week', days: 7, isWeek: true },
                    { label: 'This Month', days: 30, isMonth: true },
                    { label: '60 Days', days: 60 },
                  ].map((preset) => {
                    const today = new Date();
                    let start: Date;
                    if (preset.isWeek) {
                      const dayOfWeek = today.getDay();
                      start = new Date(today);
                      start.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
                    } else if (preset.isMonth) {
                      start = new Date(today.getFullYear(), today.getMonth(), 1);
                    } else {
                      start = new Date(today);
                      start.setDate(today.getDate() - preset.days);
                    }
                    const startStr = start.toISOString().split('T')[0];
                    const endStr = today.toISOString().split('T')[0];
                    return (
                      <button
                        key={preset.label}
                        onClick={() => {
                          setCustomDateStart(startStr);
                          setCustomDateEnd(endStr);
                        }}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                          customDateStart === startStr && customDateEnd === endStr
                            ? 'bg-brand-yellow text-dark-900 border-brand-yellow'
                            : isDark 
                              ? 'border-dark-600 text-gray-300 hover:border-brand-yellow hover:text-white' 
                              : 'border-gray-300 text-gray-600 hover:border-amber-500 hover:text-gray-900'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className={`border-t pt-4 ${isDark ? 'border-dark-700' : 'border-gray-200'}`}>
                <label className={`block text-xs font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Custom Range</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-[10px] mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Start</label>
                    <input
                      type="date"
                      value={customDateStart}
                      onChange={(e) => setCustomDateStart(e.target.value)}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:border-transparent ${
                        isDark 
                          ? 'bg-dark-900 border-dark-700 text-white' 
                          : 'bg-gray-50 border-gray-300 text-gray-900'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-[10px] mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>End</label>
                    <input
                      type="date"
                      value={customDateEnd}
                      onChange={(e) => setCustomDateEnd(e.target.value)}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:border-transparent ${
                        isDark 
                          ? 'bg-dark-900 border-dark-700 text-white' 
                          : 'bg-gray-50 border-gray-300 text-gray-900'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDatePicker(false)}
                className={`flex-1 px-4 py-2.5 text-sm font-medium border rounded-lg transition-colors ${
                  isDark 
                    ? 'text-gray-400 bg-dark-900 border-dark-700 hover:text-white hover:border-dark-600' 
                    : 'text-gray-600 bg-gray-100 border-gray-300 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setPeriod('custom');
                  setShowDatePicker(false);
                }}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-dark-900 bg-brand-yellow rounded-lg hover:bg-brand-yellow/90 transition-colors"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
