import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Video, Calendar, ShieldCheck } from 'lucide-react';

const mentorsData = [
  { id: 1, name: 'Koushick Mondal', role: 'Founder & Software Engineer', company: 'GrowBharat', skills: ['Full-Stack', 'UI/UX', 'System Design'], rating: 5.0, reviews: 450, avatar: '/koushick.png', verified: true, price: '$0 (Free)', waNumber: '918900500157' },
  { id: 2, name: 'Priyeshi Kumari', role: 'Mentor & Developer', company: 'Tech Industry', skills: ['Frontend', 'JavaScript', 'Mentorship'], rating: 4.9, reviews: 120, avatar: '/priyeshi.jpeg', verified: true, price: '$0 (Free)', waNumber: '919304928912' },
  { id: 3, name: 'Ritam Majumdar', role: 'Tech Lead & Mentor', company: 'Tech Industry', skills: ['Backend', 'System Architecture', 'Career Guidance'], rating: 5.0, reviews: 185, avatar: '/ritam.png', verified: true, price: '$0 (Free)', waNumber: '918100501748' },
  { id: 4, name: 'Roshni Sonar', role: 'Mentor & Developer', company: 'Tech Industry', skills: ['Backend', 'System Architecture', 'Career Guidance'], rating: 5.0, reviews: 185, avatar: '/rosnisonar.jpeg', verified: true, price: '$0 (Free)', waNumber: '919669930622' },
];

const Mentors = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMentors = mentorsData.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl font-black mb-6">Learn from the <span className="text-gradient">Best in Tech</span></h1>
        <p className="text-xl text-gray-400">1-on-1 mentorship, resume reviews, and mock interviews from industry experts.</p>
        
        <div className="mt-10 relative max-w-xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-primary" />
          </div>
          <input
            type="text"
            placeholder="Search by name, role, or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-14 pr-4 py-4 text-lg border border-white/10 rounded-2xl bg-surface-dark text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMentors.map((mentor, idx) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col p-6 rounded-3xl glass-card border border-white/5 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors"></div>
            
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="relative">
                <img src={mentor.avatar} alt={mentor.name} className="w-20 h-20 rounded-2xl bg-background-dark border-2 border-white/10" />
                {mentor.verified && (
                  <div className="absolute -bottom-2 -right-2 bg-background-dark rounded-full p-1 border border-white/10" title="Verified Expert">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-2xl font-bold flex items-center gap-2">{mentor.name}</h3>
                <p className="text-gray-400 text-sm">{mentor.role} @ <span className="font-bold text-white">{mentor.company}</span></p>
                <div className="flex items-center gap-1 mt-1 text-yellow-400 text-sm font-bold">
                  <Star className="w-4 h-4 fill-current" /> {mentor.rating} <span className="text-gray-500 font-normal">({mentor.reviews} reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6 relative z-10">
              {mentor.skills.map(skill => (
                <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-lg text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-auto border-t border-white/5 pt-4 flex items-center justify-between relative z-10">
              <span className="font-bold text-lg text-gradient">{mentor.price}</span>
              <div className="flex gap-2">
                <button className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors border border-white/10">
                  <Video className="w-5 h-5" />
                </button>
                <a 
                  href={`https://wa.me/${mentor.waNumber}?text=Hi!%20I%20found%20you%20on%20GrowBharat%20and%20I'm%20interested%20in%20booking%20a%20mentorship%20session%20with%20${encodeURIComponent(mentor.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-primary text-background-dark font-bold hover:bg-white transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)]"
                >
                  <Calendar className="w-4 h-4" /> Book
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Mentors;
