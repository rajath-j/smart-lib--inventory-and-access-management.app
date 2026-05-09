import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Lock, ArrowRight, Loader2, Database, Users, Activity } from 'lucide-react';

export default function LibrarianLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ id: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      navigate('/librarian-dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-darker flex items-center justify-center relative overflow-hidden font-sans">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-brand-purple/10 via-brand-darker to-brand-blue/10"></div>
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-cyan/10 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 animated-grid opacity-20" style={{ backgroundSize: '60px 60px' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
        
        {/* Left Side: Admin Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex flex-col w-1/2 max-w-lg"
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">VAR Library <span className="text-gradient-purple">Admin Portal</span></h1>
            <p className="text-gray-400 text-lg">Manage inventory, monitor real-time analytics, and control digital circulation from a unified command center.</p>
          </div>

          <div className="glass-panel p-6 border-brand-purple/20 shadow-[0_0_30px_rgba(138,43,226,0.15)] relative overflow-hidden">
            {/* Animated scanning line */}
            <motion.div 
              animate={{ y: [0, 300, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-0.5 bg-brand-purple/50 shadow-[0_0_10px_rgba(138,43,226,1)] z-20"
            ></motion.div>

            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/5">
              <div className="w-10 h-10 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple">
                <Shield size={20} />
              </div>
              <div>
                <div className="text-sm text-gray-400">System Status</div>
                <div className="text-white font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> All Systems Operational
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col gap-2">
                <Database size={16} className="text-brand-blue" />
                <div className="text-2xl font-bold">12,450</div>
                <div className="text-xs text-gray-500">Total Assets</div>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col gap-2">
                <Activity size={16} className="text-brand-cyan" />
                <div className="text-2xl font-bold">892</div>
                <div className="text-xs text-gray-500">Active Checkouts</div>
              </div>
            </div>

            <div className="h-24 bg-white/5 rounded-xl border border-white/5 p-4 relative overflow-hidden flex items-end">
              <div className="w-full flex items-end justify-between gap-1 h-full opacity-60">
                {[40, 70, 45, 90, 65, 85, 50, 100, 75, 60].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="w-full bg-gradient-to-t from-brand-purple/20 to-brand-purple rounded-t-sm"
                  ></motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md glass-panel p-8 md:p-10 border-brand-purple/20"
        >
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
            <p className="text-gray-400 text-sm">VAR Library Management System</p>
          </div>

          <h2 className="hidden lg:block text-2xl font-bold text-white mb-6 text-center">Authorized Access</h2>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="space-y-1">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-medium ml-1">Librarian ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Shield size={18} className="text-gray-500" />
                </div>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. LIB2024"
                  className="input-field pl-11 focus:border-brand-purple focus:shadow-[0_0_15px_rgba(138,43,226,0.2)]"
                  value={formData.id}
                  onChange={(e) => setFormData({...formData, id: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-medium ml-1">Master Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-500" />
                </div>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="input-field pl-11 focus:border-brand-purple focus:shadow-[0_0_15px_rgba(138,43,226,0.2)]"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="relative overflow-hidden bg-brand-purple text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 z-10 mt-6 flex justify-center items-center hover:shadow-[0_0_20px_rgba(138,43,226,0.4)] hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple opacity-0 hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>Access Command Center <ArrowRight className="w-5 h-5 ml-2" /></>
              )}
            </button>
          </form>

          {/* Demo Info Box */}
          <div className="mt-8 p-4 rounded-xl bg-brand-purple/10 border border-brand-purple/30 text-sm">
            <div className="text-brand-purple font-semibold mb-2">Hackathon Demo Credentials:</div>
            <div className="flex justify-between text-gray-300">
              <span>ID: <strong className="text-white">LIB2024</strong></span>
              <span>Pass: <strong className="text-white">admin123</strong></span>
            </div>
            <button 
              onClick={() => setFormData({id: 'LIB2024', password: 'admin123'})}
              className="mt-3 w-full py-1.5 rounded bg-white/5 hover:bg-white/10 text-brand-purple border border-brand-purple/30 transition-colors text-xs"
            >
              Autofill Admin Credentials
            </button>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <Link to="/student-login" className="text-brand-cyan hover:text-white transition-colors">Return to Student Portal</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
