import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Layout, Terminal, PenTool, Code, ExternalLink, Zap, PlusCircle } from 'lucide-react';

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

      <div className="max-w-3xl mx-auto divide-y divide-white/10 border-t border-white/10">
        <AnimatePresence>
          {projects.map((project, idx) => (
            <motion.a
              key={project.id}
              href={`https://wa.me/918900500157?text=Hi!%20I'm%20interested%20in%20joining%20the%20${encodeURIComponent(project.title)}%20project%20as%20a%20${encodeURIComponent(project.roleNeeded)}.`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group flex items-center justify-between py-5 px-2 hover:px-4 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <span className={`w-2 h-2 rounded-full ${project.bgGlow}`}></span>
                <div>
                  <h3 className="text-base font-semibold text-white">{project.title}</h3>
                  <p className="text-sm text-gray-500">{project.roleNeeded} · {project.stage}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs text-gray-500">{project.techStack.join(' / ')}</span>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProjectHub;