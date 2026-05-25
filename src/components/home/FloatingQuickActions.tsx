import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Menu, X, Compass, Users } from 'lucide-react';

const getWaLink = (message: string) => `https://wa.me/918900500157?text=${encodeURIComponent(message)}`;

const FloatingQuickActions = () => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { icon: Compass, label: "Explore Roadmaps", link: "/roadmaps", isInternal: true },
    { icon: Users, label: "Talk to Mentor", link: getWaLink("Hi, I need a mentor."), isInternal: false },
    { icon: MessageCircle, label: "WhatsApp Help", link: getWaLink("Hi, I need general guidance."), isInternal: false },
  ];

  return (
    <div className="fixed bottom-24 right-6 z-40 hidden md:flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col gap-3 mb-4 items-end"
          >
            {actions.map((action, i) => (
              <motion.a
                key={i}
                href={action.link}
                target={action.isInternal ? "_self" : "_blank"}
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-5 py-3 bg-surface-dark border border-white/10 rounded-2xl shadow-xl hover:bg-white/5 transition-colors group cursor-none"
              >
                <span className="font-bold text-sm text-gray-200 group-hover:text-white">{action.label}</span>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <action.icon className="w-4 h-4 text-white" />
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-colors border border-white/10 ${isOpen ? 'bg-white/10' : 'bg-background-dark backdrop-blur-xl'}`}
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
      </motion.button>
    </div>
  );
};

export default FloatingQuickActions;
