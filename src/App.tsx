import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';
import Layout from './components/layout/Layout';
import PageWrapper from './components/layout/PageWrapper';

// Pages
import Home from './pages/Home';


import Roadmaps from './pages/Roadmaps';
import Mentors from './pages/Mentors';
import Opportunities from './pages/Opportunities';
import GenerateRoadmap from './pages/GenerateRoadmap';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MockInterview from './pages/MockInterview';
import Analytics from './pages/Analytics';
import ProjectHub from './pages/ProjectHub';
import Resources from './pages/Resources';
import LevelWidget from './components/ui/LevelWidget';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<PageWrapper><Home /></PageWrapper>} />


          <Route path="roadmaps" element={<PageWrapper><Roadmaps /></PageWrapper>} />
          <Route path="roadmaps/generate" element={<PageWrapper><GenerateRoadmap /></PageWrapper>} />
          <Route path="mentors" element={<PageWrapper><Mentors /></PageWrapper>} />
          <Route path="opportunities" element={<PageWrapper><Opportunities /></PageWrapper>} />
          <Route path="projects" element={<PageWrapper><ProjectHub /></PageWrapper>} />
          <Route path="resources" element={<PageWrapper><Resources /></PageWrapper>} />
          <Route path="resume-analyzer" element={<PageWrapper><ResumeAnalyzer /></PageWrapper>} />
          <Route path="mock-interview" element={<PageWrapper><MockInterview /></PageWrapper>} />
          <Route path="analytics" element={<PageWrapper><Analytics /></PageWrapper>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.03, duration: 2.5, smoothWheel: true, wheelMultiplier: 0.8 }}>
      <LevelWidget />
      <Router>
        <AnimatedRoutes />
      </Router>
      <VercelAnalytics />
    </ReactLenis>
  );
}

export default App;
