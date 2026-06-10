import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      role: "Graphic Designer",
      company: "Raj Mobile Hub",
      achievements: [
        "Banners",
        "Hoardings",
        "Branding",
        "Social Media Creatives",
      ],
      color: "#00D4FF",
    },
    {
      role: "Self Employed Graphic Designer",
      company: "Amit MEN'S Wear",
      achievements: [
        "Branding",
        "Marketing Design",
        "Social Media Content",
        "Retail Design",
      ],
      color: "#FF7A00",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="experience"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#00D4FF] rounded-full blur-[150px] opacity-10" />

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
            Work{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00D4FF] via-[#FF7A00] to-transparent" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                } flex-col md:gap-12 gap-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 -ml-4 md:-ml-4">
                  <motion.div
                    className="w-8 h-8 rounded-full border-4 border-[#050816] flex items-center justify-center"
                    style={{ backgroundColor: exp.color }}
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Briefcase className="w-4 h-4 text-white" />
                  </motion.div>
                </div>

                {/* Content Card */}
                <div className="w-full md:w-[calc(50%-2rem)] ml-20 md:ml-0">
                  <motion.div
                    className="relative group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div
                      className="absolute inset-0 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: exp.color + "30" }}
                    />
                    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3
                            className="text-2xl font-bold text-white mb-2"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {exp.role}
                          </h3>
                          <p
                            className="text-[#94A3B8] font-medium"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h4
                          className="text-sm font-semibold text-[#00D4FF] mb-3 uppercase tracking-wide"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Key Achievements
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {exp.achievements.map((achievement, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={isInView ? { opacity: 1, x: 0 } : {}}
                              transition={{
                                duration: 0.4,
                                delay: 0.4 + index * 0.2 + idx * 0.1,
                              }}
                              className="flex items-center gap-2"
                            >
                              <div
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: exp.color }}
                              />
                              <span
                                className="text-[#94A3B8] text-sm"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {achievement}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
