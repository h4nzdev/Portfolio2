// components/Certificates.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ExternalLink,
  Award,
  Calendar,
  Building2,
  Download,
  ChevronRight,
  ChevronLeft,
  Filter,
  Search,
  Cpu,
  Database,
  Cloud,
  Code2,
  Sparkles,
  Trophy,
  Users,
  Target,
} from "lucide-react";

// Import your certificate images
import certificate1 from "../assets/certificates/certificate1.jpg";
import certificate2 from "../assets/certificates/certificate2.jpg";
import certificate3 from "../assets/certificates/certificate3.jpg";
import certificate4 from "../assets/certificates/certificate4.jpg";
import certificate5 from "../assets/certificates/certificate5.jpg";
import certificate6 from "../assets/certificates/certificate6.jpg";

const Certificates = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      id: 1,
      title: "Hackestate: Hackathon 3rd Placer",
      issuer: "Filipino Homes",
      date: "2025",
      image: certificate2,
      link: "#",
      credentialId: "HACKESTATE-2025-3RD",
      skills: ["Teamwork", "Problem Solving", "Innovation", "Web Development"],
      color: "from-purple-500 to-pink-500",
      category: "Competition",
      level: "3rd Place",
      duration: "Hackathon",
      verified: true,
      description:
        "Proud to be part of the USPF team that competed in Hackestate 2025, a local hackathon hosted by Filipino Homes. Our team secured 3rd place, showcasing our technical skills and innovative thinking in a fast-paced, competitive environment.",
    },
    {
      id: 2,
      title: "Innovation: USPF First Placer",
      issuer: "USPF",
      date: "2024",
      image: certificate3,
      link: "#",
      credentialId: "USPF-INNOVATION-2024",
      skills: [
        "Leadership",
        "Presentation",
        "Technical Development",
        "Innovation",
      ],
      color: "from-green-500 to-emerald-500",
      category: "Competition",
      level: "1st Place",
      duration: "Competition",
      verified: true,
      description:
        "A milestone achievement in my tech journey — our team clinched 1st place at USPF's IS Innovation competition with 'SegBIN,' an automated waste segregation system. This experience honed my leadership, presentation, and technical development skills.",
    },
    {
      id: 3,
      title: "Research Congress: Certificate of Appreciation",
      issuer: "USPF",
      date: "2025",
      image: certificate5,
      link: "#",
      credentialId: "USPF-RESEARCH-2025",
      skills: [
        "Research",
        "Presentation",
        "Public Speaking",
        "Technology Innovation",
      ],
      color: "from-orange-500 to-amber-500",
      category: "Award",
      level: "Guest Presenter",
      duration: "Congress",
      verified: true,
      description:
        "Honored to represent our department as a guest presenter at the USPF Research Congress 2025. This event allowed me to showcase my innovation projects and contribute insights on how technology can drive positive change in our community.",
    },
    {
      id: 4,
      title: "NCII: Certificate of Completion",
      issuer: "TESDA",
      date: "2023",
      image: certificate6,
      link: "#",
      credentialId: "TESDA-NCII-2023",
      skills: [
        "Computer Networking",
        "Hardware Setup",
        "System Troubleshooting",
        "Technical Skills",
      ],
      color: "from-blue-500 to-cyan-500",
      category: "Technical",
      level: "National Certificate",
      duration: "6 months",
      verified: true,
      description:
        "Successfully completed my NCII certification under TESDA, gaining valuable skills in computer networking, hardware setup, and basic system troubleshooting — a solid foundation for my growing IT career.",
    },
  ];

  const categories = ["All", "Technical", "Competition", "Award"];
  const stats = [
    {
      number: "4",
      label: "Certifications",
      icon: <Award className="w-5 h-5" />,
    },
    {
      number: "3",
      label: "Years Active",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      number: "100%",
      label: "Verified",
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      number: "3",
      label: "Categories",
      icon: <Target className="w-5 h-5" />,
    },
  ];

  const floatingTechIcons = [
    {
      icon: <Code2 className="w-5 h-5" />,
      name: "Code",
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
      icon: <Cpu className="w-5 h-5" />,
      name: "CPU",
      delay: 0.4,
      x: "88%",
      y: "70%",
    },
    {
      icon: <Award className="w-5 h-5" />,
      name: "Award",
      delay: 0.5,
      x: "50%",
      y: "12%",
    },
  ];

  const filteredCertificates =
    activeCategory === "All"
      ? certificates
      : certificates.filter((cert) => cert.category === activeCategory);

  return (
    <section
      id="certificates"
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
            Certifications & Achievements
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Validating skills through industry-recognized certifications and
            national competitions
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="text-center p-6 bg-slate-700/30 rounded-xl backdrop-blur-sm border border-slate-600/50 hover:border-slate-500/50 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-2 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {stat.number}
              </div>
              <div className="text-slate-300 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm border ${
                activeCategory === category
                  ? "bg-cyan-600 text-white border-cyan-500 shadow-lg shadow-cyan-500/25"
                  : "bg-slate-700/30 text-slate-300 border-slate-600/50 hover:bg-slate-600/30 hover:text-white"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="wait">
            {filteredCertificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedCert(certificate)}
              >
                {/* Main Certificate Card */}
                <div className="relative bg-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/50 group-hover:border-slate-500/50 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                  {/* Certificate Image */}
                  <div className="relative h-48 bg-slate-600/50 overflow-hidden">
                    {certificate.image ? (
                      <motion.img
                        src={certificate.image}
                        alt={`${certificate.title} certificate`}
                        className="w-full h-full object-cover"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8 }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 bg-gradient-to-br from-slate-600 to-slate-700">
                        <div className="text-center">
                          <div
                            className={`p-4 rounded-2xl bg-gradient-to-r ${certificate.color} mb-4 inline-block`}
                          >
                            <Award className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-sm font-medium">
                            Certificate Preview
                          </p>
                          <p className="text-xs mt-1">{certificate.title}</p>
                        </div>
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                    {/* Level Badge */}
                    <div className="absolute top-4 left-4">
                      <div className="bg-slate-800/90 backdrop-blur-sm text-slate-200 px-3 py-1.5 rounded-full text-xs font-medium border border-slate-600/50">
                        {certificate.level}
                      </div>
                    </div>

                    {/* Verified Badge */}
                    {certificate.verified && (
                      <div className="absolute top-4 right-4">
                        <div className="bg-green-500/20 backdrop-blur-sm text-green-300 px-3 py-1.5 rounded-full text-xs font-medium border border-green-400/30 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Verified
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Certificate Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-100 transition-colors duration-300 line-clamp-2">
                        {certificate.title}
                      </h3>

                      <div className="flex items-center gap-2 text-slate-400 mb-3">
                        <Building2 className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          {certificate.issuer}
                        </span>
                      </div>

                      <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                        {certificate.description}
                      </p>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {certificate.skills.slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            className="bg-slate-600/50 text-slate-200 px-3 py-1 rounded-lg text-xs font-medium border border-slate-500/30"
                          >
                            {skill}
                          </span>
                        ))}
                        {certificate.skills.length > 3 && (
                          <span className="bg-slate-600/30 text-slate-400 px-2 py-1 rounded text-xs">
                            +{certificate.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center pt-4 border-t border-slate-600/30">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          {certificate.date}
                        </span>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center gap-1 transition-colors duration-300"
                      >
                        View Details <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${certificate.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl -z-10`}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-slate-700/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-600/50">
            <h3 className="text-2xl font-bold text-white mb-4">
              Continuous Learning Journey
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              From technical certifications to national competitions, I'm
              constantly pushing my boundaries and validating my skills through
              recognized achievements and hands-on projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/25"
              >
                <Download className="w-4 h-4" />
                Download Portfolio
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-slate-600 hover:bg-slate-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 border border-slate-500/50"
              >
                <ExternalLink className="w-4 h-4" />
                View Credentials
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-800 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                {selectedCert.title}
              </h3>
              {/* Add detailed certificate content here */}
              <button
                onClick={() => setSelectedCert(null)}
                className="mt-4 bg-cyan-600 text-white px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
