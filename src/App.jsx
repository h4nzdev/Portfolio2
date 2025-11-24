// App.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certificates from "./components/Certifcates";
import Footer from "./components/Footer";
import { ChevronUp } from "lucide-react";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900"
          >
            <motion.div
              initial={{ y: "100vh" }}
              animate={{ y: 0 }}
              exit={{ y: "-100vh" }}
              transition={{
                duration: 0.8,
                type: "spring",
                stiffness: 80,
                damping: 15,
              }}
              className="text-center w-full"
            >
              {/* Fixed Container for Name */}
              <div className="mb-16">
                {" "}
                {/* Increased margin to separate from loader */}
                <motion.h1
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-5xl lg:text-7xl font-bold text-white"
                >
                  Hanz Dev
                </motion.h1>
              </div>

              {/* Wave Loading Component - Fixed Height Container */}
              <div className="h-12 flex items-center justify-center">
                {" "}
                {/* Fixed height container */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex justify-center items-end gap-1 h-8" /* Fixed height for wave */
                >
                  {[0, 1, 2, 3, 4].map((index) => (
                    <motion.div
                      key={index}
                      animate={{
                        height: ["10px", "30px", "10px"],
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: index * 0.1,
                        ease: "easeInOut",
                      }}
                      className="w-2 bg-cyan-400 rounded-full"
                      style={{ height: "10px" }}
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Content */}
      <div
        className={
          showSplash
            ? "opacity-0"
            : "opacity-100 transition-opacity duration-500"
        }
      >
        {/* Header Component */}
        <Header />

        {/* Main Content */}
        <main>
          <Hero />
          <TechStack />
          <Projects />
          <Education />
          <Certificates />
          <Footer />
        </main>

        {/* Background Pattern */}
        <div className="fixed inset-0 -z-10 opacity-5">
          <div className="w-full h-full bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>
      </div>
    </div>
  );
}

export default App;
