// components/TechStack.jsx
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const TechStack = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const techCategories = [
    {
      title: "Frontend",
      color: "cyan",
      technologies: [
        {
          name: "React",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
        },
        {
          name: "TypeScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
        },
        {
          name: "JavaScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
        },
        {
          name: "Tailwind CSS",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
        },
        {
          name: "HTML5",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
        },
        {
          name: "CSS3",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
        },
      ],
    },
    {
      title: "Backend",
      color: "purple",
      technologies: [
        {
          name: "Node.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
        },
        {
          name: "Python",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        },
        {
          name: "Express",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
        },
        {
          name: "Flask",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
        },
        {
          name: "Laravel",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
        },
        {
          name: "PHP",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
        },
      ],
    },
    {
      title: "Database",
      color: "green",
      technologies: [
        {
          name: "MongoDB",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
        },
        {
          name: "PostgreSQL",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
        },
        {
          name: "MySQL",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
        },
        {
          name: "SQLite",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
        },
      ],
    },
    {
      title: "Services/Cloud",
      color: "blue",
      technologies: [
        {
          name: "Vercel",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
        },
        {
          name: "Netlify",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg",
        },
        {
          name: "Git",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        },
      ],
    },
  ];

  const floatingTechIcons = [
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      name: "React",
      delay: 0.1,
      x: "5%",
      y: "15%",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      name: "Node",
      delay: 0.2,
      x: "90%",
      y: "20%",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      name: "MongoDB",
      delay: 0.3,
      x: "10%",
      y: "80%",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
      name: "AWS",
      delay: 0.4,
      x: "85%",
      y: "75%",
    },
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      name: "Docker",
      delay: 0.5,
      x: "50%",
      y: "10%",
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: {
        border: "border-cyan-400/30",
        hoverBorder: "hover:border-cyan-400/60",
        text: "text-cyan-400",
        hoverText: "hover:text-cyan-300",
        bg: "bg-cyan-500/10",
      },
      purple: {
        border: "border-purple-400/30",
        hoverBorder: "hover:border-purple-400/60",
        text: "text-purple-400",
        hoverText: "hover:text-purple-300",
        bg: "bg-purple-500/10",
      },
      green: {
        border: "border-green-400/30",
        hoverBorder: "hover:border-green-400/60",
        text: "text-green-400",
        hoverText: "hover:text-green-300",
        bg: "bg-green-500/10",
      },
      blue: {
        border: "border-blue-400/30",
        hoverBorder: "hover:border-blue-400/60",
        text: "text-blue-400",
        hoverText: "hover:text-blue-300",
        bg: "bg-blue-500/10",
      },
    };
    return colors[color] || colors.cyan;
  };

  return (
    <section
      id="techstack"
      className="py-20 bg-fixed bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
      ref={ref}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        {/* Floating Tech Icons */}
        {floatingTechIcons.map((tech, index) => (
          <motion.div
            key={tech.name}
            className="absolute text-cyan-400/15"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
            }
            transition={{ duration: 0.8, delay: tech.delay }}
            style={{ left: tech.x, top: tech.y }}
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 3, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: tech.delay,
              }}
              className="w-8 h-8 flex items-center justify-center"
            >
              <img src={tech.icon} alt={tech.name} className="w-6 h-6" />
            </motion.div>
          </motion.div>
        ))}

        {/* Animated Orbs */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-80 h-80 bg-cyan-500/3 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-purple-500/3 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{ duration: 11, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Tech Stack</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Technologies I use to build full-stack applications
          </p>
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {techCategories.map((category, categoryIndex) => {
            const colorClasses = getColorClasses(category.color);

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
                className="bg-slate-700/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`p-2 rounded-lg ${colorClasses.bg} ${colorClasses.border}`}
                  >
                    <div
                      className={`w-6 h-6 flex items-center justify-center ${colorClasses.text}`}
                    >
                      {/* Simple icon representation for category */}
                      {category.title === "Frontend" && (
                        <img
                          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                          className="w-5 h-5"
                          alt="Frontend"
                        />
                      )}
                      {category.title === "Backend" && (
                        <img
                          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                          className="w-5 h-5"
                          alt="Backend"
                        />
                      )}
                      {category.title === "Database" && (
                        <img
                          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
                          className="w-5 h-5"
                          alt="Database"
                        />
                      )}
                      {category.title === "Services/Cloud" && (
                        <img
                          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg"
                          className="w-5 h-5"
                          alt="Cloud"
                        />
                      )}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Technologies Grid - NEW LAYOUT: Icon Top, Name Bottom */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.9 }
                      }
                      transition={{
                        duration: 0.4,
                        delay: 0.4 + categoryIndex * 0.1 + techIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`flex flex-col items-center gap-2 bg-slate-600/20 ${colorClasses.border} p-4 rounded-lg text-slate-200 hover:text-white ${colorClasses.hoverBorder} transition-all duration-300 group cursor-pointer`}
                    >
                      {/* Icon - Top */}
                      <div className="w-12 h-12 flex items-center justify-center">
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          className="w-8 h-8 transition-all duration-300 group-hover:scale-110"
                        />
                      </div>

                      {/* Name - Bottom */}
                      <span className="text-sm font-medium text-center group-hover:font-semibold transition-all duration-300">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Exploring */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-slate-400 text-lg mb-4">Currently Exploring</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              {
                name: "TensorFlow",
                icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
              },
              {
                name: "Next.js",
                icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
              },
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.4, delay: 1.0 + index * 0.1 }}
                className="flex flex-col items-center gap-2 bg-slate-600/30 text-slate-300 px-4 py-3 rounded-lg border border-slate-500/30 hover:border-cyan-400/30 hover:text-cyan-300 transition-all duration-300"
              >
                <img src={tech.icon} alt={tech.name} className="w-6 h-6" />
                <span className="text-sm font-medium">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
