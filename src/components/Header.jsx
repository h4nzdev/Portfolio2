// components/Header.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Home,
  Cpu,
  FolderOpen,
  GraduationCap,
  Award,
  ChevronUp,
  ChevronDown,
  Navigation,
} from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isExpanded, setIsExpanded] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const [showRevealButton, setShowRevealButton] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navItems = [
    { name: "Home", id: "hero", icon: <Home className="w-5 h-5" /> },
    { name: "Tech Stack", id: "techstack", icon: <Cpu className="w-5 h-5" /> },
    {
      name: "Projects",
      id: "projects",
      icon: <FolderOpen className="w-5 h-5" />,
    },
    {
      name: "Education",
      id: "education",
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      name: "Certificates",
      id: "certificates",
      icon: <Award className="w-5 h-5" />,
    },
  ];

  // Handle scroll effects and active section
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 100);

      // Determine active section
      const sections = navItems.map((item) => document.getElementById(item.id));
      const current = sections.findIndex((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current !== -1) {
        setActiveSection(navItems[current].id);
      }

      // Auto-hide nav when scrolling down, show reveal button
      if (currentScrollY > lastScrollY && currentScrollY > 300) {
        setIsNavVisible(false);
        setShowRevealButton(true);
        setIsExpanded(false);
      }
      // Auto-show nav when scrolling up
      else if (currentScrollY < lastScrollY && currentScrollY > 100) {
        setShowRevealButton(false);
        setIsNavVisible(true);
      }
      // Hide reveal button at top of page
      else if (currentScrollY < 100) {
        setShowRevealButton(false);
        setIsNavVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Handle smooth scrolling
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsExpanded(false);
    }
  };

  // Show navigation temporarily
  const showNavTemporarily = () => {
    setIsNavVisible(true);
    setShowRevealButton(false);

    // Auto-hide after 3 seconds if not interacted with
    setTimeout(() => {
      if (isNavVisible && !isExpanded) {
        setIsNavVisible(false);
        setShowRevealButton(true);
      }
    }, 3000);
  };

  return (
    <>
      {/* Reveal Button - Shows when nav is hidden */}
      <AnimatePresence>
        {showRevealButton && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={showNavTemporarily}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hover:bg-cyan-500 text-white p-4 rounded-full shadow-2xl shadow-cyan-500/50 border border-cyan-400/50 transition-all duration-300 cursor-pointer"
          >
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronUp size={20} />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom Bar Navigation */}
      <AnimatePresence>
        {isNavVisible && (
          <motion.nav
            initial={{ y: 100, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              backgroundColor: isScrolled
                ? "rgba(15, 23, 42, 0.95)"
                : "rgba(15, 23, 42, 0.90)",
              backdropFilter: isScrolled ? "blur(20px)" : "blur(16px)",
            }}
            exit={{ y: 100, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 30,
            }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 rounded-2xl border border-slate-700/50 shadow-2xl shadow-cyan-500/10"
            onMouseLeave={() => {
              // Auto-hide after delay when mouse leaves (desktop only)
              if (window.innerWidth >= 1024 && !isExpanded) {
                setTimeout(() => {
                  setIsNavVisible(false);
                  setShowRevealButton(true);
                }, 1500);
              }
            }}
          >
            <div className="hidden md:block relative">
              {/* Main Bar */}
              <div className="flex items-center px-6 py-4">
                {/* Logo/Brand */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 cursor-pointer mr-6"
                  onClick={() => scrollToSection("hero")}
                >
                  <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                    <Code2 className="w-4 h-4 text-white" />
                  </div>
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    className="text-white font-bold text-sm whitespace-nowrap overflow-hidden"
                  >
                    Portfolio
                  </motion.span>
                </motion.div>

                {/* Navigation Items */}
                <div className="flex items-center space-x-1">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{
                        scale: 1.1,
                        y: -2,
                        backgroundColor: "rgba(6, 182, 212, 0.1)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 group relative ${
                        activeSection === item.id
                          ? "text-cyan-400 bg-cyan-500/10 border border-cyan-400/20"
                          : "text-slate-400 hover:text-cyan-300"
                      }`}
                    >
                      <motion.div
                        animate={{
                          scale: activeSection === item.id ? 1.2 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {item.icon}
                      </motion.div>

                      <motion.span
                        className="text-xs font-medium whitespace-nowrap"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                      >
                        {item.name}
                      </motion.span>

                      {/* Active indicator */}
                      {activeSection === item.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 w-2 h-2 bg-cyan-400 rounded-full"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>

                {/* Expand/Collapse Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="ml-6 text-slate-400 hover:text-cyan-400 transition-colors duration-300 p-2"
                >
                  {isExpanded ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronUp size={16} />
                  )}
                </motion.button>

                {/* Hide Nav Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setIsNavVisible(false);
                    setShowRevealButton(true);
                  }}
                  className="ml-2 text-slate-400 hover:text-cyan-400 transition-colors duration-300 p-2"
                >
                  <Navigation size={16} />
                </motion.button>
              </div>

              {/* Expanded Section */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="absolute bottom-full left-0 right-0 bg-slate-800/95 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-4 mb-2 shadow-2xl"
                  >
                    {/* Scroll Progress */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm text-slate-300">
                        <span>Navigation Progress</span>
                        <span className="font-semibold">
                          {Math.round(
                            (window.scrollY /
                              (document.body.scrollHeight -
                                window.innerHeight)) *
                              100
                          )}
                          %
                        </span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-2">
                        <motion.div
                          className="h-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                          animate={{
                            width: `${Math.min(
                              (window.scrollY /
                                (document.body.scrollHeight -
                                  window.innerHeight)) *
                                100,
                              100
                            )}%`,
                          }}
                          transition={{ duration: 0.1 }}
                        />
                      </div>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-3 gap-4 pt-2">
                        <div className="text-center">
                          <div className="text-cyan-400 text-lg font-bold">
                            {navItems.length}
                          </div>
                          <div className="text-slate-400 text-xs">Sections</div>
                        </div>
                        <div className="text-center">
                          <div className="text-cyan-400 text-lg font-bold">
                            {navItems.findIndex(
                              (item) => item.id === activeSection
                            ) + 1}
                          </div>
                          <div className="text-slate-400 text-xs">Current</div>
                        </div>
                        <div className="text-center">
                          <div className="text-cyan-400 text-lg font-bold">
                            {Math.round(
                              (window.scrollY /
                                (document.body.scrollHeight -
                                  window.innerHeight)) *
                                100
                            )}
                            %
                          </div>
                          <div className="text-slate-400 text-xs">Viewed</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Progress Bar at Bottom */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-b-2xl"
              animate={{
                scaleX:
                  Math.min(
                    (window.scrollY /
                      (document.body.scrollHeight - window.innerHeight)) *
                      100,
                    100
                  ) / 100,
              }}
              transition={{ duration: 0.1 }}
              style={{ transformOrigin: "left" }}
            />
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Navigation - Always visible but compact */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-2xl"
      >
        <div className="flex items-center p-2">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center gap-1 p-3 rounded-lg transition-all duration-300 ${
                activeSection === item.id
                  ? "text-cyan-400 bg-cyan-500/10"
                  : "text-slate-400 hover:text-cyan-300"
              }`}
            >
              {item.icon}
              <span className="text-xs">{item.name.split(" ")[0]}</span>
            </motion.button>
          ))}
        </div>
      </motion.nav>
    </>
  );
};

export default Header;
