import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';

interface AnalysisResult {
  score: number;
  atsMatch: string;
  missingSkills: string[];
  improvements: string[];
}

const ResumeAnalyzer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1
  });

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    
    // Mock analysis delay
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        score: 78,
        atsMatch: 'Good',
        missingSkills: ['Docker', 'AWS', 'GraphQL'],
        improvements: [
          'Add more quantifiable achievements (e.g., "Increased performance by 20%").',
          'Include a link to your live portfolio or deployed projects.',
          'Format is slightly inconsistent in the education section.'
        ]
      });
    }, 4000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
          <FileText className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-4">AI Resume Analyzer</h1>
        <p className="text-xl text-gray-400">Upload your resume and get instant ATS scoring, missing skills analysis, and actionable feedback.</p>
      </div>

      <AnimatePresence mode="wait">
        {!result && !analyzing && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div 
              {...getRootProps()} 
              className={`p-12 border-2 border-dashed rounded-3xl text-center cursor-pointer transition-all duration-300 ${
                isDragActive 
                  ? 'border-primary bg-primary/5' 
                  : 'border-white/20 bg-surface-dark hover:border-primary/50 hover:bg-white/5'
              }`}
            >
              <input {...getInputProps()} />
              <div className="w-20 h-20 mx-auto bg-background-dark rounded-full flex items-center justify-center mb-6 shadow-inner">
                <UploadCloud className={`w-10 h-10 ${isDragActive ? 'text-primary animate-bounce' : 'text-gray-400'}`} />
              </div>
              <h3 className="text-2xl font-bold mb-2">
                {isDragActive ? 'Drop your resume here...' : 'Drag & drop your resume'}
              </h3>
              <p className="text-gray-400 mb-6">Supports PDF (Max 5MB)</p>
              
              {file && (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-xl font-bold mb-6 border border-primary/30">
                  <FileText className="w-4 h-4" /> {file.name}
                </div>
              )}

              {file && (
                <div onClick={(e) => e.stopPropagation()}>
                  <button 
                    onClick={handleAnalyze}
                    className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_50px_rgba(0,240,255,0.6)] transition-all flex items-center justify-center gap-2 mx-auto"
                  >
                    <Sparkles className="w-5 h-5" /> Analyze with AI
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {analyzing && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="relative w-32 h-32 mb-8">
              <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="w-10 h-10 text-primary animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gradient mb-2">Parsing Resume Structure...</h2>
            <p className="text-gray-400">Cross-referencing with top tech job requirements.</p>
          </motion.div>
        )}

        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Score Card */}
            <div className="glass-card p-8 rounded-3xl border border-primary/30 text-center relative overflow-hidden flex flex-col items-center justify-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
              <h3 className="text-xl font-bold mb-6 text-gray-300">Overall ATS Score</h3>
              
              <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-white/10" />
                  <motion.circle 
                    initial={{ strokeDashoffset: 440 }}
                    animate={{ strokeDashoffset: 440 - (440 * result.score) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" 
                    strokeDasharray="440"
                    className="text-primary drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]" 
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-5xl font-black text-white">{result.score}</span>
                  <span className="text-xs text-primary font-bold uppercase mt-1">{result.atsMatch} Match</span>
                </div>
              </div>
            </div>

            {/* Analysis Details */}
            <div className="md:col-span-2 space-y-6">
              {/* Missing Skills */}
              <div className="glass-card p-8 rounded-3xl border border-white/5">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-secondary" /> Suggested Skills to Add
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((skill: string) => (
                    <span key={skill} className="px-4 py-2 bg-secondary/10 border border-secondary/30 text-secondary rounded-xl font-bold text-sm">
                      + {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Improvements */}
              <div className="glass-card p-8 rounded-3xl border border-orange-500/30">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-500" /> Actionable Feedback
                </h3>
                <ul className="space-y-4">
                  {result.improvements.map((imp: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300">
                      <CheckCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button 
                onClick={() => { setResult(null); setFile(null); }}
                className="px-6 py-3 border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-colors"
              >
                Analyze Another Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResumeAnalyzer;
