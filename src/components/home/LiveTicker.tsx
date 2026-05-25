import { Sparkles, Trophy, Code2, Briefcase } from 'lucide-react';

const items = [
  { icon: Briefcase, text: 'Google SWE Intern Applications Open', color: 'text-blue-400' },
  { icon: Trophy, text: 'Smart India Hackathon 2026 Announced', color: 'text-yellow-400' },
  { icon: Code2, text: 'Free Web Dev Bootcamp starting tomorrow', color: 'text-green-400' },
  { icon: Sparkles, text: 'Global Open Source Scholarship Live', color: 'text-purple-400' },
];

const LiveTicker = () => {
  return (
    <div className="w-full bg-background-dark/80 backdrop-blur-md border-b border-white/5 py-2 overflow-hidden flex items-center relative z-40">
      <div className="absolute left-0 w-20 h-full bg-gradient-to-r from-background-dark to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 w-20 h-full bg-gradient-to-l from-background-dark to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex animate-[scroll_20s_linear_infinite] whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-3 px-8 text-sm font-medium text-gray-300">
            <item.icon className={`w-4 h-4 ${item.color} animate-pulse`} />
            {item.text}
            <span className="ml-8 text-white/20">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveTicker;
