import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "amit.agarhari@email.com",
      color: "#00D4FF",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 XXXXX XXXXX",
      color: "#FF7A00",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Gorakhpur, India",
      color: "#00D4FF",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      id="contact"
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
            Get In{" "}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] mx-auto mb-6" />
          <p
            className="text-[#94A3B8] text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Have a project in mind? Let's create something amazing together
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3
                className="text-3xl font-bold text-white mb-8"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Contact Information
              </h3>
            </div>

            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="relative group"
              >
                <div
                  className="absolute inset-0 rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity"
                  style={{ backgroundColor: info.color + "30" }}
                />
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: info.color }}
                  >
                    <info.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p
                      className="text-[#94A3B8] text-sm mb-1"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {info.label}
                    </p>
                    <p
                      className="text-white font-semibold"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {info.value}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Decorative Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative mt-12 p-8 bg-gradient-to-br from-[#00D4FF]/10 to-[#FF7A00]/10 backdrop-blur-xl border border-white/10 rounded-2xl"
            >
              <p
                className="text-white text-lg italic"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                "Design is not just what it looks like and feels like. Design is
                how it works."
              </p>
              <p className="text-[#00D4FF] mt-2 font-semibold">
                - Steve Jobs
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/20 to-[#FF7A00]/20 rounded-3xl blur-xl" />
            <form
              onSubmit={handleSubmit}
              className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-white mb-2 font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D4FF] transition-colors"
                    placeholder="John Doe"
                    required
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-white mb-2 font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D4FF] transition-colors"
                    placeholder="john@example.com"
                    required
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-white mb-2 font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D4FF] transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    required
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#00D4FF] to-[#0099FF] rounded-xl text-white font-semibold flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
