import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, QrCode, BookOpen, Clock, BarChart3, Fingerprint, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function LandingPage() {
  const features = [
    { icon: <QrCode className="w-8 h-8 text-brand-cyan" />, title: 'QR-Based Borrowing', desc: 'Scan any book instantly with your mobile device for seamless, zero-contact borrowing.' },
    { icon: <Search className="w-8 h-8 text-brand-purple" />, title: 'Real-Time Availability', desc: 'Check accurate inventory status across all campus libraries before stepping out.' },
    { icon: <Clock className="w-8 h-8 text-brand-blue" />, title: 'Automated Reminders', desc: 'Smart notifications for due dates, reservations, and fine alerts straight to your dashboard.' },
    { icon: <BookOpen className="w-8 h-8 text-brand-cyan" />, title: 'Digital Ecosystem', desc: 'A unified platform bridging physical resources with next-generation digital access.' },
    { icon: <BarChart3 className="w-8 h-8 text-brand-purple" />, title: 'Analytics Dashboard', desc: 'Deep insights into circulation metrics, popular resources, and student engagement.' },
    { icon: <Fingerprint className="w-8 h-8 text-brand-blue" />, title: 'Smart Identity', desc: 'Integrated with institutional IDs for highly secure and automated identity verification.' },
  ];

  return (
    <div className="relative min-h-screen bg-brand-darker overflow-hidden text-white font-sans">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-brand-blue/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-brand-cyan/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none"></div>
      
      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 animated-grid pointer-events-none opacity-50 z-0"></div>

      <Navbar />

      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Hero Section */}
          <section className="flex flex-col lg:flex-row items-center justify-between gap-16 py-10 lg:py-20">
            <div className="lg:w-1/2 flex flex-col items-start text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-brand-cyan/30 text-brand-cyan text-xs font-medium mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
                v2.0 Smart Campus Edition
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
              >
                Reinventing Campus Libraries with <span className="text-gradient">Smart Digital Access</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-gray-400 mb-10 max-w-xl"
              >
                VAR Library transforms traditional libraries into intelligent digital ecosystems with QR-powered circulation, real-time analytics, and seamless student access.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/student-dashboard" className="btn-primary flex items-center justify-center gap-2 group text-lg py-3 px-8">
                  Explore Library <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/qr-scanner" className="btn-secondary flex items-center justify-center gap-2 text-lg py-3 px-8">
                  <QrCode className="w-5 h-5" /> Scan & Borrow
                </Link>
              </motion.div>
            </div>

            {/* Hero Visual Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:w-1/2 relative w-full"
            >
              <div className="relative w-full aspect-square md:aspect-video lg:aspect-square max-w-[600px] mx-auto z-10">
                {/* Abstract Dashboard Representation */}
                <div className="absolute inset-0 glass-panel border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col p-4 z-10">
                  <div className="flex gap-2 mb-4 pb-4 border-b border-white/5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 flex gap-4">
                    <div className="w-1/4 flex flex-col gap-3">
                      <div className="h-8 bg-white/5 rounded-md w-full"></div>
                      <div className="h-8 bg-white/5 rounded-md w-3/4"></div>
                      <div className="h-8 bg-white/5 rounded-md w-5/6"></div>
                      <div className="h-8 bg-white/5 rounded-md w-full mt-auto"></div>
                    </div>
                    <div className="flex-1 flex flex-col gap-4">
                      <div className="flex gap-4 h-24">
                        <div className="flex-1 bg-gradient-to-br from-brand-cyan/20 to-transparent border border-brand-cyan/20 rounded-xl p-3 flex flex-col justify-between">
                          <div className="text-xs text-brand-cyan">Active Checkouts</div>
                          <div className="text-2xl font-bold">1,204</div>
                        </div>
                        <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-3"></div>
                      </div>
                      <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-4 relative overflow-hidden">
                        <svg className="w-full h-full text-brand-purple/30" viewBox="0 0 100 50" preserveAspectRatio="none">
                          <path d="M0 50 C 20 40, 40 10, 60 30 S 80 20, 100 10 L 100 50 Z" fill="currentColor" opacity="0.5"/>
                          <path d="M0 50 C 30 30, 50 40, 70 20 S 90 30, 100 0 L 100 50 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-8 top-16 glass-card p-4 rounded-xl z-20 w-48 flex items-center gap-3 backdrop-blur-xl"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                    <QrCode size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Book Scanned</div>
                    <div className="text-sm font-bold text-white">Algorithms</div>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-6 bottom-24 glass-card p-4 rounded-xl z-20 w-52 flex flex-col gap-2 backdrop-blur-xl"
                >
                  <div className="text-xs text-brand-cyan font-medium">Real-time Capacity</div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "68%" }}
                      transition={{ duration: 1.5, delay: 1 }}
                      className="h-full bg-gradient-to-r from-brand-cyan to-brand-blue"
                    ></motion.div>
                  </div>
                  <div className="text-right text-xs text-gray-400">68% Filled</div>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* Features Section */}
          <section id="features" className="py-24 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Smart Features for <br/><span className="text-gradient-purple">Modern Campuses</span></h2>
              <p className="text-gray-400 max-w-2xl mx-auto">Experience a fully integrated hardware-software ecosystem designed to eliminate friction in library operations.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8 group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-brand-cyan/30 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Platform Statistics */}
          <section id="statistics" className="py-16 mb-20 border-y border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/10 via-brand-purple/5 to-transparent pointer-events-none"></div>
            <div className="flex flex-wrap justify-between gap-8 text-center relative z-10 px-4">
              <div className="flex-1 min-w-[150px]">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">12k+</div>
                <div className="text-sm text-brand-cyan uppercase tracking-wider font-medium">Digital Assets</div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">4.5k</div>
                <div className="text-sm text-brand-purple uppercase tracking-wider font-medium">Active Students</div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">&lt;2s</div>
                <div className="text-sm text-brand-blue uppercase tracking-wider font-medium">Checkout Time</div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">24/7</div>
                <div className="text-sm text-brand-cyan uppercase tracking-wider font-medium">System Uptime</div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/40 backdrop-blur-lg pt-16 pb-8 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="text-brand-cyan w-6 h-6" />
                <span className="font-heading font-bold text-xl tracking-tight text-white">VAR <span className="font-light text-gray-400">Library</span></span>
              </div>
              <p className="text-sm text-gray-500 max-w-xs text-center md:text-left">The next-generation smart campus ecosystem built for the future of education.</p>
            </div>
            
            <div className="flex gap-16 text-sm">
              <div className="flex flex-col gap-3">
                <h4 className="text-white font-semibold mb-2 tracking-wider uppercase text-xs">Platform</h4>
                <Link to="/student-dashboard" className="text-gray-400 hover:text-brand-cyan transition-colors">Students</Link>
                <Link to="/librarian-dashboard" className="text-gray-400 hover:text-brand-cyan transition-colors">Librarians</Link>
                <Link to="/qr-scanner" className="text-gray-400 hover:text-brand-cyan transition-colors">QR Scanner</Link>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="text-white font-semibold mb-2 tracking-wider uppercase text-xs">Hackathon</h4>
                <span className="text-gray-400">SIH Prototype</span>
                <span className="text-gray-400">Mock Data Mode</span>
              </div>
            </div>
          </div>
          <div className="text-center text-xs text-gray-600 border-t border-white/10 pt-8">
            &copy; {new Date().getFullYear()} VAR Library. Built for Smart India Hackathon.
          </div>
        </div>
      </footer>
    </div>
  );
}
