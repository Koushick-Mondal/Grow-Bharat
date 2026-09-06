import { Sparkles } from 'lucide-react';

const headlines = [
  'GPT-5 class models now power real-time coding agents',
  'India ranks among top 3 in global AI patent filings',
  'Open-source LLMs close the gap with frontier models',
  'AI-generated research papers under new peer-review scrutiny',
  'Autonomous agents begin replacing manual QA pipelines',
  'Vector databases see 300% adoption growth in startups',
];

const AINewsTicker = () => {
  return (
    <div className="fixed top-20 w-full z-40 glass py-2 overflow-hidden flex items-center gap-3 px-4 border-t border-white/5">
      <div className="shrink-0 flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-bold uppercase tracking-wider text-primary">AI News</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="flex animate-[ticker-scroll_30s_linear_infinite] whitespace-nowrap w-max">
          {[...headlines, ...headlines].map((text, i) => (
            <div key={i} className="flex items-center gap-3 pr-8 text-sm text-gray-300">
              {text}
              <span className="text-white/20">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AINewsTicker;