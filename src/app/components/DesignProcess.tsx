import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  Search,
  PenTool,
  Palette,
  Layers,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export function DesignProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      icon: Search,
      title: "Research",
      description:
        "Understanding user needs, market trends, and project requirements",
      color: "#00D4FF",
    },
    {
      icon: PenTool,
      title: "Wireframe",
      description:
        "Creating low-fidelity layouts and information architecture",
      color: "#FF7A00",
    },
    {
      icon: Palette,
      title: "Design",
      description:
        "Crafting high-fidelity visuals with colors, typography, and imagery",
      color: "#00D4FF",
    },
    {
      icon: Layers,
      title: "Prototype",
      description:
        "Building interactive prototypes to test user flows and interactions",
      color: "#FF7A00",
    },
    {
      icon: CheckCircle,
      title: "Testing",
      description:
        "Validating designs with users and iterating based on feedback",
      color: "#00D4FF",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="process"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00D4FF] rounded-full blur-[200px] opacity-10" />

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
            Design{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto mb-6" />
          <p
            className="text-[#94A3B8] text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            A systematic approach to creating exceptional design solutions
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop Layout */}
          <div className="hidden md:grid md:grid-cols-5 gap-4 relative">
            {/* Connection Lines */}
            {steps.slice(0, -1).map((_, index) => (
              <div
                key={`line-${index}`}
                className="absolute top-16 h-0.5 bg-gradient-to-r from-[#00D4FF]/50 to-[#FF7A00]/50"
                style={{
                  left: `calc(${(index * 20 + 10)}% + 2rem)`,
                  width: "calc(20% - 4rem)",
                }}
              />
            ))}

            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <motion.div
                  className="relative group"
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Icon Circle */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      className="w-32 h-32 rounded-full flex items-center justify-center relative"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}20, ${step.color}40)`,
                      }}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div
                        className="absolute inset-0 rounded-full blur-lg"
                        style={{ backgroundColor: step.color + "40" }}
                      />
                      <div
                        className="relative w-20 h-20 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: step.color }}
                      >
                        <step.icon className="w-10 h-10 text-white" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3
                      className="text-xl font-bold text-white mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-[#94A3B8] text-sm"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Step Number */}
                  <div
                    className="absolute -top-4 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: step.color }}
                  >
                    {index + 1}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <motion.div
                    className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: step.color }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3
                      className="text-xl font-bold text-white mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-[#94A3B8] text-sm"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-4">
                    <ArrowRight
                      className="w-6 h-6 text-[#00D4FF] rotate-90"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
