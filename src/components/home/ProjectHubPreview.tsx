import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Code, PenTool, ExternalLink, Shield } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    title: "EcoTrack Mobile App",
    type: "Open Source",
    color: "from-green-500/20 to-green-500/5",
    border: "border-green-500/20",
    tags: ["React Native", "Node.js"],
    lookingFor: [
      { role: "Frontend", icon: Code, color: "text-blue-400", bg: "bg-blue-400/10" },
      { role: "UI Designer", icon: PenTool, color: "text-pink-400", bg: "bg-pink-400/10" }
    ]
  },
  {
    title: "Web3 Defi Dashboard",
    type: "Hackathon",
    color: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/20",
    tags: ["Solidity", "Next.js"],
    lookingFor: [
      { role: "Smart Contract", icon: Shield, color: "text-purple-400", bg: "bg-purple-400/10" },
    ]
  }
];

const ProjectHubPreview = () => {
  return (
    <section className="relative z-10 py-32 bg-white/5 border-y border-white/10 scroll-reveal">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Interactive Preview Cards */}
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-secondary/10 blur-[100px] pointer-events-none z-0"></div>
            
            <div className="flex flex-col gap-6 relative z-10">
              {projects.map((proj, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, type: "spring" }}
                  className={`ml-${idx * 8} md:ml-${idx * 16}`}
                >
                  <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02}>
                    <div className={`p-6 rounded-[2rem] glass-card bg-gradient-to-br ${proj.color} border ${proj.border} shadow-2xl`}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-xs font-bold px-2 py-1 rounded bg-white/10 text-white mb-2 inline-block">
                            {proj.type}
                          </span>
                          <h3 className="text-xl font-bold text-white">{proj.title}</h3>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mb-6">
                        {proj.tags.map(t => (
                          <span key={t} className="text-xs font-medium text-gray-400 bg-background-dark/50 px-2 py-1 rounded">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="border-t border-white/10 pt-4">
                        <p className="text-xs text-gray-500 font-bold mb-2 uppercase tracking-wider">Looking For</p>
                        <div className="flex gap-3">
                          {proj.lookingFor.map((role, i) => (
                            <div key={i} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${role.bg} ${role.color} border border-white/5`}>
                              <role.icon className="w-3 h-3" />
                              <span className="text-xs font-bold">{role.role}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Tilt>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Copy */}
          <div className="text-center lg:text-left relative z-10">
            <motion.span 
              initial={{ y: 20, opacity: 0 }} 
              whileInView={{ y: 0, opacity: 1 }} 
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-sm font-bold tracking-widest uppercase mb-6"
            >
              <Users className="w-4 h-4" /> Project Collaboration
            </motion.span>
            
            <motion.h2 
              initial={{ y: 20, opacity: 0 }} 
              whileInView={{ y: 0, opacity: 1 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black mb-6"
            >
              Don't build alone. <br/> <span className="text-gradient">Find your team.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }} 
              whileInView={{ y: 0, opacity: 1 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400 font-medium mb-10 max-w-xl mx-auto lg:mx-0"
            >
              Join startups, open-source projects, and hackathon teams. Filter by tech stack and role, and connect directly with founders via WhatsApp.
            </motion.p>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }} 
              whileInView={{ y: 0, opacity: 1 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/projects" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-background-dark rounded-xl font-bold hover:scale-105 transition-transform shadow-xl">
                Browse Active Projects <ExternalLink className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProjectHubPreview;
