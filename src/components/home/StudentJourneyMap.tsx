import { motion } from 'framer-motion';
import { GraduationCap, AlertTriangle, Target, CheckCircle2 } from 'lucide-react';

const timeline = [
  {
    year: "First Year",
    theme: "Exploration & Fundamentals",
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    iconColor: "text-blue-400",
    goals: ["Learn a programming language (C++/Java/Python)", "Explore different domains (Web, AI, App)", "Join college clubs and tech communities"],
    mistakes: ["Watching tutorials without building (Tutorial Hell)", "Worrying about placements too early", "Not networking with seniors"]
  },
  {
    year: "Second Year",
    theme: "Skill Building & Portfolio",
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    iconColor: "text-purple-400",
    goals: ["Pick one domain and master it (e.g. MERN stack)", "Build 2-3 solid portfolio projects", "Start learning Data Structures & Algorithms (DSA)"],
    mistakes: ["Learning too many things at once", "Not putting code on GitHub", "Ignoring core CS subjects"]
  },
  {
    year: "Third Year",
    theme: "Internships & Open Source",
    color: "from-green-500 to-emerald-500",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
    iconColor: "text-green-400",
    goals: ["Apply for 2-month summer internships", "Contribute to Open Source (GSoC/Hacktoberfest)", "Start competitive programming or advanced DSA"],
    mistakes: ["Not optimizing LinkedIn & Resume", "Fear of applying because 'I am not ready'", "Stopping project building"]
  },
  {
    year: "Final Year",
    theme: "Placements & Specialization",
    color: "from-red-500 to-orange-500",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    iconColor: "text-red-400",
    goals: ["Daily mock interviews and problem-solving", "Apply to full-time roles and startups", "Build a complex, production-ready capstone project"],
    mistakes: ["Losing consistency due to rejection", "Not reaching out for referrals", "Settling for less due to peer pressure"]
  }
];

const StudentJourneyMap = () => {
  return (
    <section className="relative z-10 py-32 max-w-5xl mx-auto px-4">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-black mb-4">The Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Student Journey</span></h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">A battle-tested roadmap from freshman to full-time engineer. Avoid the common traps and focus on what actually matters.</p>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 rounded-full hidden md:block"></div>

        <div className="flex flex-col gap-12">
          {timeline.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col md:flex-row gap-8 items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-background-dark border-4 border-white/20 -translate-x-1/2 z-10 hidden md:flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${step.color}`}></div>
              </div>

              {/* Content Card */}
              <div className="w-full md:w-1/2 p-1">
                <div className={`p-8 rounded-[2rem] glass-card border ${step.border} ${step.bg} relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500`}>
                  <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${step.color} rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-background-dark/50 flex items-center justify-center border border-white/10">
                      <GraduationCap className={`w-6 h-6 ${step.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white">{step.year}</h3>
                      <p className={`text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r ${step.color}`}>{step.theme}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 text-white font-bold mb-3"><Target className="w-4 h-4 text-green-400" /> Focus & Goals</h4>
                      <ul className="space-y-2">
                        {step.goals.map((goal, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-400/70 shrink-0 mt-0.5" />
                            <span>{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-background-dark/50 border border-red-500/20">
                      <h4 className="flex items-center gap-2 text-red-400 font-bold mb-2 text-sm"><AlertTriangle className="w-4 h-4" /> Common Mistakes to Avoid</h4>
                      <ul className="space-y-2">
                        {step.mistakes.map((mistake, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-400 text-sm">
                            <span className="text-red-500/50 font-black shrink-0 mt-0.5">×</span>
                            <span>{mistake}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>
              </div>

              {/* Empty space for alternating layout */}
              <div className="hidden md:block w-1/2"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentJourneyMap;
