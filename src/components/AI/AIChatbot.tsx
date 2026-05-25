import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Code2, BrainCircuit, Shield, Smartphone, Palette, Database, Sparkles, BookOpen, ExternalLink, Target } from 'lucide-react';

interface DomainData {
  id: string;
  name: string;
  icon: any;
  desc: string;
  skills: string;
  future: string;
  salary: string;
  color: string;
  glow: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  options?: string[];
  isDomainCard?: boolean;
  domainData?: DomainData;
  isRoadmap?: boolean;
}

const DOMAINS: Record<string, DomainData> = {
  web: { id: 'web', name: 'Web Development', icon: Code2, desc: 'Build modern websites and web applications.', skills: 'React, Node.js, Databases', future: 'High demand, remote opportunities', salary: '₹6L - ₹25L+ per year', color: 'text-blue-400', glow: 'bg-blue-400' },
  ai: { id: 'ai', name: 'AI & Machine Learning', icon: BrainCircuit, desc: 'Create intelligent systems and GenAI models.', skills: 'Python, Math, Neural Networks', future: 'Explosive growth, future-proof', salary: '₹8L - ₹30L+ per year', color: 'text-purple-400', glow: 'bg-purple-400' },
  cyber: { id: 'cyber', name: 'Cybersecurity', icon: Shield, desc: 'Protect systems and networks from threats.', skills: 'Networking, Linux, Ethical Hacking', future: 'Critical need in all sectors', salary: '₹7L - ₹28L+ per year', color: 'text-red-400', glow: 'bg-red-400' },
  app: { id: 'app', name: 'App Development', icon: Smartphone, desc: 'Build mobile apps for iOS and Android.', skills: 'Flutter, React Native, Swift', future: 'Mobile-first world keeps growing', salary: '₹6L - ₹24L+ per year', color: 'text-green-400', glow: 'bg-green-400' },
  design: { id: 'design', name: 'UI/UX Design', icon: Palette, desc: 'Design beautiful, user-friendly interfaces.', skills: 'Figma, Prototyping, Psychology', future: 'Essential for all digital products', salary: '₹5L - ₹22L+ per year', color: 'text-pink-400', glow: 'bg-pink-400' },
  data: { id: 'data', name: 'Data Science', icon: Database, desc: 'Analyze complex data to drive decisions.', skills: 'SQL, Python, Statistics', future: 'Data is the new oil', salary: '₹7L - ₹26L+ per year', color: 'text-yellow-400', glow: 'bg-yellow-400' },
};

const QUIZ_QUESTIONS = [
  {
    question: "Do you enjoy coding and building logic?",
    options: ["Yes, I love it!", "A little bit.", "Not really, I prefer creativity."],
    scoring: { "Yes, I love it!": { web: 2, ai: 2, app: 2 }, "A little bit.": { data: 1, cyber: 1 }, "Not really, I prefer creativity.": { design: 3 } }
  },
  {
    question: "Are you more interested in visual interfaces or behind-the-scenes data?",
    options: ["Visual Interfaces (What users see)", "Behind-the-scenes (Data & Logic)", "I like analyzing patterns and numbers"],
    scoring: { "Visual Interfaces (What users see)": { design: 2, web: 1, app: 1 }, "Behind-the-scenes (Data & Logic)": { cyber: 2, ai: 1, web: 1 }, "I like analyzing patterns and numbers": { data: 3, ai: 2 } }
  },
  {
    question: "How do you feel about security and finding vulnerabilities?",
    options: ["Sounds thrilling! (Hacking)", "Not my thing.", "I'd rather build AI models."],
    scoring: { "Sounds thrilling! (Hacking)": { cyber: 4 }, "Not my thing.": { web: 1, app: 1, design: 1 }, "I'd rather build AI models.": { ai: 3, data: 1 } }
  }
];

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [flowState, setFlowState] = useState<'IDLE' | 'QUIZ' | 'ANALYZING' | 'RESULT' | 'POST_SELECT'>('IDLE');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({ web: 0, ai: 0, cyber: 0, app: 0, design: 0, data: 0 });
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 'welcome', 
      text: "Hey 👋\nConfused about your career path?\nDon't worry — I'll help you find the best domain according to your interests and goals.", 
      sender: 'ai',
      options: ['Start Career Guidance', 'I Am Confused', 'Explore Career Paths']
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const addAIMessage = (msg: Omit<Message, 'id' | 'sender'>, delay = 800) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => {
        // Remove options from previous message if any exist
        const updated = prev.map(m => m.options ? { ...m, options: undefined } : m);
        return [...updated, { ...msg, id: Date.now().toString(), sender: 'ai' }];
      });
      setIsTyping(false);
    }, delay);
  };

  const handleOptionClick = (option: string) => {
    // Add User Message
    setMessages(prev => {
      const updated = prev.map(m => m.options ? { ...m, options: undefined } : m);
      return [...updated, { id: Date.now().toString(), text: option, sender: 'user' }];
    });

    // Process State Logic
    if (flowState === 'IDLE') {
      if (option === 'Start Career Guidance' || option === 'I Am Confused') {
        setFlowState('QUIZ');
        addAIMessage({ 
          text: "Great! Let's find your perfect domain. " + QUIZ_QUESTIONS[0].question,
          options: QUIZ_QUESTIONS[0].options
        }, 1000);
      } else {
        addAIMessage({ text: "You can explore all our domains on the homepage! But if you want personalized guidance, just type 'Start'." }, 800);
      }
    } 
    else if (flowState === 'QUIZ') {
      const currentQ = QUIZ_QUESTIONS[currentQIndex];
      const optionScores = currentQ.scoring[option as keyof typeof currentQ.scoring];
      
      // Update Scores
      if (optionScores) {
        setScores(prev => {
          const newScores = { ...prev };
          Object.keys(optionScores).forEach(key => {
            newScores[key] += (optionScores as any)[key];
          });
          return newScores;
        });
      }

      if (currentQIndex < QUIZ_QUESTIONS.length - 1) {
        // Next Question
        setCurrentQIndex(prev => prev + 1);
        addAIMessage({ 
          text: QUIZ_QUESTIONS[currentQIndex + 1].question,
          options: QUIZ_QUESTIONS[currentQIndex + 1].options
        }, 800);
      } else {
        // Finish Quiz
        setFlowState('ANALYZING');
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const topDomainId = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
          setSelectedDomainId(topDomainId);
          setFlowState('RESULT');
          
          addAIMessage({ text: "I've analyzed your responses! Based on your logic, creativity, and goals, I highly recommend..." }, 500);
          
          setTimeout(() => {
            addAIMessage({ 
              text: "", 
              isDomainCard: true, 
              domainData: DOMAINS[topDomainId]
            }, 500);
          }, 1500);

        }, 2500); // Simulate analyzing
      }
    }
  };

  const handleDomainSelect = () => {
    if (!selectedDomainId) return;
    setFlowState('POST_SELECT');
    
    // Add user message
    setMessages(prev => [...prev, { id: Date.now().toString(), text: `Choose ${DOMAINS[selectedDomainId].name}`, sender: 'user' }]);
    
    addAIMessage({ 
      text: "Excellent choice! You're already taking the right step. Every expert was once a beginner. Here is your personalized beginner roadmap to get started:",
      isRoadmap: true,
      domainData: DOMAINS[selectedDomainId]
    }, 1500);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const text = input;
    setInput('');
    
    setMessages(prev => {
      const updated = prev.map(m => m.options ? { ...m, options: undefined } : m);
      return [...updated, { id: Date.now().toString(), text, sender: 'user' }];
    });

    if (flowState === 'IDLE' && text.toLowerCase().includes('start')) {
      handleOptionClick('Start Career Guidance');
    } else {
      addAIMessage({ text: "I recommend using the buttons to navigate the career quiz! Type 'Start' if you want to begin the assessment." });
    }
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.6)] z-50 ${isOpen ? 'hidden' : 'block'}`}
      >
        <Sparkles className="w-6 h-6 absolute top-1 right-1 opacity-50 animate-pulse" />
        <MessageSquare className="w-6 h-6 relative z-10" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-0 right-0 md:bottom-6 md:right-6 w-full h-[100dvh] md:w-[400px] md:h-[650px] md:max-h-[85vh] bg-surface-dark border border-white/10 md:rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-background-dark to-surface-dark p-4 border-b border-white/10 flex justify-between items-center shadow-md z-10 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 blur-xl"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg border border-white/20">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-black text-white leading-tight">GrowBharat AI</h3>
                  <p className="text-xs text-primary font-bold tracking-widest uppercase flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors relative z-10">
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-background-dark/60 hide-scrollbar scroll-smooth">
              {messages.map((msg) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id} 
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} gap-2`}
                >
                  {/* Chat Bubbles */}
                  {msg.text && (
                    <div className={`flex max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
                      {msg.sender === 'ai' && (
                        <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-500 to-purple-600 shadow-md">
                          <Bot className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className={`p-3.5 rounded-2xl text-[15px] leading-relaxed whitespace-pre-wrap ${
                        msg.sender === 'user' 
                          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-br-none shadow-[0_5px_15px_rgba(37,99,235,0.2)]' 
                          : 'glass-card border border-white/10 text-gray-200 rounded-bl-none shadow-sm'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  )}

                  {/* Domain Card Output */}
                  {msg.isDomainCard && msg.domainData && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="ml-8 max-w-[90%] w-full"
                    >
                      <div className="glass-card p-5 rounded-2xl border border-white/10 relative overflow-hidden group">
                        <div className={`absolute -right-10 -top-10 w-32 h-32 ${msg.domainData.glow}/20 rounded-full blur-[40px]`}></div>
                        <msg.domainData.icon className={`w-10 h-10 mb-3 ${msg.domainData.color}`} />
                        <h4 className="text-xl font-black text-white mb-1">{msg.domainData.name}</h4>
                        <p className="text-sm text-gray-400 mb-4">{msg.domainData.desc}</p>
                        
                        <div className="space-y-2 mb-5 text-sm">
                          <div className="flex items-center gap-2 text-gray-300"><Target className="w-4 h-4 text-primary" /> {msg.domainData.skills}</div>
                          <div className="flex items-center gap-2 text-gray-300"><Sparkles className="w-4 h-4 text-secondary" /> {msg.domainData.future}</div>
                        </div>

                        <button 
                          onClick={handleDomainSelect}
                          className="w-full py-2.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-[1.02] transition-transform"
                        >
                          Choose This Domain
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Roadmap / WhatsApp Output */}
                  {msg.isRoadmap && msg.domainData && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="ml-8 max-w-[90%] w-full space-y-3"
                    >
                      <div className="glass-card p-4 rounded-xl border border-primary/20 bg-primary/5">
                        <h5 className="font-bold text-white mb-2 flex items-center gap-2"><BookOpen className="w-4 h-4 text-primary" /> Beginner Roadmap</h5>
                        <ul className="text-sm text-gray-300 space-y-1.5 mb-3">
                          <li>1. Master the fundamentals</li>
                          <li>2. Build 3 core projects</li>
                          <li>3. Connect with mentors</li>
                        </ul>
                        <div className="text-xs text-primary font-medium">Top free resources: YouTube, FreeCodeCamp</div>
                      </div>
                      
                      <a 
                        href={`https://wa.me/918900500157?text=Hi%20I%20selected%20${encodeURIComponent(msg.domainData.name)}%20and%20need%20guidance`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] transition-colors"
                      >
                        Join WhatsApp Community <ExternalLink className="w-4 h-4" />
                      </a>
                    </motion.div>
                  )}

                  {/* Quick Reply Options */}
                  {msg.options && (
                    <div className="flex flex-wrap gap-2 ml-8 mt-1">
                      {msg.options.map((opt, idx) => (
                        <motion.button
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          key={idx}
                          onClick={() => handleOptionClick(opt)}
                          className="px-4 py-2 text-[13px] font-bold rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-background-dark transition-all"
                        >
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex max-w-[85%] flex-row items-end gap-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-500 to-purple-600 shadow-md">
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                    <div className="px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 rounded-bl-none flex gap-1.5 items-center">
                      <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                      <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                      <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
              
              {/* Fake Analyzing State */}
              {flowState === 'ANALYZING' && isTyping && (
                <div className="w-full text-center py-4">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="inline-block">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </motion.div>
                  <p className="text-xs text-gray-400 mt-2 tracking-widest uppercase">Analyzing Profile...</p>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-surface-dark border-t border-white/10 relative z-20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 border border-white/10 rounded-xl bg-background-dark/50 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder-gray-500 transition-all text-sm"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="p-3 bg-primary text-background-dark rounded-xl hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] transition-all disabled:opacity-50 disabled:bg-gray-700 disabled:text-gray-400 disabled:shadow-none"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
