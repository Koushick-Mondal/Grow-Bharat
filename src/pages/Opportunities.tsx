import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building, MapPin, DollarSign, ExternalLink } from 'lucide-react';

const opportunitiesData: any[] = [];

const Opportunities = () => {
  const [filter, setFilter] = useState('All');

  const filteredData = filter === 'All' 
    ? opportunitiesData 
    : opportunitiesData.filter(opp => opp.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold mb-2">Latest Opportunities</h1>
          <p className="text-gray-500">Discover internships, hackathons, and open source programs.</p>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          {['All', 'Internships', 'Full-Time', 'Freelance', 'Open Source'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all duration-300 ${
                filter === f
                  ? 'bg-primary text-background-dark shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                  : 'glass-card border border-white/5 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filteredData.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative flex flex-col items-center justify-center py-32 px-4 text-center rounded-[3rem] glass-card border border-white/10 overflow-hidden group"
        >
          {/* Animated Background Effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[100px] group-hover:bg-primary/20 transition-all duration-1000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20vw] h-[20vw] bg-secondary/10 rounded-full blur-[80px] group-hover:bg-secondary/20 transition-all duration-1000 delay-100" />
          </div>

          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="relative z-10 w-24 h-24 mb-8 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(0,240,255,0.1)] backdrop-blur-xl group-hover:border-primary/30 group-hover:-translate-y-2 transition-all duration-500"
          >
            <Briefcase className="w-10 h-10 text-primary animate-[pulse-glow_4s_ease-in-out_infinite]" />
          </motion.div>

          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative z-10 text-4xl md:text-5xl font-black mb-6 text-white tracking-tight"
          >
            Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-[pulse-glow_4s_linear_infinite]">Tuned</span>
          </motion.h2>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative z-10 text-lg text-gray-400 max-w-xl mb-10 font-medium leading-relaxed"
          >
            We're currently curating elite opportunities for you. High-paying internships, global hackathons, and open-source programs are dropping soon.
          </motion.p>
          
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-3 backdrop-blur-md shadow-xl"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            Active Radar Scanning
          </motion.button>
        </motion.div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.map((opp, idx) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-2xl glass-card border border-white/5 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors"></div>
            
            {opp.isNew && (
              <div className="absolute top-4 right-4 px-2 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded">
                NEW
              </div>
            )}
            <div className="w-12 h-12 rounded-xl bg-background-dark border border-white/10 flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            
            <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{opp.title}</h3>
            <div className="flex items-center text-gray-400 mb-4">
              <Building className="w-4 h-4 mr-1" /> {opp.company}
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center text-sm">
                <MapPin className="w-4 h-4 mr-2 text-gray-400" /> {opp.location}
              </div>
              <div className="flex items-center text-sm">
                <DollarSign className="w-4 h-4 mr-2 text-gray-400" /> {opp.stipend || opp.prize}
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              View Details <ExternalLink className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
      )}
    </div>
  );
};

export default Opportunities;
