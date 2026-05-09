import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-brand-dark border border-brand-cyan/30 overflow-hidden group-hover:neon-border transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/20 to-brand-blue/20"></div>
              <BookOpen className="text-brand-cyan relative z-10 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-white group-hover:text-brand-cyan transition-colors">
              VAR <span className="font-light text-gray-400">Library</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">How it Works</a>
              <a href="#statistics" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Statistics</a>
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/student-login" className="text-sm font-medium text-gray-300 hover:text-brand-cyan transition-colors">
                Student Login
              </Link>
              <Link to="/librarian-login" className="btn-primary text-sm">
                Admin Portal
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 glass-panel border-t-0 rounded-t-none border-x-0 mt-2 p-6 flex flex-col gap-4"
        >
          <a href="#features" className="text-gray-300 py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-gray-300 py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
          <a href="#statistics" className="text-gray-300 py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>Statistics</a>
          <Link to="/student-login" className="text-white py-2" onClick={() => setMobileMenuOpen(false)}>Student Login</Link>
          <Link to="/librarian-login" className="btn-primary text-center mt-2" onClick={() => setMobileMenuOpen(false)}>Admin Portal</Link>
        </motion.div>
      )}
    </nav>
  );
}
