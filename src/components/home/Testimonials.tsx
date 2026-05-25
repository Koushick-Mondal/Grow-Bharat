import { motion } from 'framer-motion';
import { Quote, Sparkles, Building, Briefcase } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul M.",
    role: "SDE Intern @ Amazon",
    story: "I was completely lost in my 2nd year. The backend roadmap and 1-on-1 mentorship here helped me crack my first FAANG internship!",
    color: "from-orange-500/20 to-orange-500/5",
    border: "border-orange-500/20",
    icon: Building
  },
  {
    name: "Sneha P.",
    role: "Freelance UI/UX Designer",
    story: "The UI/UX roadmap showed me exactly what to build for my portfolio. I just landed my first $1000 freelance client thanks to this community.",
    color: "from-pink-500/20 to-pink-500/5",
    border: "border-pink-500/20",
    icon: Sparkles
  },
  {
    name: "Aditya S.",
    role: "Winner @ Smart India Hackathon",
    story: "Found my hackathon team through the Project Hub! We built a Web3 app following the blockchain roadmap and actually won 1st place.",
    color: "from-blue-500/20 to-blue-500/5",
    border: "border-blue-500/20",
    icon: Briefcase
  },
  {
    name: "Priya K.",
    role: "Data Analyst @ Deloitte",
    story: "Transitioning from a non-tech background was scary, but the Data Science resources and the AI Chatbot mentor guided me step-by-step.",
    color: "from-green-500/20 to-green-500/5",
    border: "border-green-500/20",
    icon: Building
  }
];

const Testimonials = () => {
  return (
    <section className="relative z-10 py-32 overflow-hidden bg-background-dark/50">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <motion.span 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 text-sm font-bold tracking-widest uppercase mb-6"
        >
          <Sparkles className="w-4 h-4" /> Student Success
        </motion.span>
        <motion.h2 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black mb-4"
        >
          Don't just take our <span className="text-gradient">word for it</span>
        </motion.h2>
        <motion.p 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-400 max-w-2xl mx-auto font-medium"
        >
          Thousands of students are already building their dream careers using our roadmaps and community.
        </motion.p>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        {/* Left/Right Gradients for smooth fade */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background-dark to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background-dark to-transparent z-10 pointer-events-none"></div>

        <div className="flex space-x-6 animate-[scroll_30s_linear_infinite] min-w-max px-6">
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div 
              key={idx} 
              className={`w-[400px] p-8 rounded-[2rem] glass-card border ${t.border} bg-gradient-to-b ${t.color} relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500`}
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-white/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-background-dark border-2 border-white/10 overflow-hidden shadow-lg">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} alt={t.name} className="w-full h-full" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">{t.name}</h4>
                  <p className="text-xs font-bold text-gray-400 flex items-center gap-1"><t.icon className="w-3 h-3" /> {t.role}</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed font-medium">"{t.story}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
