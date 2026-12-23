import React, { Suspense, lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

const Stats = lazy(() => import('./components/Stats'));

const StatsFallback = () => (
  <section
    aria-label="Loading activity metrics"
    className="section-band bg-bg-primary border-b border-border"
  >
    <div className="container-shell">
      <div className="h-7 w-48 rounded bg-bg-elevated mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="h-56 lg:col-span-8 rounded-card bg-bg-secondary border border-border" />
        <div className="h-56 lg:col-span-4 rounded-card bg-bg-secondary border border-border" />
      </div>
    </div>
  </section>
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg-primary text-ink-primary">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <ErrorBoundary
            fallback={
              <section className="section-band bg-bg-primary border-b border-border">
                <div className="container-shell">
                  <div className="p-6 rounded-card bg-bg-secondary border border-border text-sm text-ink-secondary">
                    Activity metrics could not be loaded right now.
                  </div>
                </div>
              </section>
            }
          >
            <Suspense fallback={<StatsFallback />}>
              <Stats />
            </Suspense>
          </ErrorBoundary>
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
