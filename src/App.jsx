import React, { lazy, Suspense } from 'react';
import { ThemeProvider } from './context/AppThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';

// Lazy loading components for performance optimization
const Projects = lazy(() => import('./components/Projects'));
const Resume = lazy(() => import('./components/Resume'));
const Contact = lazy(() => import('./components/Contact'));

// Loading spinner fallback for lazy components
const LoadingFallback = () => (
  <div className="container py-5 text-center">
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <div className="app-container min-vh-100 bg-body text-body">
        <Navbar />
        
        <main>
          <Hero />
          
          <About />
          
          <Skills />
          
          <Suspense fallback={<LoadingFallback />}>
            <Projects />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Resume />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Contact />
          </Suspense>
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
