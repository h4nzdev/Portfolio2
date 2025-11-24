// components/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code,
  Palette,
  Rocket,
  Github,
  Download,
  Sparkles,
  Cpu,
  Database,
  Cloud,
  Zap,
} from "lucide-react";

const Hero = () => {
  const floatingTechIcons = [
    {
      icon: <Code className="w-6 h-6" />,
      name: "React",
      delay: 2.1, // Added 2 seconds for splash screen
      x: "10%",
      y: "20%",
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      name: "Node.js",
      delay: 2.2,
      x: "85%",
      y: "25%",
    },
    {
      icon: <Database className="w-6 h-6" />,
      name: "MongoDB",
      delay: 2.3,
      x: "15%",
      y: "70%",
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      name: "AWS",
      delay: 2.4,
      x: "80%",
      y: "65%",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      name: "TypeScript",
      delay: 2.5,
      x: "45%",
      y: "15%",
    },
  ];

  const stats = [
    { number: "2.5+", label: "Years Experience", delay: 2.6 },
    { number: "30+", label: "Projects Built", delay: 2.7 },
    { number: "90%", label: "Client Satisfaction", delay: 2.8 },
  ];

  return (
    <section
      id="hero"
      className="bg-fixed min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        {/* Floating Tech Icons */}
        {floatingTechIcons.map((tech, index) => (
          <motion.div
            key={tech.name}
            className="absolute text-cyan-400/20"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: tech.delay }}
            style={{ left: tech.x, top: tech.y }}
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: tech.delay,
              }}
            >
              {tech.icon}
            </motion.div>
          </motion.div>
        ))}

        {/* Animated Orbs */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 2.0 }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2.0 }}
        />
      </div>

      <div className="container mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-screen relative z-10">
        {/* Main Content - Centered */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.0 }} // 2 second delay
            className="inline-flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-700 mb-8"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-slate-300">
              Available for new opportunities
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }} // 2.2 second delay
            className="mb-8"
          >
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                Hanz Christian Magbal
              </span>
            </h1>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 2.4 }} // 2.4 second delay
              className="text-2xl lg:text-3xl text-slate-300 font-light mb-4"
            >
              Full Stack Developer &
              <motion.span
                animate={{
                  backgroundPosition: ["0%", "100%", "0%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 2.4, // Match the delay
                }}
                className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent bg-[length:200%_100%] font-semibold ml-3"
              >
                AI & ML Enthusiast
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.6 }} // 2.6 second delay
            className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            I'm driven by curiosity for AI and new technologies, building
            solutions that improve experiences and make a real difference.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.8 }} // 2.8 second delay
            className="grid grid-cols-3 gap-8 mb-12 max-w-md mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: stat.delay }}
                className="text-center"
              >
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.0 }} // 3 second delay
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-3 transition-all duration-300 shadow-lg shadow-cyan-500/25"
            >
              <span>Explore My Work</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 3.0 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.a>

            <div className="flex gap-3">
              <motion.a
                href="https://github.com/h4nzdev"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 border border-slate-700 hover:border-slate-600"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                href="./resume.docx"
                download
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent hover:bg-slate-800 text-white px-6 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 border border-cyan-500 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <Download className="w-5 h-5" />
                <span>Resume</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Tech Stack Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 3.2 }} // 3.2 second delay
            className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 max-w-md mx-auto"
          >
            <p className="text-slate-400 text-sm mb-3">
              Currently working with
            </p>
            <div className="flex justify-center gap-6 text-slate-300">
              {["React", "TypeScript", "Node.js", "Tailwind"].map(
                (tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 3.4 + index * 0.1 }}
                    className="text-sm font-medium hover:text-cyan-400 transition-colors duration-300"
                  >
                    {tech}
                  </motion.span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.5 }} // 3.5 second delay
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 3.5 }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-slate-400 text-sm mb-2">Scroll to discover</p>
          <div className="w-6 h-10 border-2 border-cyan-400/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 3.5 }}
              className="w-1 h-3 bg-cyan-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
