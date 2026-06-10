import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Lightbulb, Users, Target } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const principles = [
    {
      icon: Lightbulb,
      title: "Design Thinking",
      description:
        "Creative problem-solving with a focus on innovation and practical solutions",
    },
    {
      icon: Users,
      title: "User-Centered",
      description:
        "Empathy-driven design that puts users at the heart of every decision",
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description:
        "Strategic approach that aligns design with business objectives",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="about"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#00D4FF] rounded-full blur-[150px] opacity-10" />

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
            About{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF]/20 to-[#FF7A00]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-[#00D4FF]/50 transition-all duration-500">
              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Professional Summary
              </h3>
              <p
                className="text-[#94A3B8] leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                I'm a passionate Graphic Designer and UI/UX Designer with a keen
                eye for detail and a love for creating visually stunning and
                user-friendly digital experiences. With expertise in both print
                and digital design, I bring brands to life through thoughtful
                design systems, compelling visuals, and intuitive interfaces.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF7A00]/20 to-[#00D4FF]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-[#FF7A00]/50 transition-all duration-500">
              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Design Philosophy
              </h3>
              <p
                className="text-[#94A3B8] leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                My approach combines aesthetic excellence with strategic
                thinking. I believe great design should not only look beautiful
                but also solve real problems and create meaningful connections
                between brands and their audiences. Every project is an
                opportunity to push creative boundaries.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/10 to-[#FF7A00]/10 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500" />
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#00D4FF]/50 transition-all duration-500 h-full">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00D4FF] to-[#0099FF] rounded-xl flex items-center justify-center mb-4">
                  <principle.icon className="w-7 h-7 text-white" />
                </div>
                <h4
                  className="text-xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {principle.title}
                </h4>
                <p
                  className="text-[#94A3B8] text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
