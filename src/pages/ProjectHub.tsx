import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Code, PenTool, Layout, Terminal, ExternalLink, Zap, Target, PlusCircle } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    id: 1,
    title: "EcoTrack: Carbon Footprint App",
    roleNeeded: "Frontend Developer",
    icon: Layout,
    color: "text-green-400",
    bgGlow: "bg-green-400",
    techStack: ["React Native", "Tailwind", "Firebase"],
    stage: "Prototyping",
    spotsLeft: 2,
    desc: "Building a mobile app to help college students track and reduce their daily carbon footprint through gamification.",
  },
  {
    id: 2,
    title: "AI Resume ATS Scorer",
    roleNeeded: "AI/ML Engineer",
    icon: Terminal,
    color: "text-purple-400",
    bgGlow: "bg-purple-400",
    techStack: ["Python", "FastAPI", "OpenAI API"],
    stage: "Development",
    spotsLeft: 1,
    desc: "An open-source tool that parses student resumes and scores them against job descriptions using LLMs.",
  },
  {
    id: 3,
    title: "FinTech Hackathon Team",
    roleNeeded: "UI/UX Designer",
    icon: PenTool,
    color: "text-pink-400",
    bgGlow: "bg-pink-400",
    techStack: ["Figma", "Protopie", "User Research"],
    stage: "Ideation",
    spotsLeft: 1,
    desc: "Looking for a killer designer to join our 4-person team for the upcoming Global FinTech Hackathon.",
  },
  {
    id: 4,
    title: "Web3 Campus DAO",
    roleNeeded: "Full Stack Dev",
    icon: Code,
    color: "text-blue-400",
    bgGlow: "bg-blue-400",
    techStack: ["Next.js", "Solidity", "Tailwind"],
    stage: "MVP Phase",
    spotsLeft: 3,
    desc: "Creating a decentralized voting system for college technical clubs to manage event funds transparently.",
  }
];

const ProjectHub = () => {
  const [filter, setFilter] = useState('All');
  
  const filters = ['All', 'Need Frontend', 'Need Backend', 'Need AI', 'Need Designer', 'Hackathon'];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16 relative">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[60vw] h-[20vw] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10"></motion.div>
        
        <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-6">
          <Users className="w-4 h-4" /> Open Source & Startups
        </motion.span>
        
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black mb-6">
          Find Your <span className="text-gradient">Dream Team</span>
        </motion.h1>
        
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
          Stop building alone. Join ambitious student projects, find hackathon teammates, or recruit builders for your own startup idea.
        </motion.p>
      </div>

      {/* Action Bar */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
        <div className="flex gap-3 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto hide-scrollbar">
          {filters.map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all duration-300 ${
                filter === f 
                  ? 'bg-white text-background-dark shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                  : 'glass-card border border-white/10 text-gray-400 hover:text-white hover:border-white/30'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        
        <button className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105 transition-transform flex items-center justify-center gap-2">
          <PlusCircle className="w-5 h-5" /> Post a Project
        </button>
      </motion.div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000} className="h-full">
                <div className="glass-card p-8 rounded-[2rem] border border-white/10 hover:border-white/30 h-full flex flex-col relative overflow-hidden group">
                  
                  {/* Glowing background orb */}
                  <div className={`absolute -right-20 -top-20 w-64 h-64 ${project.bgGlow}/10 rounded-full blur-[60px] group-hover:${project.bgGlow}/30 transition-colors duration-700`}></div>
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-background-dark border border-white/10 flex items-center justify-center shadow-lg ${project.color}`}>
                      <project.icon className="w-7 h-7" />
                    </div>
                    <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold tracking-wider uppercase text-gray-300 flex items-center gap-2">
                      <Target className="w-3 h-3 text-primary" /> {project.stage}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{project.title}</h3>
                  <p className="text-gray-400 mb-6 flex-1 relative z-10">{project.desc}</p>
                  
                  <div className="space-y-4 mb-8 relative z-10">
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Looking For</span>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/30 text-primary rounded-lg text-sm font-bold">
                        <Zap className="w-4 h-4" /> {project.roleNeeded}
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Tech Stack</span>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map(tech => (
                          <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300 font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/10 relative z-10">
                    <div className="flex items-center -space-x-3">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-background-dark bg-gray-800 flex items-center justify-center overflow-hidden shadow-sm">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${project.id}${i}`} alt="avatar" className="w-full h-full" />
                        </div>
                      ))}
                      <div className="w-10 h-10 rounded-full border-2 border-background-dark bg-surface-dark flex items-center justify-center text-xs font-bold text-gray-400">
                        +{project.spotsLeft}
                      </div>
                    </div>
                    
                    <a 
                      href={`https://wa.me/918900500157?text=Hi!%20I'm%20interested%20in%20joining%20the%20${encodeURIComponent(project.title)}%20project%20as%20a%20${encodeURIComponent(project.roleNeeded)}.`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 bg-white text-background-dark font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    >
                      Join Team <ExternalLink className="w-4 h-4" />
                    </a>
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

export default ProjectHub;
