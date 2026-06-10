import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const education = [
    {
      degree: "Digital & Web Designing Course",
      institution: "MAAC Gorakhpur",
      icon: Award,
      color: "#00D4FF",
      highlights: [
        "Advanced Design Techniques",
        "Web Design Principles",
        "UI/UX Fundamentals",
        "Industry Best Practices",
      ],
    },
    {
      degree: "Intermediate",
      institution: "Academic Education",
      icon: GraduationCap,
      color: "#FF7A00",
      highlights: [
        "Core Academics",
        "Creative Thinking",
        "Problem Solving",
        "Foundation Skills",
      ],
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="education"
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#FF7A00] rounded-full blur-[150px] opacity-10" />

      <div className="relative max-w-6xl mx-auto">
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
            Education &{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Certification
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              className="relative group"
            >
              <div
                className="absolute inset-0 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: edu.color + "30" }}
              />
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all h-full">
                {/* Icon */}
                <motion.div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: `linear-gradient(135deg, ${edu.color}, ${edu.color}CC)`,
                  }}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <edu.icon className="w-10 h-10 text-white" />
                </motion.div>

                {/* Content */}
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {edu.degree}
                </h3>
                <p
                  className="text-[#94A3B8] mb-6 font-medium"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {edu.institution}
                </p>

                {/* Highlights */}
                <div className="space-y-3">
                  {edu.highlights.map((highlight, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: 0.4 + index * 0.2 + idx * 0.1,
                      }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: edu.color }}
                      />
                      <span
                        className="text-[#94A3B8] text-sm"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {highlight}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
