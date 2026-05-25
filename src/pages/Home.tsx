import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Rocket, Code2, BrainCircuit, Shield, 
  Smartphone, Palette, Database, MessageSquare, 
  HeartHandshake, ChevronRight, Briefcase,
  Cloud, TerminalSquare, Hexagon, Gamepad2, Wifi, 
  Glasses, Terminal, Bot, Atom, Layers
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";
import Tilt from 'react-parallax-tilt';

// Section Components
import LiveTicker from '../components/home/LiveTicker';
import ConfusedGuidance from '../components/home/ConfusedGuidance';
import AIChatbotPreview from '../components/home/AIChatbotPreview';
import DomainQuiz from '../components/home/DomainQuiz';
import StudentJourneyMap from '../components/home/StudentJourneyMap';
import ResourceVault from '../components/home/ResourceVault';
import Testimonials from '../components/home/Testimonials';
import DailyTips from '../components/home/DailyTips';
import ProjectHubPreview from '../components/home/ProjectHubPreview';

gsap.registerPlugin(ScrollTrigger);

const getWaLink = (message: string) => `https://wa.me/918900500157?text=${encodeURIComponent(message)}`;

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.scroll-reveal').forEach((elem: any) => {
        gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });
    }, scrollRef);
    return () => ctx.revert();
  }, []);

  const domains = [
    { icon: Code2, title: 'Web Development', desc: 'Frontend, Backend, Full Stack', color: 'text-blue-400', glow: 'bg-blue-400' },
    { icon: Smartphone, title: 'App Development', desc: 'Android, iOS, Cross-platform apps', color: 'text-green-400', glow: 'bg-green-400' },
    { icon: BrainCircuit, title: 'AI & Machine Learning', desc: 'Smart systems, automation, GenAI', color: 'text-purple-400', glow: 'bg-purple-400' },
    { icon: Database, title: 'Data Science & Analytics', desc: 'Data analysis, visualization, predictions', color: 'text-yellow-400', glow: 'bg-yellow-400' },
    { icon: Shield, title: 'Cybersecurity', desc: 'Ethical hacking, network security, digital safety', color: 'text-red-400', glow: 'bg-red-400' },
    { icon: Cloud, title: 'Cloud Computing & DevOps', desc: 'AWS, Azure, deployment, scalable systems', color: 'text-sky-400', glow: 'bg-sky-400' },
    { icon: TerminalSquare, title: 'Software Engineering', desc: 'Building software products and systems', color: 'text-indigo-400', glow: 'bg-indigo-400' },
    { icon: Hexagon, title: 'Blockchain Development', desc: 'Web3, crypto, smart contracts', color: 'text-orange-400', glow: 'bg-orange-400' },
    { icon: Gamepad2, title: 'Game Development', desc: 'Unity, Unreal Engine, 3D games', color: 'text-emerald-400', glow: 'bg-emerald-400' },
    { icon: Wifi, title: 'Internet of Things (IoT)', desc: 'Smart devices and embedded systems', color: 'text-teal-400', glow: 'bg-teal-400' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Designing user-friendly apps and websites', color: 'text-pink-400', glow: 'bg-pink-400' },
    { icon: Glasses, title: 'AR/VR Development', desc: 'Virtual reality and augmented reality', color: 'text-fuchsia-400', glow: 'bg-fuchsia-400' },
    { icon: Terminal, title: 'Competitive Programming / DSA', desc: 'Strong problem-solving for placements', color: 'text-rose-400', glow: 'bg-rose-400' },
    { icon: Bot, title: 'Robotics & Automation', desc: 'AI robots and automated systems', color: 'text-slate-400', glow: 'bg-slate-400' },
    { icon: Atom, title: 'Quantum Computing', desc: 'Advanced future technology research', color: 'text-cyan-400', glow: 'bg-cyan-400' },
    { icon: Layers, title: 'DSA + Full Stack', desc: 'then later explore AI/ML or Cybersecurity', color: 'text-violet-400', glow: 'bg-violet-400' },
  ];

  return (
    <div ref={scrollRef} className="relative w-full overflow-hidden bg-background-dark text-white">
      <LiveTicker />
      
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen opacity-30">
        <div className="absolute top-[10%] left-[10%] w-[50vw] h-[50vw] bg-primary/30 rounded-full blur-[150px] animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] bg-secondary/30 rounded-full blur-[150px] animate-[spin_25s_linear_infinite_reverse]"></div>
      </div>

      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false, zIndex: 0 },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          particles: {
            color: { value: ["#00f0ff", "#7000ff"] },
            links: { enable: true, color: "rgba(255,255,255,0.1)", distance: 150, opacity: 0.3, width: 1 },
            move: { enable: true, direction: "none", random: true, speed: 0.5 },
            number: { density: { enable: true, area: 800 }, value: 40 },
            opacity: { value: 0.4 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 2 } },
          },
        }}
        className="absolute inset-0 z-0 h-[100vh] pointer-events-none"
      />

      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center px-4 z-10 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-6">
            <span className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-black tracking-widest uppercase">
              Free Open Community
            </span>
          </motion.div>
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
            Confused About Your Career? <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Get Real Guidance.
            </span>
          </motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            From students, for students. Connect instantly with seniors and mentors via WhatsApp. No signups. No friction. Just real help.
          </motion.p>
          
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#domains" className="px-8 py-4 rounded-xl bg-white text-background-dark font-bold hover:scale-105 transition-transform flex items-center gap-2">
              Explore Domains <Rocket className="w-5 h-5" />
            </a>
            <a href={getWaLink("Hi! I want to join the global WhatsApp community.")} target="_blank" rel="noreferrer" className="px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 font-bold transition-all flex items-center gap-2">
              Join WhatsApp Community
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Start Here / Confused Guidance */}
      <ConfusedGuidance />

      {/* 3. AI Chatbot Preview */}
      <AIChatbotPreview />

      {/* 4. Career Domains */}
      <section id="domains" className="relative z-10 py-32 max-w-7xl mx-auto px-4 scroll-reveal">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Choose Your <span className="text-primary">Path</span></h2>
          <p className="text-gray-400">Join domain-specific WhatsApp groups to get tailored guidance.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain, i) => (
            <Tilt key={i} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} className="h-full">
              <div className="p-8 rounded-3xl glass-card border border-white/10 hover:border-white/30 h-full relative group overflow-hidden transition-all duration-500">
                <div className={`absolute -right-10 -top-10 w-40 h-40 ${domain.glow}/20 rounded-full blur-[50px] group-hover:${domain.glow}/40 transition-all`}></div>
                <domain.icon className={`w-12 h-12 mb-6 ${domain.color}`} />
                <h3 className="text-2xl font-bold mb-2 relative z-10">{domain.title}</h3>
                <p className="text-gray-400 mb-8 relative z-10">{domain.desc}</p>
                <a href={getWaLink(`Hi, I want guidance for ${domain.title}`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-white bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors relative z-10">
                  Get Guidance <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      {/* 5. Find Your Domain Quiz */}
      <DomainQuiz />

      {/* 6. Beginner Roadmaps */}
      <StudentJourneyMap />

      {/* 7. Opportunities Hub */}
      <section className="relative z-10 py-32 max-w-7xl mx-auto px-4 scroll-reveal">
        <div className="p-12 rounded-[3rem] glass-card border border-white/10 relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[80px]"></div>
          <Briefcase className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-black mb-4">Latest Opportunities</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Find hackathons, internships, and open-source programs shared directly by the community.</p>
          <a href="https://unstop.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-background-dark rounded-xl font-bold hover:scale-105 transition-transform">
            Browse Opportunities
          </a>
        </div>
      </section>

      {/* 8. Mentor & Community Section */}
      <section className="relative z-10 py-32 bg-white/5 border-y border-white/10 scroll-reveal">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-4">Talk to <span className="text-accent">Mentors</span></h2>
              <p className="text-gray-400 max-w-xl">1-on-1 personalized guidance, resume reviews, and doubt clearing over WhatsApp.</p>
            </div>
            <Link to="/mentors" className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/10 transition-colors font-bold whitespace-nowrap">
              View All Mentors
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Koushick Mondal', role: 'Founder', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Koushick', waNumber: '918900500157' },
              { name: 'Roshni Sonar', role: 'Mentor & Dev', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roshni', waNumber: '919669930622' },
              { name: 'Ritam Majumdar', role: 'Tech Lead', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ritam', waNumber: '918100501748' }
            ].map((m, i) => (
              <div key={i} className="p-6 rounded-3xl glass-card border border-white/10 text-center hover:-translate-y-2 transition-transform duration-300">
                <img src={m.img} alt={m.name} className="w-24 h-24 mx-auto rounded-2xl bg-white/5 border border-white/10 mb-4" />
                <h3 className="text-xl font-bold text-white">{m.name}</h3>
                <p className="text-primary text-sm font-medium mb-6">{m.role}</p>
                <a href={`https://wa.me/${m.waNumber}?text=${encodeURIComponent(`Hi ${m.name}, I found you on GrowBharat and need some career guidance.`)}`} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-[#25D366] hover:text-white transition-colors font-bold">
                  <MessageSquare className="w-4 h-4" /> Chat on WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Project Collaboration Hub */}
      <ProjectHubPreview />

      {/* 10. Student Success Stories */}
      <Testimonials />

      {/* 11. Resources Vault */}
      <ResourceVault />

      {/* 12. Daily Career Tips */}
      <DailyTips />

      {/* 13. Community & Trust Stats */}
      <section className="relative z-10 py-32 bg-primary/5 border-t border-primary/20 scroll-reveal">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">The Power of <span className="text-primary">Community</span></h2>
            <p className="text-gray-400">Why do students fail? Lack of consistency, no mentorship, and fear of starting. Our community solves this.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
            <div>
              <div className="text-5xl font-black text-primary mb-2">5,000+</div>
              <div className="text-gray-400 font-medium">Active Students</div>
            </div>
            <div>
              <div className="text-5xl font-black text-secondary mb-2">50+</div>
              <div className="text-gray-400 font-medium">WhatsApp Groups</div>
            </div>
            <div>
              <div className="text-5xl font-black text-accent mb-2">24/7</div>
              <div className="text-gray-400 font-medium">Peer Support</div>
            </div>
          </div>
          
          {/* Anonymous Help Integrated here */}
          <div className="max-w-3xl mx-auto text-center p-8 rounded-3xl glass-card border border-red-500/20">
            <HeartHandshake className="w-12 h-12 text-red-500 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <h3 className="text-2xl font-bold mb-4">Feeling Stressed?</h3>
            <p className="text-gray-400 mb-6">Reach out to our senior coordinators for anonymous guidance regarding academic stress or placement anxiety.</p>
            <a href={getWaLink("Hi, I'm feeling a bit lost with my studies and just need someone to talk to for guidance.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 text-red-500 border border-red-500/30 font-bold hover:bg-red-500 hover:text-white transition-all">
              <MessageSquare className="w-4 h-4" /> Reach Out Anonymously
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
