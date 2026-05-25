import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Zap, Target, Briefcase } from 'lucide-react';

const tips = [
  {
    icon: Lightbulb,
    category: "Coding Tip",
    title: "Master One Language First",
    content: "Don't jump between 5 different languages. Master C++, Java, or Python first to deeply understand DSA and Object-Oriented Programming before moving on.",
    color: "text-yellow-400"
  },
  {
    icon: Briefcase,
    category: "Career Advice",
    title: "Projects > Certificates",
    content: "Recruiters care more about what you have built than what certificates you hold. Spend 80% of your time building real-world projects and 20% on tutorials.",
    color: "text-blue-400"
  },
  {
    icon: Target,
    category: "Placement Hack",
    title: "The ATS Resume Secret",
    content: "Keep your resume single-column, remove photos, and include exact keywords from the job description. Most resumes are rejected by bots, not humans.",
    color: "text-green-400"
  },
  {
    icon: Zap,
    category: "Productivity",
    title: "The Pomodoro Technique",
    content: "Code for 50 minutes, step away for 10 minutes. This prevents burnout and keeps your brain fresh when solving complex logical bugs.",
    color: "text-purple-400"
  }
];

const DailyTips = () => {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 8000); // Rotate every 8 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative z-10 py-24 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Copy */}
        <div>
          <motion.div initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className="inline-flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-2xl mb-6">
            <Lightbulb className="w-8 h-8 text-yellow-400 animate-pulse" />
          </motion.div>
          <motion.h2 initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-black mb-6">
            Level up with <span className="text-gradient">Daily Tips</span>
          </motion.h2>
          <motion.p initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-xl text-gray-400 font-medium mb-8">
            Return every day for bite-sized, high-impact career hacks curated by industry experts from FAANG and top startups.
          </motion.p>
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background-dark bg-gray-800 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=expert${i}`} alt="expert" className="w-full h-full" />
                </div>
              ))}
            </div>
            <span className="text-sm font-bold text-gray-400">Curated by 50+ Mentors</span>
          </motion.div>
        </div>

        {/* Right Side: Rotating Card */}
        <div className="relative h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTip}
              initial={{ opacity: 0, x: 50, rotateY: 20 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -50, rotateY: -20 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="absolute inset-0 glass-card p-8 md:p-10 rounded-[2.5rem] border border-white/10 flex flex-col justify-center"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-xl bg-white/5 border border-white/10`}>
                  {(() => {
                    const Icon = tips[currentTip].icon;
                    return <Icon className={`w-6 h-6 ${tips[currentTip].color}`} />;
                  })()}
                </div>
                <span className={`text-sm font-black tracking-widest uppercase ${tips[currentTip].color}`}>
                  {tips[currentTip].category}
                </span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {tips[currentTip].title}
              </h3>
              
              <p className="text-gray-400 text-lg leading-relaxed font-medium">
                "{tips[currentTip].content}"
              </p>

              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5 rounded-b-[2.5rem] overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 8, ease: "linear" }}
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default DailyTips;
