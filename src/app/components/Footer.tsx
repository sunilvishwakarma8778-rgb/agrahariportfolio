import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Footer() {
  const socialLinks = [
    {
      name: "Behance",
      url: "https://behance.net",
      color: "#1769FF",
    },
    {
      name: "Dribbble",
      url: "https://dribbble.com",
      color: "#EA4C89",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      color: "#0077B5",
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      color: "#E4405F",
    },
  ];

  return (
    <footer className="relative py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-bold text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="bg-gradient-to-r from-[#00D4FF] to-[#FF7A00] bg-clip-text text-transparent">
                Amit Agarhari
              </span>
            </h3>
            <p
              className="text-[#94A3B8] text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Graphic Designer & UI/UX Designer
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["About", "Skills", "Experience", "Projects", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-[#94A3B8] hover:text-[#00D4FF] transition-colors text-sm"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4
              className="text-white font-semibold mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Connect With Me
            </h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm hover:border-white/30 transition-all"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p
              className="text-[#94A3B8] text-sm flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © {new Date().getFullYear()} Amit Agarhari. Made with{" "}
              <Heart className="w-4 h-4 text-[#FF7A00] fill-[#FF7A00]" /> by
              Amit
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-[#94A3B8] hover:text-white text-sm transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[#94A3B8] hover:text-white text-sm transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00D4FF] via-[#FF7A00] to-[#00D4FF]" />
    </footer>
  );
}
