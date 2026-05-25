import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Code2, Palette, BrainCircuit, RefreshCw } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "What do you enjoy more?",
    options: [
      { text: "Solving logical puzzles & math", points: { AI: 2, Backend: 2 } },
      { text: "Making things look beautiful", points: { Design: 3, Frontend: 2 } },
    ]
  },
  {
    id: 2,
    question: "How do you prefer to work?",
    options: [
      { text: "Building the engine (behind the scenes)", points: { Backend: 2, Cyber: 2 } },
      { text: "Building the car (what people see)", points: { Frontend: 2, App: 2 } },
    ]
  },
  {
    id: 3,
    question: "What sounds cooler to you?",
    options: [
      { text: "Teaching a computer to talk (AI)", points: { AI: 3 } },
      { text: "Hacking and securing networks", points: { Cyber: 3 } },
    ]
  }
];

const resultsMap: any = {
  AI: { title: "AI & Machine Learning", icon: BrainCircuit, color: "text-purple-400" },
  Design: { title: "UI/UX Design", icon: Palette, color: "text-pink-400" },
  Frontend: { title: "Frontend Web Dev", icon: Code2, color: "text-blue-400" },
  Backend: { title: "Backend Web Dev", icon: Code2, color: "text-green-400" },
  Cyber: { title: "Cybersecurity", icon: BrainCircuit, color: "text-red-400" },
  App: { title: "App Development", icon: Code2, color: "text-yellow-400" }
};

const getWaLink = (message: string) => `https://wa.me/918900500157?text=${encodeURIComponent(message)}`;

const DomainQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<any>({ AI: 0, Design: 0, Frontend: 0, Backend: 0, Cyber: 0, App: 0 });
  const [result, setResult] = useState<string | null>(null);

  const handleOptionClick = (points: any) => {
    const newScores = { ...scores };
    Object.keys(points).forEach(key => {
      newScores[key] += points[key];
    });
    setScores(newScores);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate Result
      const highestDomain = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setResult(highestDomain);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScores({ AI: 0, Design: 0, Frontend: 0, Backend: 0, Cyber: 0, App: 0 });
    setResult(null);
  };

  return (
    <section className="relative z-10 py-32 bg-white/5 border-y border-white/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-4">Find Your <span className="text-primary">Perfect Domain</span></h2>
        <p className="text-gray-400 mb-12">Take this 30-second logic quiz to find out which tech career fits your brain.</p>

        <div className="glass-card border border-white/10 rounded-[3rem] p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="w-full"
              >
                <div className="text-sm font-bold text-primary mb-6 tracking-widest uppercase">Question {currentStep + 1} of {questions.length}</div>
                <h3 className="text-3xl font-bold text-white mb-10">{questions[currentStep].question}</h3>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  {questions[currentStep].options.map((opt, i) => (
                    <button 
                      key={i}
                      onClick={() => handleOptionClick(opt.points)}
                      className="flex-1 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 hover:scale-105 transition-all text-lg font-medium text-gray-200"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(0,240,255,0.2)]">
                  {resultsMap[result].icon && (() => {
                    const Icon = resultsMap[result].icon;
                    return <Icon className={`w-12 h-12 ${resultsMap[result].color}`} />;
                  })()}
                </div>
                <h3 className="text-2xl text-gray-400 font-medium mb-2">Your ideal career path is</h3>
                <h2 className={`text-5xl font-black mb-8 ${resultsMap[result].color}`}>{resultsMap[result].title}</h2>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={getWaLink(`Hi! I just took the quiz and my result was ${resultsMap[result].title}. How do I get started?`)} target="_blank" rel="noreferrer" className="px-8 py-4 rounded-xl bg-white text-background-dark font-black hover:scale-105 transition-transform flex items-center gap-2">
                    Get Roadmap on WhatsApp <ArrowRight className="w-5 h-5" />
                  </a>
                  <button onClick={resetQuiz} className="px-8 py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-colors flex items-center gap-2 justify-center">
                    <RefreshCw className="w-4 h-4" /> Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default DomainQuiz;
