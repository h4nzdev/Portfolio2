// components/Education.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Calendar,
  MapPin,
  Award,
  BookOpen,
  GraduationCap,
  Star,
  Cpu,
  Database,
  Cloud,
  Code2,
  ChevronRight,
  ChevronLeft,
  Users,
  Target,
  Rocket,
  Lightbulb,
  Image,
} from "lucide-react";

// Import your education images
import elementaryImg from "../assets/school/cabalagnan.jpg";
import highschoolImg from "../assets/school/lahug.jpg";
import collegeImg from "../assets/school/uspf.webp";

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  const [activeLevel, setActiveLevel] = useState(0);

  const educationJourney = [
    {
      level: "Elementary",
      school: "Cabalagnan Elementary School",
      period: "2010 - 2017",
      location: "Guimaras, Cabalagnan Nueva Valencia",
      description:
        "Completed elementary school and learned the basics of reading, writing, and math while making friends and exploring new hobbies.",
      longDescription:
        "During elementary school, I enjoyed playing with classmates, learning new things, and discovering what I liked, like drawing and reading stories. It was a time of curiosity and fun experiences.",
      achievements: [
        "Participated in classroom activities",
        "Enjoyed sports and games during recess",
        "Loved storytelling and drawing",
      ],
      skills: ["Curiosity", "Friendship", "Teamwork", "Creativity"],
      image: elementaryImg,
      color: "from-blue-500 to-cyan-500",
      milestone: "Foundation",
      stats: { gpa: "N/A", awards: 0, projects: 0 },
    },
    {
      level: "High School",
      school: "Lahug Night High School",
      period: "2017 - 2020",
      location: "Cebu City, Gorordo Avenue Lahug",
      description:
        "Completed high school with a focus on general academics, gradually discovering interests and preparing for senior high achievements.",
      longDescription:
        "During high school, I focused on learning core subjects like Math, Science, and English. I enjoyed group activities, classroom projects, and slowly explored my interests. In senior high (Grade 12), I graduated with honors, achieving an average of 91%.",
      achievements: [
        "Graduated with Honors in Grade 12",
        "Participated in class activities and projects",
        "Built friendships and teamwork skills",
      ],
      skills: ["Discipline", "Teamwork", "Curiosity", "Responsibility"],
      image: highschoolImg,
      color: "from-purple-500 to-pink-500",
      milestone: "Foundation for Higher Learning",
      stats: { gpa: "91%", awards: 1, projects: 0 },
    },
    {
      level: "College",
      school: "USPF - Information and Technology",
      period: "2022 - Present",
      location: "Cebu City, Salinas Drive Lahug",
      description:
        "Bachelor of Science in Information and Technology with focus on Web/App Development and Arduino",
      longDescription:
        "Currently studying Bachelor of Science in Information and Technology, learning web and app development, programming basics, and electronics with Arduino. Gaining hands-on experience through class projects and gradually exploring software development and cloud technologies.",
      achievements: [
        "Top 3 Winner - University Hackathon 2023",
        "2nd Place - Department Hackathon",
        "1st Place - Arduino Innovation Project",
        "Completed NC2 Certification in Networking Skills (Testda)",
      ],
      skills: [
        "Web Development",
        "App Development",
        "Arduino Projects",
        "Networking Basics",
      ],
      image: collegeImg, // Actual image import
      color: "from-amber-500 to-orange-500",
      milestone: "Mastery",
      stats: { gpa: "N/A", awards: 4, projects: 40 },
      ongoing: true,
    },
  ];

  const floatingTechIcons = [
    {
      icon: <Code2 className="w-5 h-5" />,
      name: "Code",
      delay: 0.1,
      x: "8%",
      y: "20%",
    },
    {
      icon: <Database className="w-5 h-5" />,
      name: "Database",
      delay: 0.2,
      x: "92%",
      y: "30%",
    },
    {
      icon: <Cloud className="w-5 h-5" />,
      name: "Cloud",
      delay: 0.3,
      x: "5%",
      y: "65%",
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      name: "CPU",
      delay: 0.4,
      x: "88%",
      y: "70%",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      name: "Book",
      delay: 0.5,
      x: "50%",
      y: "15%",
    },
  ];

  const nextLevel = () => {
    setActiveLevel((prev) =>
      prev === educationJourney.length - 1 ? 0 : prev + 1
    );
  };

  const prevLevel = () => {
    setActiveLevel((prev) =>
      prev === 0 ? educationJourney.length - 1 : prev - 1
    );
  };

  return (
    <section
      id="education"
      className="py-20 bg-fixed bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden"
      ref={ref}
      style={{
        backgroundAttachment: "fixed",
      }}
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
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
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
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Learning Journey
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Interactive exploration of my academic growth and achievements
          </p>
        </motion.div>

        {/* Level Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-slate-700/30 backdrop-blur-sm rounded-2xl p-2 border border-slate-600/50">
            {educationJourney.map((edu, index) => (
              <button
                key={index}
                onClick={() => setActiveLevel(index)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeLevel === index
                    ? `bg-gradient-to-r ${edu.color} text-white shadow-lg`
                    : "text-slate-300 hover:text-white hover:bg-slate-600/30"
                }`}
              >
                {edu.level}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Main Education Display */}
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLevel}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start"
            >
              {/* Visual Section - 45% width */}
              <div className="lg:w-2/5 w-full">
                <motion.div
                  className="relative bg-slate-700/30 rounded-2xl border border-slate-600/50 overflow-hidden backdrop-blur-sm"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Milestone Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <div className="flex items-center gap-2 bg-slate-800/90 backdrop-blur-sm text-slate-200 px-4 py-2 rounded-full text-sm font-medium border border-slate-600/50">
                      <Target className="w-4 h-4" />
                      <span>{educationJourney[activeLevel].milestone}</span>
                    </div>
                  </div>

                  {/* Ongoing Badge */}
                  {educationJourney[activeLevel].ongoing && (
                    <div className="absolute top-4 right-4 z-20">
                      <div className="flex items-center gap-2 bg-amber-500/20 backdrop-blur-sm text-amber-300 px-4 py-2 rounded-full text-sm font-medium border border-amber-400/30">
                        <Rocket className="w-4 h-4" />
                        <span>In Progress</span>
                      </div>
                    </div>
                  )}

                  {/* Education Image - UPDATED WITH ACTUAL IMAGE */}
                  <div className="relative aspect-video bg-slate-600/50 overflow-hidden">
                    {educationJourney[activeLevel].image ? (
                      <motion.img
                        src={educationJourney[activeLevel].image}
                        alt={`${educationJourney[activeLevel].school} - ${educationJourney[activeLevel].level}`}
                        className="w-full h-full object-cover"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8 }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 bg-gradient-to-br from-slate-600 to-slate-700">
                        <div className="text-center">
                          <Image className="w-12 h-12 mx-auto mb-3 opacity-50" />
                          <p className="text-sm font-medium">Education Image</p>
                          <p className="text-xs mt-1">
                            {educationJourney[activeLevel].school}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent`}
                    />

                    {/* School Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-white"
                      >
                        <h3 className="text-lg font-bold mb-1">
                          {educationJourney[activeLevel].school}
                        </h3>
                        <p className="text-sm text-slate-200">
                          {educationJourney[activeLevel].period}
                        </p>
                      </motion.div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="p-6 border-t border-slate-600/50">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-white">
                          {educationJourney[activeLevel].stats.gpa}
                        </div>
                        <div className="text-xs text-slate-400">GPA</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">
                          {educationJourney[activeLevel].stats.awards}
                        </div>
                        <div className="text-xs text-slate-400">Awards</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">
                          {educationJourney[activeLevel].stats.projects}+
                        </div>
                        <div className="text-xs text-slate-400">Projects</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Navigation Controls */}
                <div className="flex justify-between mt-6">
                  <motion.button
                    onClick={prevLevel}
                    whileHover={{ scale: 1.05, x: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-slate-700/50 hover:bg-slate-600/50 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 border border-slate-600/50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </motion.button>
                  <motion.button
                    onClick={nextLevel}
                    whileHover={{ scale: 1.05, x: 2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-slate-700/50 hover:bg-slate-600/50 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 border border-slate-600/50"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* Content Section - 55% width */}
              <div className="lg:w-3/5 w-full">
                <motion.div
                  className="bg-slate-700/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-600/50 h-full"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {/* Header */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-r ${educationJourney[activeLevel].color}`}
                      >
                        {educationJourney[activeLevel].level ===
                          "Elementary" && (
                          <BookOpen className="w-6 h-6 text-white" />
                        )}
                        {educationJourney[activeLevel].level ===
                          "High School" && (
                          <GraduationCap className="w-6 h-6 text-white" />
                        )}
                        {educationJourney[activeLevel].level === "College" && (
                          <Award className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">
                          {educationJourney[activeLevel].school}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-slate-300 mt-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{educationJourney[activeLevel].period}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>
                              {educationJourney[activeLevel].location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-lg text-slate-300 leading-relaxed">
                      {educationJourney[activeLevel].longDescription}
                    </p>
                  </div>

                  {/* Skills Developed */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-cyan-400 mb-3 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Skills Developed
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {educationJourney[activeLevel].skills.map(
                        (skill, index) => (
                          <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="bg-slate-600/50 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium border border-slate-500/30 hover:border-cyan-400/30 transition-all duration-300"
                          >
                            {skill}
                          </motion.span>
                        )
                      )}
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <h4 className="text-lg font-semibold text-cyan-400 mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Key Achievements
                    </h4>
                    <div className="space-y-3">
                      {educationJourney[activeLevel].achievements.map(
                        (achievement, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: index * 0.1 + 0.3,
                            }}
                            className="flex items-start gap-3 p-3 bg-slate-600/30 rounded-lg border border-slate-500/20 hover:border-slate-400/30 transition-all duration-300"
                          >
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-slate-200 text-sm">
                              {achievement}
                            </span>
                          </motion.div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-slate-700/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-600/50 max-w-md mx-auto">
            <div className="flex justify-between items-center mb-4">
              {educationJourney.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeLevel
                      ? "bg-cyan-400 scale-125"
                      : index < activeLevel
                      ? "bg-green-400"
                      : "bg-slate-500"
                  }`}
                />
              ))}
            </div>
            <p className="text-slate-300 text-sm">
              Stage {activeLevel + 1} of {educationJourney.length}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
