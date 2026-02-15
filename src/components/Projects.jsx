// components/Projects.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  ArrowUpRight,
  Image,
  Monitor,
  Smartphone,
  Globe,
  Code2,
  Cpu,
  Database,
  Cloud,
  Palette,
} from "lucide-react";

//Project 1
import medora1 from "../assets/projects/medora/medora1.png";
import medora2 from "../assets/projects/medora/medora2.png";
import medora3 from "../assets/projects/medora/medora3.png";

//Project 2
import sug1 from "../assets/projects/sugvoyage/sug1.png";
import sug2 from "../assets/projects/sugvoyage/sug2.png";
import sug3 from "../assets/projects/sugvoyage/sug3.png";
import sug4 from "../assets/projects/sugvoyage/sug4.png";

//Project 3
import savvi1 from "../assets/projects/savvi/savvi1.png";
import savvi2 from "../assets/projects/savvi/savvi2.png";
import savvi3 from "../assets/projects/savvi/savvi3.png";

//Project 4
import onboard1 from "../assets/projects/on_board/onboard1.png";
import onboard2 from "../assets/projects/on_board/onboard2.png";
import onboard3 from "../assets/projects/on_board/onboard3.png";
import onboard4 from "../assets/projects/on_board/onboard4.png";
import onboard5 from "../assets/projects/on_board/onboard5.png";

//Project 5
import gymmo1 from "../assets/projects/gymmo/gymmo1.png";
import gymmo2 from "../assets/projects/gymmo/gymmo2.png";
import gymmo3 from "../assets/projects/gymmo/gymmo3.png";

//Project 6
import petrest1 from "../assets/projects/petrest/petrest1.png";
import petrest2 from "../assets/projects/petrest/petrest2.jpg";
import petrest3 from "../assets/projects/petrest/petrest3.jpg";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const projects = [
    {
      id: 1,
      title: "Medora",
      description:
        "Full-stack medical management system with React, Node.js, and MongoDB, featuring appointments, medical records, chat, and admin dashboard.",
      longDescription:
        "A comprehensive healthcare platform connecting patients, clinics, and admins. Features include appointment scheduling, secure medical records, real-time chat, billing and payments, admin dashboard for management, and a responsive design that works seamlessly across all devices.",
      images: [medora1, medora2, medora3],
      tech: ["React", "Node.js", "MongoDB", "Tailwindcss"],
      link: "https://medora-dun.vercel.app/",
      github: "https://github.com/h4nzdev/Medora",
      category: "Full Stack",
      featured: true,
      device: "desktop",
    },
    {
      id: 2,
      title: "SugVoyage",
      description:
        "Travel app with geofencing, AI-powered itinerary planning, and nearby spot notifications.",
      longDescription:
        "Sugvoyage is a smart travel app that helps users discover nearby places using geofencing. It sends notifications for interesting spots and integrates an AI planner to automatically generate personalized travel itineraries, making trip planning easier and more fun.",
      images: [sug1, sug2, sug3, sug4],
      tech: ["React", "Tailwindcss", "MongoDB", "OpenRouteService"],
      link: "https://sug-voyage-psi.vercel.app/",
      github: "https://github.com/h4nzdev/SugVoyage",
      category: "Full Stack",
      featured: false,
      device: "desktop",
    },
    {
      id: 3,
      title: "Savvi",
      description:
        "Community safety platform with real-time incident reporting, emergency alerts, and interactive maps built with React, Express, and MongoDB.",
      longDescription:
        "SafetyApp is a comprehensive community safety platform that empowers users to report incidents, track emergencies, and coordinate responses. Features include real-time SOS alerts, interactive incident maps, emergency route planning, community notifications, and responsive design with dark mode support, all built with a modern React frontend and an Express + MongoDB backend.",
      images: [savvi1, savvi2, savvi3],
      tech: ["React", "API", "Chart.js", "Geolocation"],
      link: "#",
      github: "https://github.com/h4nzdev/SafetyApp",
      category: "Full Stack",
      featured: true,
      device: "desktop",
    },
    {
      id: 4,
      title: "Employee Onboard System",
      description:
        "Employee Onboarding System: A full-stack web application for managing employee onboarding with secure authentication, task tracking, and a client portal.",
      longDescription:
        "The Employee Onboarding System is a comprehensive platform designed to streamline the onboarding process for HR departments and new employees. It features secure role-based authentication, employee record management, task assignment and tracking, job offer management, and a dedicated client portal. Built with Node.js, Express, and MongoDB on the backend, and React with TypeScript and Tailwind CSS on the frontend, it provides a responsive, user-friendly interface with seamless API integration and real-time notifications.",
      images: [onboard1, onboard2, onboard3, onboard4, onboard5],
      tech: ["React", "TypeScript", "MongoDB", "WebSockets"],
      link: "#",
      github: "https://github.com/h4nzdev/Employee_OnBoard",
      category: "Full Stack",
      featured: false,
      device: "desktop",
    },
    {
      id: 5,
      title: "Gymmo",
      description:
        "Responsive portfolio with modern design and smooth animations.",
      longDescription:
        "A beautifully crafted portfolio website showcasing modern web development practices. Features smooth animations, responsive design, performance optimization, and clean code architecture that demonstrates professional frontend skills.",
      images: [gymmo1, gymmo2, gymmo3],
      tech: ["React", "Framer Motion", "Tailwind", "Lucide React"],
      link: "https://gymmo.vercel.app/",
      github: "https://github.com/h4nzdev/Gymmo",
      category: "Frontend",
      featured: true,
      device: "desktop",
    },
    {
      id: 6,
      title: "RestPet",
      description:
        "Pet burial booking system with scheduling and management features.",
      longDescription:
        "A web-based pet burial booking system that allows pet owners to reserve burial services for their beloved pets. The platform includes booking management, service selection, scheduling, customer records, and an admin dashboard to monitor reservations. Designed to provide a simple and respectful process during difficult times.",
      images: [petrest1, petrest2, petrest3],
      tech: ["Laravel", "HTML/CSS", "Bootstrap", "MySQL"],
      link: "#",
      github: "https://github.com/h4nzdev/RestPet",
      category: "Full Stack",
      featured: false,
      device: "desktop",
    }

  ];

  const floatingTechIcons = [
    {
      icon: <Cpu className="w-5 h-5" />,
      name: "React",
      delay: 0.1,
      x: "8%",
      y: "15%",
    },
    {
      icon: <Database className="w-5 h-5" />,
      name: "Database",
      delay: 0.2,
      x: "92%",
      y: "25%",
    },
    {
      icon: <Cloud className="w-5 h-5" />,
      name: "Cloud",
      delay: 0.3,
      x: "5%",
      y: "75%",
    },
    {
      icon: <Palette className="w-5 h-5" />,
      name: "Design",
      delay: 0.4,
      x: "88%",
      y: "80%",
    },
    {
      icon: <Code2 className="w-5 h-5" />,
      name: "Code",
      delay: 0.5,
      x: "45%",
      y: "12%",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-fixed bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
      ref={ref}
    >
      {/* Background Effects - Same as Hero & TechStack */}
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
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.12, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/3 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Interactive showcase of my work with unique card-flip experience
          </p>
        </motion.div>

        {/* Projects Grid - Alternating Layout */}
        <div className="space-y-20">
          {projects.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
              layout={index % 2 === 0 ? "image-left" : "image-right"}
            />
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-slate-700/50 hover:bg-slate-600/50 text-white px-8 py-4 rounded-xl font-semibold border border-slate-600/50 hover:border-slate-500/50 transition-all duration-300 backdrop-blur-sm"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectShowcase = ({ project, index, isInView, layout }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12   ${layout === "image-right" ? "lg:flex-row-reverse" : ""
        }`}
    >
      {/* Image/Visual Section - 60% width */}
      <div className="lg:w-3/5 w-full">
        <motion.div
          className="relative bg-slate-700/30 rounded-2xl border border-slate-600/50 overflow-hidden backdrop-blur-sm"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          {/* Device Frame */}
          <div
            className={`relative ${project.device === "mobile" ? "max-w-sm mx-auto" : "w-full"
              }`}
          >
            {/* Device Mockup */}
            <div
              className={`relative ${project.device === "mobile" ? "p-4" : "p-0"
                }`}
            >
              {project.device === "mobile" && (
                <div className="absolute inset-0 border-8 border-slate-600 rounded-[2rem] pointer-events-none z-10" />
              )}

              {/* Image Carousel */}
              <div className="relative aspect-video bg-slate-600/50 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full"
                  >
                    {/* Check if image is a placeholder or actual image */}
                    {project.images[currentImageIndex].includes(
                      "placeholder"
                    ) ? (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 bg-gradient-to-br from-slate-600 to-slate-700">
                        <div className="text-center">
                          <Image className="w-12 h-12 mx-auto mb-3 opacity-50" />
                          <p className="text-sm font-medium">
                            Project Screenshot {currentImageIndex + 1}
                          </p>
                          <p className="text-xs mt-1">
                            Add your project images
                          </p>
                        </div>
                      </div>
                    ) : (
                      // Actual image
                      <img
                        src={project.images[currentImageIndex]}
                        alt={`${project.title} screenshot ${currentImageIndex + 1
                          }`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Carousel Controls */}
                {project.images.length > 1 && (
                  <>
                    <motion.button
                      onClick={prevImage}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: isHovered ? 1 : 0, x: 0 }}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-800/90 text-white p-3 rounded-full backdrop-blur-sm border border-slate-600/50 hover:bg-slate-700/90 transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      onClick={nextImage}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: isHovered ? 1 : 0, x: 0 }}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-slate-800/90 text-white p-3 rounded-full backdrop-blur-sm border border-slate-600/50 hover:bg-slate-700/90 transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </motion.button>

                    {/* Image Indicators */}
                    <motion.div
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: isHovered ? 1 : 0.7, y: 0 }}
                    >
                      {project.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex
                              ? "bg-white scale-125"
                              : "bg-white/50 hover:bg-white/70"
                            }`}
                        />
                      ))}
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Device Type Indicator */}
          <div className="absolute top-4 left-4 z-20">
            <div className="flex items-center gap-2 bg-slate-800/90 backdrop-blur-sm text-slate-200 px-3 py-1.5 rounded-full text-xs font-medium border border-slate-600/50">
              {project.device === "mobile" ? (
                <Smartphone className="w-3 h-3" />
              ) : (
                <Monitor className="w-3 h-3" />
              )}
              <span>{project.device === "mobile" ? "Mobile" : "Desktop"}</span>
            </div>
          </div>

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 right-4 z-20">
              <div className="flex items-center gap-2 bg-cyan-500/20 backdrop-blur-sm text-cyan-300 px-3 py-1.5 rounded-full text-xs font-medium border border-cyan-400/30">
                <span>⭐ Featured</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Content Section - 40% width */}
      <div className="lg:w-2/5 w-full">
        <motion.div
          className="bg-slate-700/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-600/50 h-full"
          initial={{ opacity: 0, x: layout === "image-left" ? 50 : -50 }}
          animate={
            isInView
              ? { opacity: 1, x: 0 }
              : { opacity: 0, x: layout === "image-left" ? 50 : -50 }
          }
          transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
        >
          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium border border-cyan-400/20 mb-6">
            <Code2 className="w-4 h-4" />
            {project.category}
          </div>

          {/* Title */}
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Stack - Limited to 4 */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.slice(0, 4).map((tech) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.5 }}
                className="bg-slate-600/50 text-slate-200 px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-500/30 hover:border-cyan-400/30 transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Action Buttons - Consistent Alignment */}
          <div className="flex gap-4">
            <motion.a
              href={project.link}
              target="_blank"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex-1 justify-center shadow-lg shadow-cyan-500/20"
            >
              <Globe className="w-4 h-4" />
              <span>Live Demo</span>
            </motion.a>

            <motion.a
              href={project.github}
              target="_blank"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-slate-600 hover:bg-slate-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex-1 justify-center border border-slate-500/50 hover:border-slate-400/50"
            >
              <Github className="w-4 h-4" />
              <span>Code</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Projects;
