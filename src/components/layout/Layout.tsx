import { Outlet, Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AIChatbot from '../AI/AIChatbot';
import CustomCursor from '../ui/CustomCursor';
import FloatingQuickActions from '../home/FloatingQuickActions';
import AINewsTicker from './AINewsTicker';
import { Home, Compass, Users, Briefcase, MessageCircle } from 'lucide-react';

const Layout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background-dark text-white font-sans selection:bg-primary/30 cursor-none pb-16 md:pb-0">
      <AINewsTicker />
      <CustomCursor />
      <Navbar />
      <main className="flex-grow pt-32">
        <Outlet />
      </main>
      <Footer />
      <AIChatbot />
      <FloatingQuickActions />

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-background-dark/90 backdrop-blur-xl border-t border-white/10 pb-safe">
        <div className="flex justify-around items-center h-20 px-2">
          <Link to="/" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/' ? 'text-primary' : 'text-gray-500'}`}>
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-bold">Home</span>
          </Link>
          <Link to="/roadmaps" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/roadmaps' ? 'text-primary' : 'text-gray-500'}`}>
            <Compass className="w-6 h-6" />
            <span className="text-[10px] font-bold">Roadmaps</span>
          </Link>

          {/* Centered Floating WA Button */}
          <a href="https://wa.me/918900500157?text=Hi%21%20I%20need%20some%20help." target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] flex items-center justify-center -mt-8 shadow-[0_0_20px_rgba(37,211,102,0.4)] border-4 border-background-dark text-white hover:scale-110 transition-transform">
            <MessageCircle className="w-7 h-7" />
          </a>

          <Link to="/mentors" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/mentors' ? 'text-primary' : 'text-gray-500'}`}>
            <Users className="w-6 h-6" />
            <span className="text-[10px] font-bold">Mentors</span>
          </Link>
          <Link to="/opportunities" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/opportunities' ? 'text-primary' : 'text-gray-500'}`}>
            <Briefcase className="w-6 h-6" />
            <span className="text-[10px] font-bold">Jobs</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Layout;