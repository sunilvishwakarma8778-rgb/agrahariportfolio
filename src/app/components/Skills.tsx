import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  Palette,
  Layout,
  Pen,
  Type,
  Sparkles,
  Grid3x3,
  Play,
} from "lucide-react";

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const tools = [
    { name: "Photoshop", level: 95 },
    { name: "Illustrator", level: 90 },
    { name: "InDesign", level: 85 },
    { name: "Figma", level: 90 },
  ];

  const skills = [
    { name: "UI/UX Design", icon: Layout, color: "#00D4FF" },
    { name: "Branding", icon: Sparkles, color: "#FF7A00" },
    { name: "Logo Design", icon: Pen, color: "#00D4FF" },
    { name: "Typography", icon: Type, color: "#FF7A00" },
    { name: "Motion Graphics", icon: Play, color: "#00D4FF" },
    { name: "Design Systems", icon: Grid3x3, color: "#FF7A00" },
    { name: "Prototyping", icon: Palette, color: "#00D4FF" },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="skills"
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
            Skills &{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Design Tools */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/20 to-[#0099FF]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <h3
                className="text-2xl font-bold text-white mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Design Tools
              </h3>
              <div className="space-y-6">
                {tools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span
                        className="text-white font-medium"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {tool.name}
                      </span>
                      <span className="text-[#00D4FF]">{tool.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#00D4FF] to-[#0099FF] rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${tool.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.4 + index * 0.1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Design Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF7A00]/20 to-[#FF9500]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <h3
                className="text-2xl font-bold text-white mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Design Skills
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + index * 0.1,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative group/card"
                  >
                    <div
                      className="absolute inset-0 rounded-xl blur-md opacity-50 group-hover/card:opacity-100 transition-opacity"
                      style={{ backgroundColor: skill.color + "40" }}
                    />
                    <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:border-white/30 transition-all">
                      <skill.icon
                        className="w-6 h-6 mb-2"
                        style={{ color: skill.color }}
                      />
                      <p
                        className="text-white text-sm font-medium"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {skill.name}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
