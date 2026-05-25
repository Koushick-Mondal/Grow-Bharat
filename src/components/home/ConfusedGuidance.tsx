import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Target, Briefcase, Zap, MessageSquare } from 'lucide-react';

const confusions = [
  {
    id: 1,
    title: "I don't know where to start",
    icon: HelpCircle,
    color: "text-blue-400",
    bg: "bg-blue-400",
    answer: "Every expert was once a beginner. Start by exploring our foundational roadmaps, or let a senior guide you step-by-step.",
    suggestion: "Explore Web Development or UI/UX first. They have the most visual and immediate feedback loops.",
    waMsg: "Hi! I am completely new and feeling lost. Where should I start?"
  },
  {
    id: 2,
    title: "I want an internship quickly",
    icon: Briefcase,
    color: "text-green-400",
    bg: "bg-green-400",
    answer: "To get an internship, you need 2 solid projects and a polished resume. We have seniors who can review your resume right now.",
    suggestion: "Focus on Frontend Development or Data Analytics.",
    waMsg: "Hi! I want to get an internship in the next 3 months. Can someone review my resume?"
  },
  {
    id: 3,
    title: "I am confused between AI & Web Dev",
    icon: Zap,
    color: "text-purple-400",
    bg: "bg-purple-400",
    answer: "Web Dev is great for immediate job opportunities. AI/ML is the future but requires strong math and patience. You can actually do both (AI integrated Web Apps)!",
    suggestion: "Start with Web Dev to build things, then transition into AI.",
    waMsg: "Hi! I am confused between pursuing AI/ML and Web Development. Can I get some advice?"
  },
  {
    id: 4,
    title: "I want to build a startup",
    icon: Target,
    color: "text-red-400",
    bg: "bg-red-400",
    answer: "Startups require solving real problems. You don't just need code, you need a team. Join our community to find co-founders.",
    suggestion: "Learn Full Stack Development to build your MVPs fast.",
    waMsg: "Hi! I have a startup idea but I don't know how to execute it or find co-founders."
  }
];

const getWaLink = (message: string) => `https://wa.me/918900500157?text=${encodeURIComponent(message)}`;

const ConfusedGuidance = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section className="relative z-10 py-32 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Feeling <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">Lost?</span> You are not alone.</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Pick the statement that resonates with you the most, and we'll show you exactly what to do next.</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {confusions.map((c) => (
          <motion.div 
            layout
            key={c.id} 
            onClick={() => setActiveId(activeId === c.id ? null : c.id)}
            className={`cursor-pointer rounded-[2rem] glass-card border transition-all duration-500 overflow-hidden ${activeId === c.id ? 'border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.1)]' : 'border-white/5 hover:border-white/20'}`}
          >
            <motion.div layout className="p-8 flex items-start gap-6">
              <div className={`w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 ${activeId === c.id ? 'scale-110' : ''} transition-transform`}>
                <c.icon className={`w-8 h-8 ${c.color}`} />
              </div>
              <div className="flex-1">
                <motion.h3 layout className="text-2xl font-bold text-white mb-2">{c.title}</motion.h3>
                
                <AnimatePresence>
                  {activeId === c.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4"
                    >
                      <p className="text-gray-300 leading-relaxed mb-4">{c.answer}</p>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-6">
                        <span className="text-sm font-bold text-gray-400 uppercase tracking-wider block mb-1">Recommendation</span>
                        <p className="text-white font-medium">{c.suggestion}</p>
                      </div>
                      <a href={getWaLink(c.waMsg)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl ${c.bg} text-background-dark font-black hover:scale-[1.02] transition-transform`}>
                        <MessageSquare className="w-5 h-5" /> Talk to a Mentor Now
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ConfusedGuidance;
