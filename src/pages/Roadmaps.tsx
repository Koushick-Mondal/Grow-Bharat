import { motion } from 'framer-motion';
import { Compass, Code, Database, Shield, Smartphone, Palette, BrainCircuit, ArrowRight, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import Tilt from 'react-parallax-tilt';

const roadmaps = [
  { id: 'full-stack', title: 'Full Stack Development', icon: Code, color: 'text-primary', glow: 'shadow-[0_0_40px_rgba(0,240,255,0.2)]', bg: 'bg-primary', desc: 'Master the MERN stack, Next.js, and build globally scalable web architectures.', steps: 15, duration: '6 Months' },
  { id: 'ai-ml', title: 'AI & Machine Learning', icon: BrainCircuit, color: 'text-secondary', glow: 'shadow-[0_0_40px_rgba(112,0,255,0.2)]', bg: 'bg-secondary', desc: 'Build intelligent LLM applications, deep neural networks, and AI agents.', steps: 12, duration: '5 Months' },
  { id: 'cybersecurity', title: 'Cyber Defense', icon: Shield, color: 'text-accent', glow: 'shadow-[0_0_40px_rgba(255,0,85,0.2)]', bg: 'bg-accent', desc: 'Advanced ethical hacking, zero-day vulnerabilities, and cryptography.', steps: 10, duration: '4 Months' },
  { id: 'data-science', title: 'Data Analytics', icon: Database, color: 'text-green-400', glow: 'shadow-[0_0_40px_rgba(74,222,128,0.2)]', bg: 'bg-green-400', desc: 'Predictive modeling, big data pipelines, and deep statistical analysis.', steps: 14, duration: '5 Months' },
  { id: 'app-dev', title: 'Mobile Engineering', icon: Smartphone, color: 'text-orange-400', glow: 'shadow-[0_0_40px_rgba(251,146,60,0.2)]', bg: 'bg-orange-400', desc: 'Ship cross-platform native applications using Flutter and React Native.', steps: 11, duration: '3 Months' },
  { id: 'ui-ux', title: 'Product Design', icon: Palette, color: 'text-pink-400', glow: 'shadow-[0_0_40px_rgba(244,114,182,0.2)]', bg: 'bg-pink-400', desc: 'Design systems, micro-interactions, and premium glassmorphic UI.', steps: 8, duration: '2 Months' }
];

const Roadmaps = () => {
  return (
    <div className="min-h-screen relative overflow-hidden py-20 px-4">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[20%] w-[50vw] h-[50vw] bg-secondary/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-black tracking-widest uppercase mb-8"
          >
            <Compass className="w-4 h-4" /> Neural Paths
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white"
          >
            Choose Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-[pulse-glow_4s_linear_infinite]">
              Destiny
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 font-medium"
          >
            Hyper-optimized, AI-generated curriculum tracks designed to turn you into an elite engineer in record time.
          </motion.p>
        </div>

        {/* Action Bar */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6 mb-16 bg-white/5 border border-white/10 p-4 rounded-3xl backdrop-blur-xl"
        >
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-2xl bg-white text-background-dark font-black shadow-[0_0_20px_rgba(255,255,255,0.2)]">Explore All Tracks</button>
            <button className="px-6 py-3 rounded-2xl text-white font-bold hover:bg-white/10 transition-colors border border-transparent hover:border-white/20">Saved (0)</button>
          </div>
          <Link to="/roadmaps/generate" className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary/10 text-primary border border-primary/30 font-bold hover:bg-primary hover:text-background-dark transition-all duration-300">
            <Zap className="w-5 h-5" /> Auto-Generate with AI
          </Link>
        </motion.div>

        {/* 3D Bento Grid Roadmaps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roadmaps.map((roadmap, idx) => (
            <motion.div
              key={roadmap.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (idx * 0.1), type: 'spring', stiffness: 100 }}
            >
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={1500} scale={1.02} transitionSpeed={1000} className="h-full cursor-none">
                <a href={`https://wa.me/918900500157?text=Hi!%20I'm%20interested%20in%20the%20${encodeURIComponent(roadmap.title)}%20roadmap.`} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <div className={`relative h-full p-8 rounded-[2rem] glass-card border border-white/10 overflow-hidden group hover:border-${roadmap.bg.replace('bg-', '')}/50 transition-all duration-500`}>
                    
                    {/* Glowing Orb Background */}
                    <div className={`absolute -right-10 -top-10 w-48 h-48 ${roadmap.bg}/10 rounded-full blur-[50px] group-hover:${roadmap.bg}/30 transition-all duration-700 group-hover:scale-150`}></div>
                    
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <div className={`w-16 h-16 rounded-2xl ${roadmap.bg}/10 border border-${roadmap.bg.replace('bg-', '')}/20 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500 shadow-xl`}>
                        <roadmap.icon className={`w-8 h-8 ${roadmap.color}`} />
                      </div>
                      <div className="w-10 h-10 rounded-full border border-white/10 bg-surface-dark flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-300">
                        <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-background-dark transition-colors" />
                      </div>
                    </div>

                    {/* Content */}
                    <h2 className="text-3xl font-black mb-4 text-white relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-500 transition-all">
                      {roadmap.title}
                    </h2>
                    <p className="text-gray-400 font-medium mb-8 relative z-10 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {roadmap.desc}
                    </p>
                    
                    {/* Footer Metrics */}
                    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10 relative z-10">
                      <div className="flex items-center gap-2 text-sm font-bold text-gray-300">
                        <Target className="w-4 h-4 text-primary" /> {roadmap.steps} Modules
                      </div>
                      <div className="w-1 h-1 rounded-full bg-white/20"></div>
                      <div className="flex items-center gap-2 text-sm font-bold text-gray-300">
                        <Zap className="w-4 h-4 text-secondary" /> {roadmap.duration}
                      </div>
                    </div>

                  </div>
                </a>
              </Tilt>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Roadmaps;
