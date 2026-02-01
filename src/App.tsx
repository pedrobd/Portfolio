import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Templates = React.lazy(() => import('./pages/Templates'));
const Vibecoding = React.lazy(() => import('./pages/Vibecoding'));
const Competencies = React.lazy(() => import('./pages/Competencies'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Blog = React.lazy(() => import('./pages/Blog'));


const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto"
    >
      {children}
    </motion.div>
  );
};

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-background overflow-x-hidden grain">
        {/* Visual Background Elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full animate-float" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <Navbar />

        <main className="relative z-10">
          <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-zinc-500 font-mono">LOADING_SEQUENCE...</div>}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                <Route path="/templates" element={<PageTransition><Templates /></PageTransition>} />
                <Route path="/vibecoding" element={<PageTransition><Vibecoding /></PageTransition>} />
                <Route path="/competencies" element={<PageTransition><Competencies /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
                <Route path="/blog/:slug" element={<PageTransition><Blog /></PageTransition>} />

              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        {/* Screen Noise Overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>
    </Router>
  );
}

export default App;
