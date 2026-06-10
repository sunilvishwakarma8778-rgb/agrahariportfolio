import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Branding",
    "Logo Design",
    "Social Media",
    "UI/UX",
    "Print",
  ];

  const projects = [
    {
      title: "Brand Identity Design",
      category: "Branding",
      description:
        "Complete brand identity system with logo, color palette, and guidelines",
      gradient: "from-[#00D4FF] to-[#0099FF]",
    },
    {
      title: "Mobile App UI Design",
      category: "UI/UX",
      description:
        "Modern mobile app interface with seamless user experience",
      gradient: "from-[#FF7A00] to-[#FF9500]",
    },
    {
      title: "Logo Collection",
      category: "Logo Design",
      description: "Creative and memorable logo designs for various brands",
      gradient: "from-[#00D4FF] to-[#FF7A00]",
    },
    {
      title: "Social Media Campaign",
      category: "Social Media",
      description: "Engaging social media creatives for brand awareness",
      gradient: "from-[#FF7A00] to-[#00D4FF]",
    },
    {
      title: "Print Design Portfolio",
      category: "Print",
      description: "Banners, hoardings, and marketing materials",
      gradient: "from-[#0099FF] to-[#FF7A00]",
    },
    {
      title: "E-commerce Platform",
      category: "UI/UX",
      description: "User-friendly online shopping experience design",
      gradient: "from-[#00D4FF] to-[#0099FF]",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="projects"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF7A00] rounded-full blur-[150px] opacity-10" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto mb-12" />

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-[#00D4FF] to-[#0099FF] text-white"
                    : "bg-white/5 text-[#94A3B8] hover:bg-white/10"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-all duration-500`}
              />
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all h-full">
                {/* Project Image Placeholder */}
                <div
                  className={`h-64 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                >
                  <motion.div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ExternalLink className="w-8 h-8 text-white" />
                    </motion.div>
                  </motion.div>

                  {/* Animated Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white rounded-full"
                        style={{
                          left: `${(i % 5) * 20 + 10}%`,
                          top: `${Math.floor(i / 5) * 20 + 10}%`,
                        }}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="text-xs font-semibold text-[#00D4FF] uppercase tracking-wide"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-bold text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-[#94A3B8] text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
