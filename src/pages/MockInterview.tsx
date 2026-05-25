import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, Video, Settings, Play, Square, CheckCircle, AlertTriangle } from 'lucide-react';

const MockInterview = () => {
  const [inProgress, setInProgress] = useState(false);
  const [timer, setTimer] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  
  const questions = [
    "Tell me about a time you faced a difficult technical challenge and how you solved it.",
    "Explain the concept of closures in JavaScript with an example.",
    "How do you optimize a React application for performance?"
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (inProgress) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [inProgress]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setInProgress(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black mb-2">AI Interview Simulator</h1>
        <p className="text-gray-400">Practice behavioral and technical questions with real-time AI feedback.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Video Area */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            {!inProgress ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-dark">
                <Video className="w-16 h-16 text-gray-600 mb-4" />
                <p className="text-gray-400 font-medium">Camera off. Ready when you are.</p>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                <div className="text-white opacity-50 flex flex-col items-center">
                  <span className="animate-pulse w-4 h-4 bg-red-500 rounded-full mb-2"></span>
                  <span className="font-medium">Recording Simulator Active</span>
                </div>
              </div>
            )}

            {/* Controls Overlay */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 bg-background-dark/80 backdrop-blur-md rounded-2xl border border-white/10">
              <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                <Mic className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                <Video className="w-5 h-5" />
              </button>
              <div className="w-px h-8 bg-white/20 mx-2"></div>
              {!inProgress ? (
                <button 
                  onClick={() => { setInProgress(true); setTimer(0); setCurrentQuestion(0); }}
                  className="px-6 py-2.5 bg-primary text-background-dark font-bold rounded-xl flex items-center gap-2 hover:bg-white transition-colors"
                >
                  <Play className="w-4 h-4" /> Start Interview
                </button>
              ) : (
                <button 
                  onClick={() => setInProgress(false)}
                  className="px-6 py-2.5 bg-red-500 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                >
                  <Square className="w-4 h-4" /> End
                </button>
              )}
              <button className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white ml-2">
                <Settings className="w-5 h-5" />
              </button>
            </div>
            
            {/* Timer */}
            {inProgress && (
              <div className="absolute top-6 right-6 px-4 py-1.5 bg-background-dark/80 backdrop-blur-md border border-white/10 rounded-lg font-mono text-white font-bold tracking-widest">
                {formatTime(timer)}
              </div>
            )}
          </div>

          {/* Current Question */}
          {inProgress && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 rounded-2xl border border-primary/30 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-primary font-bold text-sm uppercase tracking-wider">Question {currentQuestion + 1} of {questions.length}</span>
                <span className="px-2 py-1 bg-white/5 rounded text-xs font-bold text-gray-400">Frontend Role</span>
              </div>
              <h3 className="text-xl font-medium text-white mb-6 leading-relaxed">
                {questions[currentQuestion]}
              </h3>
              <div className="flex justify-end">
                <button onClick={handleNext} className="px-6 py-2 border border-white/20 hover:border-white/50 hover:bg-white/5 rounded-xl text-white font-bold transition-all text-sm">
                  {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Interview'}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar Analytics */}
        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 rounded-2xl border border-white/5">
            <h3 className="font-bold text-lg mb-4">Live Analysis</h3>
            {!inProgress ? (
              <div className="text-center py-10 opacity-50">
                <p className="text-sm">Start the interview to see live feedback metrics.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-gray-400">Speaking Pace</span>
                    <span className="text-green-400 flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Good</span>
                  </div>
                  <div className="w-full bg-black/40 rounded-full h-2">
                    <div className="bg-green-400 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-gray-400">Filler Words ("um", "like")</span>
                    <span className="text-yellow-400 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> 4 detected</span>
                  </div>
                  <div className="w-full bg-black/40 rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-gray-400">Keyword Match (React, Hooks)</span>
                    <span className="text-white">75%</span>
                  </div>
                  <div className="w-full bg-black/40 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Post Interview summary placeholder */}
          {!inProgress && timer > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card p-6 rounded-2xl border border-green-500/30 bg-green-500/5"
            >
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" /> Interview Completed
              </h3>
              <p className="text-sm text-gray-300 mb-4">Overall Score: <span className="font-bold text-white text-lg">85/100</span></p>
              <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-colors">
                View Detailed Report
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MockInterview;
