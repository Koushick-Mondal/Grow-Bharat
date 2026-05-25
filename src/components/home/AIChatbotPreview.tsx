import { motion } from 'framer-motion';
import { Bot, Sparkles, MessageSquare, ArrowRight, BrainCircuit, Target, Code2 } from 'lucide-react';

const AIChatbotPreview = () => {
  return (
    <section className="relative z-10 py-32 overflow-hidden bg-background-dark scroll-reveal">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <div className="relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-6"
            >
              <Bot className="w-4 h-4" /> AI Career Mentor
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black mb-6 leading-tight"
            >
              Meet Your Personal <br/> <span className="text-gradient">AI Career Guide</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400 font-medium mb-10 leading-relaxed"
            >
              Confused about your future? Chat with our intelligent mentor. It understands your interests, analyzes your strengths, and crafts a hyper-personalized roadmap just for you.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 mb-10"
            >
              <div className="flex items-center gap-4 text-gray-300 font-medium bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary"><BrainCircuit className="w-5 h-5"/></div>
                Personality & Goal Analysis
              </div>
              <div className="flex items-center gap-4 text-gray-300 font-medium bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary"><Target className="w-5 h-5"/></div>
                Domain Matchmaking
              </div>
            </motion.div>

            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,240,255,0.3)]"
            >
              Start Chatting <MessageSquare className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Right: Mock UI */}
          <div className="relative z-10 perspective-[1000px]">
            <motion.div 
              initial={{ rotateY: -15, rotateX: 10, opacity: 0, scale: 0.9 }}
              whileInView={{ rotateY: 0, rotateX: 0, opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="glass-card rounded-[2.5rem] border border-white/10 p-6 md:p-8 shadow-2xl relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] blur opacity-20"></div>
              <div className="relative flex flex-col gap-6">
                
                {/* AI Message */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-lg">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-4 text-gray-200 shadow-inner">
                    <p className="text-sm font-medium">Hey there! 👋 Every expert was once a beginner. What kind of work excites you the most?</p>
                  </div>
                </div>

                {/* User Message */}
                <div className="flex gap-4 justify-end">
                  <div className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tr-sm p-4 text-white shadow-inner max-w-[80%]">
                    <p className="text-sm font-medium">I love solving logical puzzles, but I suck at designing things.</p>
                  </div>
                </div>

                {/* AI Domain Card Output */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-background-dark border border-white/10 rounded-2xl p-5 shadow-xl w-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-orange-500/20 text-orange-400">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-white">Backend Development</h4>
                    </div>
                    <p className="text-xs text-gray-400 mb-4">Perfect for logical thinkers. Focus on databases, APIs, and server architecture.</p>
                    <div className="flex justify-between items-center border-t border-white/5 pt-4">
                      <span className="text-xs font-bold text-green-400">High Demand</span>
                      <span className="text-xs font-bold text-primary flex items-center gap-1 cursor-pointer hover:underline">View Roadmap <ArrowRight className="w-3 h-3"/></span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AIChatbotPreview;
