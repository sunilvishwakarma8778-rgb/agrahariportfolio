import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { DesignProcess } from "./components/DesignProcess";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CursorFollower } from "./components/CursorFollower";
import { ScrollToTop } from "./components/ScrollToTop";
import { FloatingElements } from "./components/FloatingElements";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loading
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isLoading]);

  return (
    <div
      className="min-h-screen bg-[#050816] overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <FloatingElements />
      <CursorFollower />
      <ScrollToTop />
      
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navigation />

          <main id="home">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <DesignProcess />
            <Education />
            <Contact />
          </main>

          <Footer />
        </motion.div>
      )}
    </div>
  );
}
