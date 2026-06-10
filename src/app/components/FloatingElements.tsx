import { motion } from "motion/react";

export function FloatingElements() {
  const shapes = [
    { size: 100, color: "#00D4FF", x: "10%", y: "20%" },
    { size: 150, color: "#FF7A00", x: "85%", y: "10%" },
    { size: 80, color: "#00D4FF", x: "5%", y: "60%" },
    { size: 120, color: "#FF7A00", x: "90%", y: "75%" },
    { size: 60, color: "#00D4FF", x: "15%", y: "85%" },
    { size: 90, color: "#FF7A00", x: "80%", y: "45%" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full opacity-5 blur-3xl"
          style={{
            width: shape.size,
            height: shape.size,
            backgroundColor: shape.color,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5,
          }}
        />
      ))}
    </div>
  );
}
