import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-background-dark/50 backdrop-blur-xl border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-black text-gradient tracking-tight flex items-center gap-2 cursor-none">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
              GrowBharat<span className="text-white text-xs font-bold px-2 py-0.5 rounded bg-white/10 ml-1">OS</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/roadmaps" className="text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-none">Roadmaps</Link>
            <Link to="/projects" className="text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-none">Projects</Link>
            <Link to="/resources" className="text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-none">Resources</Link>
            <Link to="/opportunities" className="text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-none">Jobs</Link>
            <Link to="/mentors" className="text-sm font-medium text-gray-300 hover:text-white transition-colors cursor-none">Mentors</Link>
            <div className="flex items-center space-x-4 ml-4">
              <MagneticButton>
                <a href="https://wa.me/918900500157?text=Hi%21%20I%20want%20to%20join%20the%20GrowBharat%20community." target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] flex items-center gap-2 cursor-none">
                  Join Community
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
