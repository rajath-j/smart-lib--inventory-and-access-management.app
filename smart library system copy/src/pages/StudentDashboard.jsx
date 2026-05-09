import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Wallet, User, Calendar, AlertCircle, BookOpen, Clock, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock Data
const BOOKS = [
  { id: 1, title: 'Database Management Systems', author: 'Raghu Ramakrishnan', category: 'Databases', available: true, cover: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&q=80' },
  { id: 2, title: 'Operating Systems', author: 'Abraham Silberschatz', category: 'Systems', available: false, due: '2026-05-12', cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80' },
  { id: 3, title: 'Computer Networks', author: 'Andrew S. Tanenbaum', category: 'Networks', available: true, cover: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80' },
  { id: 4, title: 'Artificial Intelligence Basics', author: 'Stuart Russell', category: 'AI', available: true, cover: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80' },
  { id: 5, title: 'Data Structures and Algorithms', author: 'Thomas H. Cormen', category: 'Algorithms', available: false, due: '2026-05-15', cover: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&q=80' },
];

const CATEGORIES = ['All', 'Programming', 'AI', 'Networks', 'Databases', 'Algorithms', 'Systems'];

export default function StudentDashboard() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [toast, setToast] = useState(null);

  const filteredBooks = BOOKS.filter(book => {
    const matchesCategory = activeCategory === 'All' || book.category === activeCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-brand-darker font-sans text-white pb-20">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] right-[-5%] w-[400px] h-[400px] bg-brand-purple/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Navbar Area */}
      <nav className="glass-panel sticky top-0 z-40 border-t-0 border-x-0 rounded-none px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="text-brand-cyan w-6 h-6" />
            <span className="font-heading font-bold text-xl">VAR <span className="font-light text-gray-400 hidden sm:inline">Library</span></span>
          </Link>
          
          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search books, authors, or ISBN..." 
                className="input-field pl-10 py-2 text-sm bg-white/5 border-white/10 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-cyan rounded-full animate-pulse"></span>
            </button>
            <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium">Alex Mercer</div>
                <div className="text-xs text-brand-cyan">STU1024</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <User className="text-white w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-8">
        
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-8">
          
          {/* Welcome & Wallet */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 glass-panel p-6 bg-gradient-to-br from-brand-panel to-brand-blue/10 border-brand-cyan/20 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/4"></div>
              <h2 className="text-2xl font-bold mb-2 relative z-10">Welcome back, Alex!</h2>
              <p className="text-gray-400 text-sm max-w-md relative z-10 mb-6">You have 2 books due this week. Explore new arrivals in Artificial Intelligence and Systems.</p>
              <Link to="/qr-scanner" className="btn-primary inline-flex items-center text-sm py-2 px-4 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <QrCode className="w-4 h-4 mr-2" /> Scan to Borrow
              </Link>
            </div>
            
            <div className="glass-panel p-6 flex flex-col justify-between group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Wallet className="text-brand-purple w-5 h-5" />
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-red-500/20 text-red-400 rounded-md border border-red-500/20 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Fine Due
                </span>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Library Wallet</div>
                <div className="text-3xl font-bold text-white mb-3">₹45.00</div>
                <button 
                  onClick={() => showToast("Redirecting to UPI payment gateway...")}
                  className="w-full py-2 bg-brand-purple/20 hover:bg-brand-purple text-brand-purple hover:text-white transition-all text-xs rounded-lg font-medium border border-brand-purple/30 group-hover:border-brand-purple"
                >
                  Pay Fine via UPI
                </button>
              </div>
            </div>
          </div>

          {/* Active Loans */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Active Loans</h3>
              <a href="#" className="text-sm text-brand-cyan hover:underline">View History</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-4 flex gap-4 border-red-500/30 bg-red-500/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 blur-[20px]"></div>
                <div className="w-16 h-24 bg-gray-800 rounded shadow-md overflow-hidden flex-shrink-0">
                  <img src={BOOKS[1].cover} alt="Cover" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <h4 className="font-medium text-sm leading-tight mb-1 text-white">Operating Systems</h4>
                  <div className="text-xs text-gray-400 mb-3">Abraham Silberschatz</div>
                  <div className="flex items-center gap-1 text-xs text-red-400 font-medium">
                    <AlertCircle className="w-3 h-3" /> Overdue by 2 days
                  </div>
                </div>
              </div>
              <div className="glass-card p-4 flex gap-4">
                <div className="w-16 h-24 bg-gray-800 rounded shadow-md overflow-hidden flex-shrink-0">
                  <img src={BOOKS[4].cover} alt="Cover" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <h4 className="font-medium text-sm leading-tight mb-1 text-white">Data Structures and Algorithms</h4>
                  <div className="text-xs text-gray-400 mb-3">Thomas H. Cormen</div>
                  <div className="flex items-center gap-1 text-xs text-brand-cyan font-medium">
                    <Calendar className="w-3 h-3" /> Due in 3 days
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Browse Library */}
          <div>
            <div className="flex items-center justify-between mb-6 mt-4">
              <h3 className="text-xl font-bold">Browse Library</h3>
            </div>
            
            {/* Filter Chips */}
            <div className="flex overflow-x-auto gap-2 pb-4 scrollbar-hide mb-4 -mx-6 px-6 sm:mx-0 sm:px-0">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeCategory === category ? 'bg-brand-cyan text-brand-dark shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'glass-panel text-gray-400 hover:text-white hover:bg-white/10 border-white/5'}`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Books Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredBooks.map((book, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  key={book.id} 
                  className="glass-card group flex flex-col overflow-hidden cursor-pointer"
                  onClick={() => setSelectedBook(book)}
                >
                  <div className="aspect-[2/3] relative overflow-hidden bg-gray-900">
                    <img src={book.cover} alt={book.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-2 right-2">
                      {book.available ? (
                        <span className="px-2 py-1 bg-green-500/80 backdrop-blur text-white text-[10px] uppercase font-bold rounded">Available</span>
                      ) : (
                        <span className="px-2 py-1 bg-red-500/80 backdrop-blur text-white text-[10px] uppercase font-bold rounded">Checked Out</span>
                      )}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[10px] text-brand-cyan uppercase tracking-wider mb-1">{book.category}</div>
                    <h4 className="font-bold text-sm mb-1 line-clamp-2 leading-tight">{book.title}</h4>
                    <div className="text-xs text-gray-400 mb-4">{book.author}</div>
                    <div className="mt-auto pt-2 border-t border-white/5 flex gap-2">
                      {book.available ? (
                        <button className="flex-1 py-1.5 text-xs font-medium bg-brand-cyan/10 text-brand-cyan rounded border border-brand-cyan/20 hover:bg-brand-cyan hover:text-brand-dark transition-colors">
                          Borrow
                        </button>
                      ) : (
                        <button className="flex-1 py-1.5 text-xs font-medium bg-brand-purple/10 text-brand-purple rounded border border-brand-purple/20 hover:bg-brand-purple hover:text-white transition-colors">
                          Reserve
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar (Recommendations/Activity) */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          <div className="glass-panel p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-brand-blue" /> Timeline Activity</h3>
            <div className="relative border-l border-white/10 ml-3 space-y-6 pb-2">
              <div className="relative pl-6">
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-[0_0_8px_rgba(0,240,255,0.8)]"></div>
                <div className="text-xs text-gray-400 mb-1">2 hours ago</div>
                <div className="text-sm">Reserved <span className="text-white font-medium">Artificial Intelligence Basics</span></div>
              </div>
              <div className="relative pl-6">
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                <div className="text-xs text-gray-400 mb-1">Yesterday</div>
                <div className="text-sm">Returned <span className="text-white font-medium">Computer Networks</span></div>
              </div>
              <div className="relative pl-6">
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                <div className="text-xs text-gray-400 mb-1">May 5, 2026</div>
                <div className="text-sm">Fine generated for <span className="text-white font-medium">Operating Systems</span></div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 bg-gradient-to-b from-brand-panel to-brand-purple/5">
            <h3 className="font-bold text-lg mb-4 text-gradient-purple">AI Recommended</h3>
            <div className="flex flex-col gap-4">
              {[BOOKS[2], BOOKS[3]].map(book => (
                <div key={`rec-${book.id}`} className="flex gap-3 group cursor-pointer" onClick={() => setSelectedBook(book)}>
                  <div className="w-12 h-16 bg-gray-800 rounded shadow overflow-hidden flex-shrink-0">
                    <img src={book.cover} alt="Cover" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-medium text-sm leading-tight mb-1 text-white group-hover:text-brand-purple transition-colors">{book.title}</h4>
                    <div className="text-xs text-gray-400">{book.author}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Simplified Book Details Modal (Inline for now) */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedBook(null)}
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-panel w-full max-w-3xl relative z-10 overflow-hidden flex flex-col md:flex-row border-brand-cyan/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <button 
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-white/10 text-white z-20 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="md:w-2/5 aspect-[3/4] md:aspect-auto bg-gray-900 relative">
                <img src={selectedBook.cover} alt="Cover" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-brand-darker"></div>
              </div>
              
              <div className="md:w-3/5 p-8 flex flex-col relative z-10 bg-brand-darker md:bg-transparent">
                <div className="text-xs text-brand-cyan uppercase tracking-wider mb-2 font-medium">{selectedBook.category}</div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">{selectedBook.title}</h2>
                <div className="text-gray-400 mb-6">{selectedBook.author}</div>
                
                <div className="flex items-center gap-6 mb-8">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Status</div>
                    {selectedBook.available ? (
                      <div className="text-green-400 font-medium flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span> On Shelf</div>
                    ) : (
                      <div className="text-red-400 font-medium flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-400"></span> Issued</div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Location</div>
                    <div className="text-white font-medium">Aisle 4, Row B</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Rating</div>
                    <div className="text-white font-medium">4.8/5.0</div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-400 mb-8 leading-relaxed line-clamp-3">
                  This comprehensive text provides a modern introduction to the subject, balancing theory and practice. It covers foundational concepts as well as recent developments, making it essential reading for both students and practitioners.
                </p>
                
                <div className="mt-auto flex gap-4">
                  {selectedBook.available ? (
                    <>
                      <button 
                        onClick={() => {
                          showToast(`Initiating QR borrow for ${selectedBook.title}`);
                          setTimeout(() => setSelectedBook(null), 1000);
                        }}
                        className="btn-primary flex-1 py-3"
                      >
                        Scan & Borrow
                      </button>
                      <button className="btn-secondary px-6">
                        Bookmark
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => {
                          showToast(`Successfully joined waitlist for ${selectedBook.title}`);
                          setTimeout(() => setSelectedBook(null), 1000);
                        }}
                        className="btn-primary flex-1 py-3 !from-brand-purple !to-brand-blue"
                      >
                        Join Waitlist
                      </button>
                      <button className="btn-secondary px-6 text-brand-purple border-brand-purple/50 hover:bg-brand-purple/10">
                        Similar Books
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 z-50 glass-panel border-brand-cyan py-3 px-6 shadow-[0_10px_40px_rgba(0,240,255,0.2)] flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></div>
            <span className="font-medium text-sm">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Add a simple mock component for QrCode missing import
function QrCode(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="5" height="5" x="3" y="3" rx="1"/>
      <rect width="5" height="5" x="16" y="3" rx="1"/>
      <rect width="5" height="5" x="3" y="16" rx="1"/>
      <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
      <path d="M21 21v.01"/>
      <path d="M12 7v3a2 2 0 0 1-2 2H7"/>
      <path d="M3 12h.01"/>
      <path d="M12 3h.01"/>
      <path d="M12 16v.01"/>
      <path d="M16 12h1"/>
      <path d="M21 12v.01"/>
      <path d="M12 21v-1"/>
    </svg>
  );
}
