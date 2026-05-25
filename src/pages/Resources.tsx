import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, FileText, Download, PlayCircle, Code, Search, Bookmark } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const resources = [
  { id: 1, type: 'PDF', title: 'Top 100 DSA Patterns', category: 'DSA', icon: FileText, downloads: '1.2k', color: 'text-rose-400', glow: 'bg-rose-400' },
  { id: 2, type: 'Cheatsheet', title: 'React Performance Hooks', category: 'Web Dev', icon: Code, downloads: '850', color: 'text-blue-400', glow: 'bg-blue-400' },
  { id: 3, type: 'Template', title: 'FAANG Resume Template', category: 'Career', icon: FileText, downloads: '5k+', color: 'text-green-400', glow: 'bg-green-400' },
  { id: 4, type: 'Course', title: 'Machine Learning Basics', category: 'AI/ML', icon: PlayCircle, downloads: '3k+', color: 'text-purple-400', glow: 'bg-purple-400' },
  { id: 5, type: 'Notes', title: 'System Design Interview', category: 'Backend', icon: BookOpen, downloads: '2k+', color: 'text-orange-400', glow: 'bg-orange-400' },
  { id: 6, type: 'Cheatsheet', title: 'Git & GitHub Commands', category: 'Tools', icon: Code, downloads: '4k+', color: 'text-cyan-400', glow: 'bg-cyan-400' },
];

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web Dev', 'AI/ML', 'DSA', 'Career', 'Backend', 'Tools'];

  const filteredResources = resources.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || res.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16 relative">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[50vw] h-[20vw] bg-secondary/20 blur-[100px] rounded-full pointer-events-none -z-10"></motion.div>
        
        <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-sm font-bold tracking-widest uppercase mb-6">
          <BookOpen className="w-4 h-4" /> Premium Library
        </motion.span>
        
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black mb-6">
          The <span className="text-gradient">Resource</span> Vault
        </motion.h1>
        
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
          Free access to elite cheat sheets, FAANG resume templates, and curated notes. Everything you need to crack your next interview.
        </motion.p>
      </div>

      {/* Search & Filters */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="mb-12 space-y-6">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for notes, sheets, or templates..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-surface-dark border border-white/10 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all shadow-inner"
          />
        </div>

        <div className="flex gap-3 justify-center flex-wrap">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-secondary text-white shadow-[0_0_15px_rgba(112,0,255,0.4)]' 
                  : 'glass-card border border-white/10 text-gray-400 hover:text-white hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredResources.map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.03} className="h-full">
                <div className="glass-card p-6 rounded-[2rem] border border-white/5 hover:border-white/20 h-full relative overflow-hidden group cursor-pointer">
                  <div className={`absolute -right-10 -top-10 w-32 h-32 ${res.glow}/10 rounded-full blur-[40px] group-hover:${res.glow}/30 transition-colors duration-500`}></div>
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className={`w-12 h-12 rounded-xl bg-background-dark border border-white/5 flex items-center justify-center shadow-lg ${res.color}`}>
                      <res.icon className="w-6 h-6" />
                    </div>
                    <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors text-gray-400 hover:text-white">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mb-4 relative z-10">
                    <span className={`text-xs font-bold px-2 py-1 rounded bg-white/5 ${res.color} border border-white/5 mb-3 inline-block`}>
                      {res.type}
                    </span>
                    <h3 className="text-xl font-bold text-white leading-tight">{res.title}</h3>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 relative z-10">
                    <div className="text-sm font-medium text-gray-500">
                      {res.category} • {res.downloads} downloads
                    </div>
                    <button className="text-white hover:text-secondary transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Resources;
