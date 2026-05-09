import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, BookCopy, ArrowRightLeft, Users, 
  BarChart3, Bell, Settings, Search, Filter, 
  MoreVertical, AlertTriangle, TrendingUp, BookOpen 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

// Mock Data
const circulationData = [
  { name: 'Mon', borrow: 400, return: 240 },
  { name: 'Tue', borrow: 300, return: 139 },
  { name: 'Wed', borrow: 200, return: 980 },
  { name: 'Thu', borrow: 278, return: 390 },
  { name: 'Fri', borrow: 189, return: 480 },
  { name: 'Sat', borrow: 239, return: 380 },
  { name: 'Sun', borrow: 349, return: 430 },
];

const categoryData = [
  { name: 'Programming', value: 400 },
  { name: 'AI/ML', value: 300 },
  { name: 'Networking', value: 300 },
  { name: 'Databases', value: 200 },
];
const COLORS = ['#00f0ff', '#8a2be2', '#0055ff', '#3b82f6'];

const TRANSACTIONS = [
  { id: 'TXN-001', student: 'Alex Mercer', book: 'Operating Systems', issueDate: '2026-05-01', dueDate: '2026-05-15', status: 'Active', fine: 0 },
  { id: 'TXN-002', student: 'Sarah Connor', book: 'Data Structures', issueDate: '2026-04-20', dueDate: '2026-05-04', status: 'Overdue', fine: 45 },
  { id: 'TXN-003', student: 'John Smith', book: 'Computer Networks', issueDate: '2026-05-05', dueDate: '2026-05-19', status: 'Active', fine: 0 },
  { id: 'TXN-004', student: 'Emma Watson', book: 'Machine Learning', issueDate: '2026-05-08', dueDate: '2026-05-22', status: 'Active', fine: 0 },
  { id: 'TXN-005', student: 'James Bond', book: 'Cryptography Basics', issueDate: '2026-04-25', dueDate: '2026-05-09', status: 'Overdue', fine: 15 },
];

export default function LibrarianDashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const SIDEBAR_ITEMS = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Inventory', icon: <BookCopy size={20} /> },
    { name: 'Transactions', icon: <ArrowRightLeft size={20} /> },
    { name: 'Students', icon: <Users size={20} /> },
    { name: 'Analytics', icon: <BarChart3 size={20} /> },
    { name: 'Alerts', icon: <Bell size={20} /> },
    { name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-brand-darker font-sans text-white flex overflow-hidden relative">
      
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-purple/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Sidebar */}
      <aside className="w-64 glass-panel border-y-0 border-l-0 rounded-none z-20 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="text-brand-purple w-6 h-6" />
            <span className="font-heading font-bold text-xl">VAR <span className="font-light text-gray-400">Admin</span></span>
          </Link>
        </div>

        <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === item.name 
                  ? 'bg-brand-purple/20 text-white shadow-[0_0_15px_rgba(138,43,226,0.2)] border border-brand-purple/30' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {React.cloneElement(item.icon, { className: activeTab === item.name ? 'text-brand-purple' : '' })}
              <span className="font-medium text-sm">{item.name}</span>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-white/5">
          <div className="glass-card p-4 flex items-center gap-3 bg-brand-purple/5 border-brand-purple/20">
            <div className="w-10 h-10 rounded-full bg-brand-purple/20 flex items-center justify-center">
              <Users className="text-brand-purple w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Admin User</div>
              <div className="text-xs text-gray-400 truncate">System Manager</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        
        {/* Top Header */}
        <header className="glass-panel border-x-0 border-t-0 rounded-none px-8 py-4 flex items-center justify-between z-20">
          <h1 className="text-2xl font-bold">{activeTab}</h1>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search inventory, users..." 
                className="input-field pl-10 py-2 text-sm bg-black/40 border-white/10"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-brand-purple rounded-full animate-pulse shadow-[0_0_8px_rgba(138,43,226,0.8)]"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {(activeTab === 'Dashboard' || activeTab === 'Analytics') && (
              <>
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: 'Total Inventory', value: '12,450', change: '+124 this month', icon: <Database size={24} />, color: 'text-brand-cyan', bg: 'bg-brand-cyan/10' },
                    { title: 'Active Students', value: '4,521', change: '+32 this week', icon: <Users size={24} />, color: 'text-brand-purple', bg: 'bg-brand-purple/10' },
                    { title: 'Books Issued', value: '1,892', change: '15% of inventory', icon: <ArrowRightLeft size={24} />, color: 'text-brand-blue', bg: 'bg-brand-blue/10' },
                    { title: 'Overdue Items', value: '145', change: '-5 from yesterday', icon: <AlertTriangle size={24} />, color: 'text-red-400', bg: 'bg-red-400/10' },
                  ].map((kpi, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      key={i} 
                      className="glass-card p-6 flex flex-col group relative overflow-hidden"
                    >
                      <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/5 blur-xl group-hover:bg-white/10 transition-colors"></div>
                      
                      <div className="flex justify-between items-start mb-4">
                        <div className={`w-12 h-12 rounded-xl ${kpi.bg} flex items-center justify-center ${kpi.color}`}>
                          {kpi.icon}
                        </div>
                        <button className="text-gray-500 hover:text-white transition-colors"><MoreVertical size={16} /></button>
                      </div>
                      
                      <div className="text-gray-400 text-sm mb-1">{kpi.title}</div>
                      <div className="text-3xl font-bold text-white mb-2">{kpi.value}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <TrendingUp size={12} className={kpi.color} /> {kpi.change}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="lg:col-span-2 glass-panel p-6 border-white/5"
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-lg">Circulation Trends</h3>
                      <select className="bg-black/40 border border-white/10 text-xs text-gray-300 rounded px-2 py-1 outline-none">
                        <option>This Week</option>
                        <option>This Month</option>
                      </select>
                    </div>
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={circulationData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorBorrow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorReturn" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8a2be2" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#8a2be2" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="name" stroke="#4b5563" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#4b5563" fontSize={12} tickLine={false} axisLine={false} />
                          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                          <RechartsTooltip 
                            contentStyle={{ backgroundColor: 'rgba(10, 10, 25, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="borrow" stroke="#00f0ff" fillOpacity={1} fill="url(#colorBorrow)" />
                          <Area type="monotone" dataKey="return" stroke="#8a2be2" fillOpacity={1} fill="url(#colorReturn)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="glass-panel p-6 border-white/5 flex flex-col"
                  >
                    <h3 className="font-bold text-lg mb-4">Inventory Distribution</h3>
                    <div className="flex-1 w-full flex items-center justify-center">
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <RechartsTooltip 
                            contentStyle={{ backgroundColor: 'rgba(10, 10, 25, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {categoryData.map((cat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></span>
                          {cat.name}
                        </div>
                      ))}
                    </div>
                  </motion.div>

                </div>
              </>
            )}

            {/* Transactions Table (Shown for Dashboard or Transactions tab) */}
            {(activeTab === 'Dashboard' || activeTab === 'Transactions') && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="glass-panel border-white/5 overflow-hidden"
              >
                <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="font-bold text-lg">{activeTab === 'Transactions' ? 'All Transactions' : 'Recent Transactions'}</h3>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 text-sm transition-colors">
                      <Filter size={14} /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-purple/20 text-brand-purple border border-brand-purple/30 hover:bg-brand-purple hover:text-white text-sm transition-colors">
                      Export Report
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-black/20 text-gray-400 text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 font-medium">Txn ID</th>
                        <th className="px-6 py-4 font-medium">Student</th>
                        <th className="px-6 py-4 font-medium">Book Title</th>
                        <th className="px-6 py-4 font-medium">Issue Date</th>
                        <th className="px-6 py-4 font-medium">Due Date</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {TRANSACTIONS.map((txn, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors group cursor-pointer">
                          <td className="px-6 py-4 font-mono text-gray-400 group-hover:text-white transition-colors">{txn.id}</td>
                          <td className="px-6 py-4 font-medium">{txn.student}</td>
                          <td className="px-6 py-4 text-gray-300">{txn.book}</td>
                          <td className="px-6 py-4 text-gray-400">{txn.issueDate}</td>
                          <td className="px-6 py-4 text-gray-400">{txn.dueDate}</td>
                          <td className="px-6 py-4">
                            {txn.status === 'Active' ? (
                              <span className="px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-xs font-medium">Active</span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-medium flex inline-flex items-center gap-1">
                                <AlertTriangle size={10} /> Overdue (₹{txn.fine})
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {activeTab === 'Dashboard' && (
                  <div className="p-4 border-t border-white/5 text-center">
                    <button onClick={() => setActiveTab('Transactions')} className="text-brand-purple hover:text-white transition-colors text-sm font-medium">View All Transactions</button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Inventory Placeholder */}
            {activeTab === 'Inventory' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-10 flex flex-col items-center justify-center text-center border-dashed border-white/20 min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-brand-cyan/10 flex items-center justify-center mb-4">
                  <BookCopy className="text-brand-cyan w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Inventory Management</h2>
                <p className="text-gray-400 max-w-md mb-6">Manage all your books, digital resources, and library assets from here.</p>
                <button className="btn-primary py-2 px-6">Add New Book</button>
              </motion.div>
            )}

            {/* Students Placeholder */}
            {activeTab === 'Students' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-10 flex flex-col items-center justify-center text-center border-dashed border-white/20 min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-brand-purple/10 flex items-center justify-center mb-4">
                  <Users className="text-brand-purple w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Student Directory</h2>
                <p className="text-gray-400 max-w-md mb-6">View registered students, manage their access, and review their fine history.</p>
                <button className="px-6 py-2 rounded-lg bg-brand-purple hover:bg-brand-purple/80 text-white font-medium transition-colors">Register Student</button>
              </motion.div>
            )}

            {/* Alerts Placeholder */}
            {activeTab === 'Alerts' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-10 flex flex-col items-center justify-center text-center border-dashed border-white/20 min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                  <Bell className="text-red-400 w-10 h-10 animate-pulse" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">System Alerts & Notifications</h2>
                <p className="text-gray-400 max-w-md mb-6">Configure automated Gmail alerts, due date reminders, and system notifications.</p>
                <div className="flex gap-4">
                  <button className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">Configure Email Setup</button>
                  <button className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">View All Notifications</button>
                </div>
              </motion.div>
            )}

            {/* Settings Placeholder */}
            {activeTab === 'Settings' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-10 flex flex-col items-center justify-center text-center border-dashed border-white/20 min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-gray-500/10 flex items-center justify-center mb-4">
                  <Settings className="text-gray-400 w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">System Settings</h2>
                <p className="text-gray-400 max-w-md mb-6">Configure your library parameters, API keys, and integration settings (Razorpay, Cloudinary).</p>
              </motion.div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}

// Add mock Database icon component
function Database(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
      <path d="M3 12A9 3 0 0 0 21 12"/>
    </svg>
  );
}
