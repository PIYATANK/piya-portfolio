import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Download,
  Sparkles,
} from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimationButton";
import { Button } from "@/components/Button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const skills = [
  "UI Design",
  "UX Design",
  "Design Thinking",
  "User Research",
  "Wireframing",
  "Prototyping",
  "Figma",
  "Design Systems",
  "Responsive Design",
  "Accessibility",
  "Usability Testing",
  "Typography"
];

// Floating decorative elements with better visual appeal
const floatingElements = [
  { size: 100, x: 5, y: 10, delay: 0, color: "var(--color-primary)", opacity: 0.25 },
  { size: 60, x: 88, y: 15, delay: 0.5, color: "var(--color-primary)", opacity: 0.2 },
  { size: 45, x: 10, y: 70, delay: 1, color: "var(--color-primary)", opacity: 0.18 },
  { size: 70, x: 80, y: 75, delay: 0.3, color: "var(--color-primary)", opacity: 0.22 },
  { size: 50, x: 95, y: 40, delay: 1.2, color: "var(--color-primary)", opacity: 0.2 },
  { size: 35, x: 3, y: 45, delay: 1.8, color: "var(--color-primary)", opacity: 0.15 },
  { size: 55, x: 75, y: 25, delay: 0.8, color: "var(--color-primary)", opacity: 0.18 },
  { size: 40, x: 15, y: 85, delay: 2, color: "var(--color-primary)", opacity: 0.2 },
];

export const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  
  // Parallax effect for floating elements
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -50]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.6 + i * 0.03,
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    }),
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/60 via-[#050505]/90 to-[#000000]" />

      {/* Animated Gradient Orbs - Enhanced */}
      <motion.div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Main gradient orb 1 */}
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full opacity-35 blur-[100px]"
          style={{
            background: "linear-gradient(135deg, var(--color-primary), rgba(255,255,255,0.6))",
            left: "-20%",
            top: "5%",
          }}
          animate={{
            scale: [1, 1.15, 1.1, 1],
            x: [0, 80, 40, 0],
            y: [0, -50, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Main gradient orb 2 */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-[100px]"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.6), var(--color-primary))",
            right: "-20%",
            bottom: "5%",
          }}
          animate={{
            scale: [1, 1.25, 1.15, 1],
            x: [0, -80, -40, 0],
            y: [0, 60, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Additional glow orb for more brightness */}
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-25 blur-[80px]"
          style={{
            background: "linear-gradient(135deg, var(--color-primary), rgba(255,255,255,0.5))",
            left: "30%",
            top: "30%",
          }}
          animate={{
            scale: [1, 1.3, 1.15, 1],
            x: [0, 50, -50, 0],
            y: [0, -30, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Floating decorative elements */}
        {floatingElements.map((el, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: el.size,
              height: el.size,
              backgroundColor: el.color,
              left: `${el.x}%`,
              top: `${el.y}%`,
              opacity: el.opacity,
              boxShadow: `0 0 ${el.size}px ${el.color}`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 30, 0],
              scale: [1, 1.2, 1],
              opacity: [el.opacity, el.opacity * 1.5, el.opacity],
            }}
            transition={{
              duration: 6 + (i % 3) * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: el.delay,
            }}
          />
        ))}
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <motion.span
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full badge badge-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: "var(--color-primary)" }}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1] 
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              UI/UX Designer • Crafting Intuitive Experiences
            </motion.span>
          </motion.div>

          {/* Headline */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.2]">
              Crafting{" "}
              <motion.span
                className="glow-text font-serif italic font-normal"
                style={{ display: "inline-block" }}
              >
                meaningful
              </motion.span>
              <br className="hidden md:block" />
              <span className="font-serif font-normal text-white">
                user experiences
              </span>
              <br />
              <span className="font-serif font-normal text-white">
                with clarity.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
              Hi, I'm <span className="text-foreground font-medium">Piya Tank</span> — a passionate UI/UX designer focused on creating intuitive, 
              user-centered, and visually engaging digital experiences.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            variants={itemVariants}
          >
            {/* <motion.div 
              whileHover={{ scale: 1.03 }} 
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button size="lg">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div> */}

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <a href="/resume.pdf" download="Piya_Tank_Resume.pdf">
                <AnimatedBorderButton>
                  <Download className="w-5 h-5" />
                  Download CV
                </AnimatedBorderButton>
              </a>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center justify-center gap-4"
            variants={itemVariants}
          >
            <span className="text-sm text-muted-foreground">Find me on</span>
            {[
              { icon: Github, href: "https://github.com/PIYATANK", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/piya-tank-b10617242/", label: "LinkedIn" },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-lavender/10 transition-all"
                style={{ color: "var(--color-primary)" }}
                aria-label={social.label}
                whileHover={{
                  scale: 1.08,
                  backgroundColor: "rgba(201, 167, 235, 0.15)",
                  y: -3,
                }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Skills Section - Enhanced */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <Sparkles className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
            <span className="text-sm text-muted-foreground uppercase tracking-wider">
              Technologies I Work With
            </span>
            <Sparkles className="w-5 h-5" style={{ color: "var(--color-primary)" }} />
          </div>
          
          <div className="relative overflow-hidden rounded-2xl glass-card">
            {/* Gradient overlays */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-40 z-10"
              style={{
                background: "linear-gradient(to right, #0A0A0A, transparent)",
              }}
            />
            <motion.div
              className="absolute right-0 top-0 bottom-0 w-40 z-10"
              style={{
                background: "linear-gradient(to left, #0A0A0A, transparent)",
              }}
            />
            
            {/* Skills marquee */}
            <div className="flex animate-marquee">
              {[...skills, ...skills, ...skills].map((skill, idx) => (
                <motion.div
                  key={idx}
                  className="flex-shrink-0 px-6 py-3"
                  variants={skillVariants}
                  initial="hidden"
                  animate="visible"
                  custom={idx % skills.length}
                >
                  <motion.span
                    className="text-base font-medium text-muted-foreground/60 hover:text-foreground transition-colors cursor-default whitespace-nowrap"
                    whileHover={{
                      color: "var(--color-primary)",
                      scale: 1.1,
                    }}
                  >
                    {skill}
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      {/* <motion.div
        className="absolute top-2 md:bottom-12 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
          whileHover={{ y: 5 }}
        >
          <span className="text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity mt-20">
            Scroll to Explore
          </span>
          <motion.div
            className="relative"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-8 h-14 rounded-full border-2 border-border flex items-start justify-center p-2">
              <motion.div
                className="w-1.5 h-3 rounded-full"
                style={{ 
                  backgroundColor: "var(--color-primary)",
                  opacity: 0.7
                }}
                animate={{
                  y: [0, 6, 0],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.a>
      </motion.div> */}
    </section>
  );
};

export default Hero;