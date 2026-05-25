import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, BrainCircuit, CheckCircle2 } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import MagneticButton from '../components/ui/MagneticButton';

const GenerateRoadmap = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const [skills, setSkills] = useState('');
  const [goal, setGoal] = useState('');
  const [time, setTime] = useState('');

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 relative">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-primary/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-secondary/20 rounded-full blur-[150px] mix-blend-screen"></div>
      </div>

      <div className="text-center mb-16 relative z-10">
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}
          className="inline-flex items-center justify-center p-4 glass-card rounded-full mb-6 shadow-[0_0_40px_rgba(112,0,255,0.3)]"
        >
          <BrainCircuit className="w-10 h-10 text-secondary" />
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">AI Roadmap <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Generator</span></h1>
        <p className="text-xl text-gray-400 font-medium">Define your starting coordinates. Let our AI calculate the most efficient hyper-path.</p>
      </div>

      <AnimatePresence mode="wait">
        {!generated && !loading && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            className="relative z-10"
          >
            <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} perspective={2000} scale={1.02} transitionSpeed={1500}>
              <div className="glass-card p-10 md:p-14 rounded-[3rem] border-2 border-white/5 shadow-2xl relative overflow-hidden group">
                {/* Dynamic Border Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-10 h-10 rounded-full bg-primary text-background-dark font-black flex items-center justify-center">1</div>
                      <h3 className="text-3xl font-bold">What are your current skills?</h3>
                    </div>
                    <textarea 
                      className="w-full bg-background-dark/80 border border-white/10 rounded-2xl p-6 text-white placeholder:text-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none h-40 text-lg transition-all shadow-inner"
                      placeholder="e.g. Basic HTML/CSS, currently learning JavaScript, know a little bit of Python..."
                      value={skills}
                      onChange={e => setSkills(e.target.value)}
                    />
                    <div className="mt-10 flex justify-end">
                      <MagneticButton>
                        <button onClick={() => setStep(2)} className="px-8 py-4 bg-white text-background-dark font-black rounded-2xl flex items-center gap-3 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all">
                          Initialize Next <ArrowRight className="w-6 h-6" />
                        </button>
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-10 h-10 rounded-full bg-secondary text-white font-black flex items-center justify-center">2</div>
                      <h3 className="text-3xl font-bold">What is your dream role?</h3>
                    </div>
                    <input 
                      type="text"
                      className="w-full bg-background-dark/80 border border-white/10 rounded-2xl p-6 text-white placeholder:text-gray-600 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none text-lg transition-all shadow-inner"
                      placeholder="e.g. Senior Full Stack Engineer at OpenAI"
                      value={goal}
                      onChange={e => setGoal(e.target.value)}
                    />
                    <div className="mt-10 flex justify-between">
                      <button onClick={() => setStep(1)} className="px-8 py-4 border-2 border-white/10 text-gray-300 font-bold rounded-2xl hover:bg-white/5 hover:text-white transition-all">
                        Go Back
                      </button>
                      <MagneticButton>
                        <button onClick={() => setStep(3)} className="px-8 py-4 bg-white text-background-dark font-black rounded-2xl flex items-center gap-3 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all">
                          Lock Target <ArrowRight className="w-6 h-6" />
                        </button>
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-10 h-10 rounded-full bg-accent text-white font-black flex items-center justify-center">3</div>
                      <h3 className="text-3xl font-bold">Time commitment per week?</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                      {['5-10 hours', '10-20 hours', '20+ hours'].map(t => (
                        <button 
                          key={t}
                          onClick={() => setTime(t)}
                          className={`p-6 rounded-2xl border-2 transition-all font-black text-lg ${time === t ? 'border-accent bg-accent/10 text-accent shadow-[0_0_20px_rgba(255,0,85,0.2)]' : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="mt-10 flex justify-between">
                      <button onClick={() => setStep(2)} className="px-8 py-4 border-2 border-white/10 text-gray-300 font-bold rounded-2xl hover:bg-white/5 hover:text-white transition-all">
                        Go Back
                      </button>
                      <MagneticButton>
                        <button 
                          onClick={handleGenerate}
                          disabled={!time}
                          className="px-10 py-4 bg-gradient-to-r from-primary via-secondary to-accent text-white font-black rounded-2xl flex items-center gap-3 hover:shadow-[0_0_40px_rgba(112,0,255,0.6)] transition-all disabled:opacity-50 disabled:grayscale"
                        >
                          <Sparkles className="w-6 h-6" /> Ignite AI Core
                        </button>
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </div>
            </Tilt>
          </motion.div>
        )}

        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
            className="flex flex-col items-center justify-center py-32 relative z-10"
          >
            <div className="relative w-32 h-32 mb-12">
              <div className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full animate-spin shadow-[0_0_40px_rgba(0,240,255,0.4)]"></div>
              <div className="absolute inset-2 border-4 border-secondary/20 border-b-secondary rounded-full animate-[spin_2s_linear_reverse] shadow-[0_0_40px_rgba(112,0,255,0.4)]"></div>
              <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-white animate-pulse" />
            </div>
            <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4 animate-[pulse-glow_2s_ease-in-out_infinite]">Synthesizing Neural Path...</h2>
            <p className="text-gray-400 text-lg font-medium">Running deep analysis on {goal || 'target role'}</p>
          </motion.div>
        )}

        {generated && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="space-y-10 relative z-10"
          >
            <Tilt tiltMaxAngleX={2} tiltMaxAngleY={2} scale={1.01}>
              <div className="glass-card p-12 rounded-[3rem] border-2 border-green-500/30 text-center relative overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.15)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-green-500/20 rounded-full blur-[100px] pointer-events-none"></div>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
                  <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">System Override Complete</h2>
                <p className="text-gray-300 text-xl">Calculated ETA: 6 months of intense training.</p>
              </div>
            </Tilt>

            <div className="relative pl-8 md:pl-0 mt-20">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-1/2 opacity-50"></div>
              
              {[
                { phase: 'Phase 1', title: 'Solidify JavaScript Fundamentals', duration: 'Weeks 1-4', desc: 'Focus on ES6+, closures, promises, and async/await. Build 3 mini CLI tools.' },
                { phase: 'Phase 2', title: 'React Ecosystem Deep Dive', duration: 'Weeks 5-10', desc: 'Master Hooks, Context API, Redux Toolkit. Build a dashboard application.' },
                { phase: 'Phase 3', title: 'Backend with Node.js', duration: 'Weeks 11-16', desc: 'Express, REST APIs, MongoDB, JWT Authentication.' },
                { phase: 'Phase 4', title: 'Advanced Full Stack & Deployment', duration: 'Weeks 17-24', desc: 'Next.js, Docker basics, AWS/Vercel deployment. Capstone project.' },
              ].map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (idx * 0.2), type: 'spring' }}
                  key={idx} 
                  className={`relative flex md:justify-between items-center mb-16 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}
                >
                  <div className="absolute left-[-40px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-background-dark border-4 border-primary z-10 shadow-[0_0_20px_rgba(0,240,255,0.8)] group-hover:bg-primary transition-colors duration-500">
                    <div className="absolute inset-1 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  
                  <div className="w-full md:w-[45%]">
                    <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02}>
                      <div className="glass-card p-8 rounded-[2rem] border border-white/10 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] group-hover:bg-primary/20 transition-colors"></div>
                        <span className="text-primary font-black tracking-widest text-xs mb-3 block uppercase">{item.phase} // {item.duration}</span>
                        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{item.title}</h3>
                        <p className="text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                        <button className="mt-6 text-sm font-bold text-white hover:text-primary flex items-center gap-2 transition-colors border border-white/10 bg-white/5 px-4 py-2 rounded-xl">
                          Access Terminal <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </Tilt>
                  </div>
                  <div className="hidden md:block w-[45%]"></div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-20 pb-20">
              <MagneticButton>
                <button className="px-12 py-5 bg-white text-background-dark font-black text-xl rounded-2xl hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-3 mx-auto">
                  <Sparkles className="w-6 h-6" /> Execute Protocol Day 1
                </button>
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GenerateRoadmap;
