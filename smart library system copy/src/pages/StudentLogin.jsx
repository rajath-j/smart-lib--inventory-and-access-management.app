import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, User, Lock, ArrowRight, Loader2, Bell } from 'lucide-react';

export default function StudentLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isGmailLoading, setIsGmailLoading] = useState(false);
  const [isFaceLoading, setIsFaceLoading] = useState(false);
  const [formData, setFormData] = useState({ id: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      navigate('/student-dashboard');
    }, 1500);
  };

  const handleGmailLogin = () => {
    setIsGmailLoading(true);
    setTimeout(() => {
      setIsGmailLoading(false);
      navigate('/student-dashboard');
    }, 1500);
  };

  const handleFaceLogin = () => {
    setIsFaceLoading(true);
    setTimeout(() => {
      setIsFaceLoading(false);
      navigate('/student-dashboard');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-brand-darker flex items-center justify-center relative overflow-hidden font-sans">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-cyan/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 animated-grid opacity-30"></div>
        
        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute hidden md:flex items-center justify-center w-12 h-12 rounded-xl glass-panel text-white/20"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              rotate: Math.random() * 360,
              opacity: 0.1
            }}
            animate={{
              y: [null, Math.random() * -200 - 100],
              x: [null, Math.random() * 200 - 100],
              rotate: [null, Math.random() * 360 + 180],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <BookOpen size={20} />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* Left Side Branding */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 max-w-md text-center md:text-left flex flex-col items-center md:items-start"
        >
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-dark border border-brand-cyan/30 mb-8 neon-border shadow-lg">
            <BookOpen className="text-brand-cyan w-8 h-8" />
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Welcome to <span className="text-gradient">VAR Library</span></h1>
          <p className="text-gray-400 text-lg mb-8">Smart access to your institution's knowledge ecosystem. Log in to track, borrow, and manage your academic resources.</p>
          
          <div className="flex gap-6 mt-4">
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-white">12,000+</div>
              <div className="text-xs text-brand-cyan uppercase tracking-wider font-medium">Books</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-white">4,500+</div>
              <div className="text-xs text-brand-purple uppercase tracking-wider font-medium">Students</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-xs text-brand-blue uppercase tracking-wider font-medium">Access</div>
            </div>
          </div>
        </motion.div>

        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md glass-panel p-8 md:p-10"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Student Portal</h2>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="space-y-1">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-medium ml-1">Student ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={18} className="text-gray-500" />
                </div>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. STU1024"
                  className="input-field pl-11"
                  value={formData.id}
                  onChange={(e) => setFormData({...formData, id: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-medium ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-500" />
                </div>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="input-field pl-11"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-brand-dark checked:bg-brand-cyan checked:border-brand-cyan appearance-none flex items-center justify-center relative after:content-['✓'] after:text-xs after:text-brand-dark after:font-bold after:absolute after:opacity-0 checked:after:opacity-100 transition-all" />
                <span className="text-sm text-gray-400">Remember me</span>
              </label>
              <a href="#" className="text-sm text-brand-cyan hover:text-white transition-colors">Forgot Password?</a>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary mt-6 flex justify-center items-center py-3"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="w-5 h-5 ml-2" /></>
              )}
            </button>

          {/* Social & Face Login */}
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px bg-white/10 flex-1"></div>
              <span className="text-xs text-gray-500 uppercase">Or continue with</span>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>
            
            <button 
              type="button"
              onClick={handleGmailLogin}
              disabled={isGmailLoading || isFaceLoading || isLoading}
              className="flex items-center justify-center gap-3 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium"
            >
              {isGmailLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
                  <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.806L1.24 17.35C3.198 21.302 7.269 24 12.001 24c3.24 0 5.95-1.08 7.96-2.91l-3.92-3.077Z"/>
                  <path fill="#4A90E2" d="M19.98 12c0-.87-.07-1.71-.22-2.53H12v4.8h4.52c-.2 1.03-.84 1.9-1.64 2.5l3.92 3.05c2.27-2.14 3.58-5.32 3.58-9.82Z"/>
                  <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.78.13-1.55.368-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.35l4.04-3.082Z"/>
                </svg>
              )}
              {isGmailLoading ? 'Redirecting to Google...' : 'Sign in with Gmail'}
            </button>
            
            <button 
              type="button"
              onClick={handleFaceLogin}
              disabled={isGmailLoading || isFaceLoading || isLoading}
              className="flex items-center justify-center gap-3 py-2.5 rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 hover:bg-brand-cyan/20 text-brand-cyan transition-colors text-sm font-medium shadow-[0_0_15px_rgba(0,240,255,0.15)]"
            >
              {isFaceLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <div className="relative">
                  <User size={18} />
                  <div className="absolute inset-0 border border-brand-cyan rounded-full animate-ping opacity-50"></div>
                </div>
              )}
              {isFaceLoading ? 'Scanning Face...' : 'Face Recognition Login'}
            </button>
          </div>

            <div className="flex items-center justify-center mt-2 p-2 bg-brand-dark/50 border border-brand-purple/20 rounded-lg">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-600 bg-brand-dark checked:bg-brand-purple checked:border-brand-purple appearance-none flex items-center justify-center relative after:content-['✓'] after:text-xs after:text-white after:font-bold after:absolute after:opacity-0 checked:after:opacity-100 transition-all" />
                <span className="text-xs text-gray-300 font-medium flex items-center gap-1.5">
                  <Bell size={12} className="text-brand-purple" />
                  Send all alerts & notifications to Gmail
                </span>
              </label>
            </div>
          </form>

          {/* Demo Info Box */}
          <div className="mt-8 p-4 rounded-xl bg-brand-blue/10 border border-brand-blue/30 text-sm">
            <div className="text-brand-cyan font-semibold mb-2">Hackathon Demo Credentials:</div>
            <div className="flex justify-between text-gray-300">
              <span>ID: <strong className="text-white">STU1024</strong></span>
              <span>Pass: <strong className="text-white">demo123</strong></span>
            </div>
            <button 
              onClick={() => setFormData({id: 'STU1024', password: 'demo123'})}
              className="mt-3 w-full py-1.5 rounded bg-white/5 hover:bg-white/10 text-brand-cyan border border-brand-cyan/30 transition-colors text-xs"
            >
              Autofill Credentials
            </button>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            Are you an administrator? <Link to="/librarian-login" className="text-brand-purple hover:text-white transition-colors ml-1">Go to Admin Portal</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
