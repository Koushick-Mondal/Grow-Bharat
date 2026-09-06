import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface-dark border-t border-white/5 py-16 mt-20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-black text-gradient tracking-tight flex items-center gap-2 mb-4">
              GrowBharat
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              The ultimate AI-powered ecosystem empowering students with guidance, mentorship, and resources for a brighter career.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 tracking-wide">Platform</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/roadmaps" className="hover:text-primary transition-colors">Learning Tracks</Link></li>
              <li><Link to="/mentors" className="hover:text-primary transition-colors">Find a Mentor</Link></li>
              <li><Link to="/opportunities" className="hover:text-primary transition-colors">Opportunities</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 tracking-wide">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 tracking-wide">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary/20 hover:text-primary transition-all">
                𝕏
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary/20 hover:text-primary transition-all">
                in
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary/20 hover:text-primary transition-all">
                Gh
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <p>© {new Date().getFullYear()} GrowBharat OS. All rights reserved.</p>
            <p className="font-medium text-gray-400">Architected & Built by <span className="text-primary font-bold">Koushick Mondal</span>, Founder and CEO of GrowBharat</p> 
            <p className="font-medium text-gray-400">AI Engineering and Intelligent Systems by <span className="text-primary font-bold">Jithu Jayan</span>, AI Engineer at GrowBharat</p>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
