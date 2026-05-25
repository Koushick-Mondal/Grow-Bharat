import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Trophy, ArrowUp } from 'lucide-react';
import confetti from 'canvas-confetti';

const LevelWidget = () => {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [level, setLevel] = useState(1);
  const [showXpGain, setShowXpGain] = useState<{amount: number, id: number} | null>(null);

  // Initialize from LocalStorage
  useEffect(() => {
    const storedXp = parseInt(localStorage.getItem('growbharat_xp') || '0');
    const storedStreak = parseInt(localStorage.getItem('growbharat_streak') || '1');
    const lastVisit = localStorage.getItem('growbharat_last_visit');
    const today = new Date().toDateString();

    setXp(storedXp);
    setLevel(Math.floor(storedXp / 1000) + 1);

    if (lastVisit !== today) {
      // Logic for streak calculation (simplified for demo)
      const newStreak = storedStreak + 1;
      setStreak(newStreak);
      localStorage.setItem('growbharat_streak', newStreak.toString());
      localStorage.setItem('growbharat_last_visit', today);
      
      // Award daily visit XP
      addXP(100);
    } else {
      setStreak(storedStreak);
    }

    // Listen for custom XP events from other components
    const handleAddXp = (e: any) => addXP(e.detail);
    window.addEventListener('addXP', handleAddXp);
    return () => window.removeEventListener('addXP', handleAddXp);
  }, []);

  const addXP = (amount: number) => {
    setXp(prev => {
      const newXp = prev + amount;
      localStorage.setItem('growbharat_xp', newXp.toString());
      
      const newLevel = Math.floor(newXp / 1000) + 1;
      if (newLevel > Math.floor(prev / 1000) + 1) {
        // Level up!
        setLevel(newLevel);
        triggerLevelUp();
      }
      
      return newXp;
    });

    setShowXpGain({ amount, id: Date.now() });
    setTimeout(() => setShowXpGain(null), 2000);
  };

  const triggerLevelUp = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f0ff', '#7000ff', '#ffffff']
    });
  };

  const xpProgress = (xp % 1000) / 10; // Percentage to next level

  return (
    <div className="fixed top-24 left-4 z-40 hidden md:flex flex-col gap-3">
      {/* Level Card */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="glass-card px-4 py-2 rounded-full border border-white/10 shadow-lg flex items-center gap-3 backdrop-blur-xl relative overflow-hidden"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center border border-white/20 shadow-[0_0_10px_rgba(0,240,255,0.5)]">
          <Trophy className="w-4 h-4 text-white" />
        </div>
        
        <div>
          <div className="text-xs font-bold text-gray-300">Level {level}</div>
          <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden mt-1">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1 text-orange-400 font-bold text-sm ml-2 pl-3 border-l border-white/10">
          <Flame className="w-4 h-4" /> {streak}
        </div>
      </motion.div>

      {/* Floating XP Gain Animation */}
      <AnimatePresence>
        {showXpGain && (
          <motion.div
            key={showXpGain.id}
            initial={{ opacity: 0, y: 0, scale: 0.5 }}
            animate={{ opacity: 1, y: -40, scale: 1 }}
            exit={{ opacity: 0, y: -60 }}
            className="absolute -right-4 -top-8 text-secondary font-black text-lg flex items-center gap-1 drop-shadow-[0_0_10px_rgba(112,0,255,0.8)]"
          >
            <ArrowUp className="w-4 h-4" /> {showXpGain.amount} XP
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LevelWidget;
