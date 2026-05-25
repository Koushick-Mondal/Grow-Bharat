import { motion } from 'framer-motion';
import { BookOpen, Bot, Award, MessageSquare } from 'lucide-react';

const getWaLink = (message: string) => `https://wa.me/918900500157?text=${encodeURIComponent(message)}`;

const ResourceVault = () => {
  return (
    <section className="relative z-10 py-32 bg-white/5 border-y border-white/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              Don't get lost in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Tutorial Hell.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Stop endlessly searching for courses. Talk directly to our mentors to discuss the absolute best free courses for high-paying jobs, the top certification paths, and the exact AI tools you need to crack any interview.
            </p>
            
            <a href={getWaLink("Hi! I want to talk to a mentor about the best free courses, certifications, and AI tools.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-background-dark rounded-xl font-black hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              <MessageSquare className="w-5 h-5" /> Talk to a Mentor Now
            </a>
          </motion.div>

          {/* Visual Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="p-8 rounded-[2rem] glass-card border border-blue-500/30 bg-blue-500/5 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6 border border-blue-500/30">
                <BookOpen className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">High-Paying Courses</h3>
              <p className="text-gray-400 text-sm">Curated free courses that actually land jobs.</p>
            </div>

            <div className="p-8 rounded-[2rem] glass-card border border-emerald-500/30 bg-emerald-500/5 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 sm:translate-y-8">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/30">
                <Award className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Top Certifications</h3>
              <p className="text-gray-400 text-sm">Know which certificates have real industry value.</p>
            </div>

            <div className="p-8 rounded-[2rem] glass-card border border-purple-500/30 bg-purple-500/5 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 sm:-translate-y-8 sm:col-span-2 md:col-span-1 max-w-sm mx-auto w-full">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/30">
                <Bot className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">AI Tools for Interviews</h3>
              <p className="text-gray-400 text-sm">Leverage AI to practice and crack tough interviews.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ResourceVault;
