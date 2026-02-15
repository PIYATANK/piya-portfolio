import { Github, Linkedin, Heart, ArrowUpRight, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: Github, href: "https://github.com/PIYATANK", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/piya-tank-b10617242", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/piyatank", label: "Twitter" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <footer className="py-16 border-t border-border relative overflow-hidden" style={{ backgroundColor: "var(--color-card)" }}>
      {/* Background glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-32 rounded-full opacity-10 blur-[60px]"
        style={{
          background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
        }}
        animate={{
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        className="container mx-auto px-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Top section with logo and tagline */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div variants={itemVariants}>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight mb-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-foreground">Piya Tank</span>
              
            </motion.a>
          </motion.div>
          
          <motion.p 
            className="text-muted-foreground text-sm max-w-md"
            variants={itemVariants}
          >
            Creating meaningful digital experiences through thoughtful UI/UX design.
            Let's build something amazing together.
          </motion.p>
        </div>

        {/* Main footer content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-border/50">
          {/* Links */}
          <motion.nav
            className="flex flex-wrap justify-center gap-6"
            variants={itemVariants}
          >
            {footerLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -3, color: "var(--color-primary)" }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-4"
            variants={itemVariants}
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                style={{ color: "var(--color-primary)" }}
                whileHover={{
                  scale: 1.15,
                  backgroundColor: "rgba(45, 212, 191, 0.15)",
                  y: -4,
                  boxShadow: "0 10px 30px rgba(45, 212, 191, 0.2)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          {/* Copyright */}
          <motion.div 
            className="text-center md:text-left"
            variants={itemVariants}
          >
            <p className="text-sm text-muted-foreground">
              ©️ {currentYear} <span className="text-foreground font-medium">Piya Tank</span> 
              All rights reserved.
            </p>
          </motion.div>

          {/* Made with love */}
          <motion.div
            className="flex items-center gap-2 text-sm text-muted-foreground"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <span>Made with</span>
            <motion.div
              className="flex items-center gap-1"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart 
                className="w-4 h-4" 
                style={{ color: "var(--color-accent)" }} 
                fill="var(--color-accent)"
              />
            </motion.div>
            <span>by Piya</span>
          </motion.div>

          {/* Back to top */}
          <motion.a
            href="#"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            variants={itemVariants}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Back to top</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;