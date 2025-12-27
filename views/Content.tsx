import React, { useState } from 'react';
import { Download, Calendar, Database, CheckCircle, AlertTriangle, ArrowUpDown, Pencil, Trash2, Eye, User, Zap, ChevronDown, Layers, Activity, LayoutGrid, List, Clock, Hash, RefreshCw } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { MOCK_EXTRACTION_HISTORY } from '../constants';
import { useTheme } from '../contexts/ThemeContext';

export const Content: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [period, setPeriod] = useState<'Today' | 'Yesterday' | '7 Days' | 'Custom'>('Today');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [profileFilter, setProfileFilter] = useState('All');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customDateStart, setCustomDateStart] = useState('');
  const [customDateEnd, setCustomDateEnd] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'gallery'>('gallery');

  const uniqueProfiles = [...new Set(MOCK_EXTRACTION_HISTORY.map(item => item.profile))];

  const formatDate = (dateStr: string) => {
    const [datePart, timePart] = dateStr.split(' ');
    const [year, month, day] = datePart.split('-');
    return `${day}/${month}/${year.slice(-2)} - ${timePart}`;
  };

  const generateId = (id: number) => {
    return `EX${String(id).padStart(5, '0').slice(-5)}`;
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Header and Controls */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Extraction Reports</h2>
              <button className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-gray-500 hover:text-brand-yellow hover:bg-dark-800' : 'text-gray-400 hover:text-amber-600 hover:bg-gray-100'}`} title="Refresh">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            <p className={`mt-1 text-xs sm:text-sm tracking-tight ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Detailed logs and analytics of content collection performance.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 sm:items-center">
            <div className={`rounded-lg p-1 flex items-center flex-shrink-0 overflow-x-auto ${
              isDark ? 'bg-dark-800 border border-dark-700' : 'bg-gray-100 border border-gray-200'
            }`}>
                {(['Today', 'Yesterday', '7 Days'] as const).map((p) => (
                    <button 
                        key={p}
                        onClick={() => setPeriod(p as any)}
                        className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                            period === p 
                            ? 'bg-brand-yellow text-dark-900 shadow-sm' 
                            : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        {p}
                    </button>
                ))}
                <button 
                    onClick={() => setShowDatePicker(true)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-1.5 ${
                        period === 'Custom' 
                        ? 'bg-brand-yellow text-dark-900 shadow-sm' 
                        : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                    <Calendar className="w-3 h-3" />
                    {period === 'Custom' && customDateStart && customDateEnd 
                      ? <>
                          <span className="font-semibold">{customDateStart.split('-').reverse().join('/')}</span>
                          <span className="mx-1">→</span>
                          <span className="font-semibold">{customDateEnd.split('-').reverse().join('/')}</span>
                        </>
                      : 'Custom'}
                </button>
            </div>

            <button className={`px-4 py-2 rounded-lg border flex items-center gap-2 text-sm font-medium transition-colors ${
              isDark 
                ? 'bg-dark-800 text-white border-dark-700 hover:bg-dark-700' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}>
                <Download className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        <StatCard 
          label="Volume (Period)" 
          value="2,450" 
          icon={Database}
        />
        <StatCard 
          label="Processes" 
          value="187" 
          icon={Zap}
        />
        <StatCard 
          label="Success Rate" 
          value="98.5%" 
          icon={CheckCircle}
        />
        <StatCard 
          label="Fallback Usage" 
          value="12" 
          icon={AlertTriangle}
        />
      </div>

      {/* Filter Bar */}
      <div className={`border rounded-lg overflow-hidden ${
        isDark ? 'bg-dark-900 border-dark-700' : 'bg-white border-gray-200 shadow-sm'
      }`}>
        <div className={`p-4 flex flex-col sm:flex-row justify-between items-center gap-4 ${
          isDark ? 'bg-dark-800/30' : 'bg-gray-50/50'
        }`}>
            <h3 className={`text-base font-semibold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Extraction History</h3>
            
            <div className="flex items-center gap-2 flex-wrap">
                {/* Profile Filter */}
                <div className="relative group">
                    <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                      isDark ? 'bg-gradient-to-r from-brand-yellow/5 to-transparent' : 'bg-gradient-to-r from-amber-50 to-transparent'
                    }`} />
                    <User className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-brand-yellow' : 'text-gray-400 group-hover:text-amber-600'
                    }`} />
                    <select 
                        value={profileFilter}
                        onChange={(e) => setProfileFilter(e.target.value)}
                        className={`relative backdrop-blur-sm border rounded-lg pl-9 pr-10 py-2 text-sm appearance-none outline-none cursor-pointer transition-all min-w-[140px] ${
                          isDark 
                            ? 'bg-dark-800/50 border-dark-600/50 text-white focus:border-brand-yellow/50 focus:ring-2 focus:ring-brand-yellow/20 hover:border-dark-500 hover:bg-dark-800' 
                            : 'bg-white border-gray-300 text-gray-900 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 hover:border-gray-400'
                        }`}
                    >
                        <option value="All">All Profiles</option>
                        {uniqueProfiles.map(profile => (
                            <option key={profile} value={profile}>@{profile}</option>
                        ))}
                    </select>
                    <ChevronDown className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-400 group-hover:text-gray-600'
                    }`} />
                </div>

                {/* Status Filter */}
                <div className="relative group">
                    <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                      isDark ? 'bg-gradient-to-r from-brand-yellow/5 to-transparent' : 'bg-gradient-to-r from-amber-50 to-transparent'
                    }`} />
                    <Activity className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-brand-yellow' : 'text-gray-400 group-hover:text-amber-600'
                    }`} />
                    <select 
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={`relative backdrop-blur-sm border rounded-lg pl-9 pr-10 py-2 text-sm appearance-none outline-none cursor-pointer transition-all min-w-[130px] ${
                          isDark 
                            ? 'bg-dark-800/50 border-dark-600/50 text-white focus:border-brand-yellow/50 focus:ring-2 focus:ring-brand-yellow/20 hover:border-dark-500 hover:bg-dark-800' 
                            : 'bg-white border-gray-300 text-gray-900 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 hover:border-gray-400'
                        }`}
                    >
                        <option value="All">All Status</option>
                        <option value="SUCCESS">Success</option>
                        <option value="FAILURE">Failure</option>
                        <option value="FALLBACK">Fallback</option>
                    </select>
                    <ChevronDown className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-400 group-hover:text-gray-600'
                    }`} />
                </div>

                {/* Category Filter */}
                <div className="relative group">
                    <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
                      isDark ? 'bg-gradient-to-r from-brand-yellow/5 to-transparent' : 'bg-gradient-to-r from-amber-50 to-transparent'
                    }`} />
                    <Layers className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 z-10 transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-brand-yellow' : 'text-gray-400 group-hover:text-amber-600'
                    }`} />
                    <select 
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className={`relative backdrop-blur-sm border rounded-lg pl-9 pr-10 py-2 text-sm appearance-none outline-none cursor-pointer transition-all min-w-[145px] ${
                          isDark 
                            ? 'bg-dark-800/50 border-dark-600/50 text-white focus:border-brand-yellow/50 focus:ring-2 focus:ring-brand-yellow/20 hover:border-dark-500 hover:bg-dark-800' 
                            : 'bg-white border-gray-300 text-gray-900 focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 hover:border-gray-400'
                        }`}
                    >
                        <option value="All">All Categories</option>
                        <option value="STORY">Stories Only</option>
                        <option value="POST">Posts Only</option>
                    </select>
                    <ChevronDown className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                      isDark ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-400 group-hover:text-gray-600'
                    }`} />
                </div>

                <div className={`w-px h-6 ${isDark ? 'bg-dark-600' : 'bg-gray-300'}`} />

                {/* View Toggle */}
                <div className={`flex items-center rounded-lg border p-0.5 ${
                  isDark ? 'bg-dark-800/50 border-dark-600/50' : 'bg-gray-100 border-gray-200'
                }`}>
                    <button
                        onClick={() => setViewMode('gallery')}
                        className={`p-2 rounded-md transition-all ${
                          viewMode === 'gallery'
                            ? 'bg-brand-yellow text-dark-900'
                            : isDark 
                              ? 'text-gray-400 hover:text-white hover:bg-dark-700' 
                              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
                        }`}
                        title="Gallery View"
                    >
                        <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-2 rounded-md transition-all ${
                          viewMode === 'table'
                            ? 'bg-brand-yellow text-dark-900'
                            : isDark 
                              ? 'text-gray-400 hover:text-white hover:bg-dark-700' 
                              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
                        }`}
                        title="Table View"
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
      </div>

        {/* Table View */}
        {viewMode === 'table' && (
        <div className={`border rounded-lg overflow-hidden ${
          isDark ? 'bg-dark-900 border-dark-700' : 'bg-white border-gray-200 shadow-sm'
        }`}>
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead className={`${isDark ? 'bg-dark-800/50 border-b border-dark-700' : 'bg-gray-50 border-b border-gray-200'}`}>
                    <tr>
                        <th className={`w-12 px-4 py-3 text-center ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                             <div className={`w-4 h-4 rounded border mx-auto cursor-pointer transition-colors ${
                               isDark ? 'border-dark-600 hover:border-gray-400' : 'border-gray-300 hover:border-gray-500'
                             }`}></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center ${
                          isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'
                        } last:border-r-0`}>ID</th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                            <div className="flex items-center justify-center gap-2">Date & Time <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                            <div className="flex items-center justify-center gap-2">Profile <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                            <div className="flex items-center justify-center gap-2">Category <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center cursor-pointer group transition-colors ${
                          isDark ? 'text-gray-400 hover:text-white border-r border-dark-800' : 'text-gray-500 hover:text-gray-900 border-r border-gray-100'
                        } last:border-r-0`}>
                             <div className="flex items-center justify-center gap-2">Items <ArrowUpDown className={`w-3 h-3 ${isDark ? 'text-dark-600 group-hover:text-gray-400' : 'text-gray-300 group-hover:text-gray-500'}`} /></div>
                        </th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center ${
                          isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'
                        } last:border-r-0`}>API Provider</th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center ${
                          isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'
                        } last:border-r-0`}>Status</th>
                        <th className={`px-4 py-3 text-xs font-medium uppercase tracking-wider text-center ${
                          isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-500 border-r border-gray-100'
                        } last:border-r-0`}>Action</th>
                    </tr>
                </thead>
                <tbody className={`divide-y ${isDark ? 'divide-dark-800' : 'divide-gray-100'}`}>
                    {MOCK_EXTRACTION_HISTORY
                        .filter(item => categoryFilter === 'All' || item.type === categoryFilter)
                        .filter(item => statusFilter === 'All' || item.status === statusFilter)
                        .filter(item => profileFilter === 'All' || item.profile === profileFilter)
                        .map((row) => (
                        <tr key={row.id} className={`group h-16 transition-colors ${
                          isDark ? 'bg-dark-900 hover:bg-dark-800/50' : 'bg-white hover:bg-gray-50'
                        }`}>
                            <td className={`px-4 py-3 text-center ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <div className={`w-4 h-4 rounded border mx-auto cursor-pointer ${
                                  isDark ? 'border-dark-600 hover:border-brand-yellow' : 'border-gray-300 hover:border-amber-500'
                                }`}></div>
                            </td>
                            <td className={`px-4 py-3 text-sm font-mono ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-600 border-r border-gray-100'} last:border-r-0`}>{generateId(row.id)}</td>
                            <td className={`px-4 py-3 text-sm whitespace-nowrap ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-600 border-r border-gray-100'} last:border-r-0`}>{formatDate(row.date)}</td>
                            <td className={`px-4 py-3 text-sm ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-600 border-r border-gray-100'} last:border-r-0`}>@{row.profile}</td>
                            <td className={`px-4 py-3 text-center ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                {row.type === 'STORY' ? (
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${isDark ? 'bg-dark-700/80 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>Story</span>
                                ) : (
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${isDark ? 'bg-dark-700/80 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>Post</span>
                                )}
                            </td>
                            <td className={`px-4 py-3 text-sm text-center ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-600 border-r border-gray-100'} last:border-r-0`}>{row.items}</td>
                            <td className={`px-4 py-3 text-sm ${isDark ? 'text-gray-400 border-r border-dark-800' : 'text-gray-600 border-r border-gray-100'} last:border-r-0`}>
                                {row.provider}
                            </td>
                            <td className={`px-4 py-3 ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wide border ${
                                    row.status === 'SUCCESS' ? 'border-green-500/40 text-green-400 bg-green-500/10' :
                                    row.status === 'FALLBACK' ? 'border-orange-500/40 text-orange-400 bg-orange-500/10' :
                                    'border-red-500/40 text-red-400 bg-red-500/10'
                                }`}>
                                    {row.status}
                                </span>
                            </td>
                            <td className={`px-4 py-3 text-right ${isDark ? 'border-r border-dark-800' : 'border-r border-gray-100'} last:border-r-0`}>
                                <div className="flex items-center justify-end gap-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                    <button className={`transition-colors ${isDark ? 'text-gray-400 hover:text-brand-yellow' : 'text-gray-500 hover:text-amber-600'}`} title="View Details">
                                        <Eye className="w-4 h-4" />
                                    </button>
                                    <button className={`transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`} title="Edit">
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                    <button className={`transition-colors ${isDark ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`} title="Delete">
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
        )}

      {/* Gallery View */}
      {viewMode === 'gallery' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {MOCK_EXTRACTION_HISTORY
            .filter(item => categoryFilter === 'All' || item.type === categoryFilter)
            .filter(item => statusFilter === 'All' || item.status === statusFilter)
            .filter(item => profileFilter === 'All' || item.profile === profileFilter)
            .map((row) => (
              <div 
                key={row.id} 
                className={`group rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  isDark 
                    ? 'bg-dark-800 border-dark-600/60 hover:border-dark-500/80' 
                    : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-lg'
                }`}
              >
                {/* Card Header - Avatar, Name, Status */}
                <div className="px-6 py-3">
                  <div className="flex items-center gap-2.5">
                    {/* Avatar */}
                    <div className={`w-[52px] h-[52px] rounded-full p-[2px] flex-shrink-0 ${
                      isDark ? 'bg-dark-600/80' : 'bg-gray-100'
                    }`}>
                      <img 
                        src={`https://i.pravatar.cc/150?u=${row.profile}`}
                        alt={row.profile} 
                        className={`w-full h-full rounded-full object-cover border-2 ${
                          isDark ? 'border-dark-800' : 'border-white'
                        }`} 
                      />
                    </div>
                    {/* Name & Username */}
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-bold text-[13px] leading-tight truncate tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {row.profile.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                      </h4>
                      <span className={`inline-flex items-center px-2 pt-0.5 pb-1 mt-1 rounded-md text-[11px] font-medium truncate ${
                        isDark 
                          ? 'bg-dark-700/80 text-gray-400' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        @{row.profile}
                      </span>
                    </div>
                    {/* Status Badge */}
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wide border flex-shrink-0 ${
                      row.status === 'SUCCESS' ? 'border-green-500/40 text-green-400 bg-green-500/10' :
                      row.status === 'FALLBACK' ? 'border-orange-500/40 text-orange-400 bg-orange-500/10' :
                      'border-red-500/40 text-red-400 bg-red-500/10'
                    }`}>
                      {row.status}
                    </span>
                  </div>
                </div>

                {/* Card Body - Data Rows */}
                <div className={`px-6 py-4 space-y-3 ${
                  isDark ? 'border-t border-dark-700/40' : 'border-t border-gray-100'
                }`}>
                  {/* Execution ID Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Hash className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Execution ID</span>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold ${
                      isDark 
                        ? 'bg-dark-700/80 text-gray-300' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {generateId(row.id)}
                    </span>
                  </div>

                  {/* Date/Time Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Date & Time</span>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium ${
                      isDark 
                        ? 'bg-dark-700/80 text-gray-300' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {formatDate(row.date)}
                    </span>
                  </div>

                  {/* Category Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Category</span>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                      isDark 
                        ? 'bg-dark-700/80 text-gray-300' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {row.type === 'STORY' ? 'Story' : 'Post'}
                    </span>
                  </div>

                  {/* Items Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Items Extracted</span>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold tabular-nums ${
                      isDark 
                        ? 'bg-dark-700/80 text-gray-300' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {row.items}
                    </span>
                  </div>

                  {/* API Provider Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className={`w-[14px] h-[14px] ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>API Provider</span>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium truncate max-w-[140px] ${
                      isDark 
                        ? 'bg-dark-700/80 text-gray-300' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {row.provider}
                    </span>
                  </div>
                </div>

                {/* Card Footer - Actions */}
                <div className={`px-6 py-3 flex items-center gap-2 ${
                  isDark ? 'border-t border-dark-700/40' : 'border-t border-gray-100'
                }`}>
                  {/* View Details Button */}
                  <button className={`flex-1 py-2 px-3 rounded-md border text-[10px] font-semibold uppercase tracking-wider transition-all ${
                    isDark 
                      ? 'border-dark-700/40 text-gray-500 hover:bg-dark-700 hover:text-white hover:border-dark-600' 
                      : 'border-gray-100 text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}>
                    View Details
                  </button>
                  {/* Edit Button */}
                  <button className={`p-2 rounded-md transition-all ${
                    isDark 
                      ? 'text-gray-500 hover:bg-dark-700 hover:text-white' 
                      : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'
                  }`} title="Edit">
                    <Pencil className="w-[14px] h-[14px]" />
                  </button>
                  {/* Delete Button */}
                  <button className={`p-2 rounded-md transition-all ${
                    isDark 
                      ? 'text-gray-500 hover:bg-dark-700 hover:text-red-400' 
                      : 'text-gray-400 hover:bg-gray-50 hover:text-red-600'
                  }`} title="Delete">
                    <Trash2 className="w-[14px] h-[14px]" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}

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
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowDatePicker(false)}
                  className={`flex-1 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                    isDark 
                      ? 'border-dark-600 text-gray-300 hover:bg-dark-700' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (customDateStart && customDateEnd) {
                      setPeriod('Custom');
                    }
                    setShowDatePicker(false);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-brand-yellow text-dark-900 text-sm font-semibold hover:bg-amber-400 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
