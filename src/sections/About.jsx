import { Code2, Lightbulb, Rocket, Users, Heart, Target, Zap, Eye } from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: Code2,
    title: "User-Focused Design",
    description: "Designing intuitive and visually clear interfaces with the user in mind.",
    color: "primary",
  },
  {
    icon: Rocket,
    title: "Usability & Clarity",
    description: "Creating simple, accessible, and easy-to-use experiences across devices.",
    color: "primary",
  },
  {
    icon: Users,
    title: "User Empathy",
    description: "Understanding user needs and translating them into meaningful design solutions.",
    color: "primary",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Exploring ideas and solving design problems through thoughtful UI/UX decisions.",
    color: "primary",
  },
];

const stats = [
  { value: "3+", label: "Projects", icon: Target },
  { value: "fresher", label: "quick-learner", icon: Zap },
  { value: "100%", label: "Dedication", icon: Heart },
  { value: "∞", label: "Passion", icon: Eye },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

const statVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.5 + i * 0.1,
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  }),
};

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <motion.div
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-8 blur-[120px]"
        style={{
          background: "linear-gradient(135deg, var(--color-primary), rgba(201, 167, 235, 0.5))",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.08, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />
      
      <motion.div
        className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full opacity-6 blur-[100px]"
        style={{
          background: "linear-gradient(135deg, rgba(201, 167, 235, 0.5), var(--color-primary))",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.06, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.2 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Main Content */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants}>
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl font-bold leading-tight text---color-primary"
              variants={itemVariants}
            >
              Building the future,
              <span className="font-serif  font-normal text-white ml-2">
                one experience at a time.
              </span>
            </motion.h2>

            <motion.div
              className="space-y-6 text-muted-foreground leading-relaxed text-lg"
              variants={itemVariants}
            >
              <p>
                I'm a passionate <span className="text-foreground font-medium">UI/UX designer</span> who enjoys creating 
                intuitive and visually engaging digital experiences. My journey began with a deep curiosity 
                about how users interact with products, which has grown into a strong foundation in 
                user-centered design and problem-solving.
              </p>
              <p>
                I focus on designing clean interfaces, meaningful user flows, and responsive layouts 
                using modern design tools. My approach blends <span className="text-foreground font-medium">visual clarity</span> with 
                usability to ensure every design feels simple, accessible, and effective.
              </p>
              <p>
                Outside of design work, I enjoy exploring new design trends, improving my skills 
                through practice and feedback, and learning how great products are built from a 
                user's perspective.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
              variants={itemVariants}
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="glass-card rounded-xl p-4 text-center"
                  custom={idx}
                  variants={statVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="flex justify-center mb-2"
                    style={{ color: "var(--color-primary)" }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <stat.icon className="w-6 h-6" />
                  </motion.div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Quote Card */}
            <motion.div
              className="glass-card rounded-2xl p-6 glow-border"
              variants={itemVariants}
              whileHover={{
                scale: 1.01,
                boxShadow: "0 0 40px rgba(201, 167, 235, 0.25), 0 0 80px rgba(201, 167, 235, 0.15)",
              }}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ 
                    background: "var(--gradient-primary)",
                  }}
                >
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-lg font-medium italic text-foreground leading-relaxed">
                    My goal is to design digital experiences that are intuitive, engaging, and meaningful — 
                    products that feel easy to use and genuinely enjoyable for users.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Highlights Grid */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3 
              className="text-2xl font-semibold text-foreground"
              variants={itemVariants}
            >
              What I Bring to the Table
            </motion.h3>
            
            <div className="grid gap-4">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="glass-card p-5 rounded-2xl card-hover"
                  variants={itemVariants}
                  custom={idx}
                  whileHover={{
                    x: idx % 2 === 0 ? 5 : -5,
                    borderColor: idx % 4 === 0 ? "var(--color-primary)" : idx % 4 === 1 ? "var(--color-secondary)" : "var(--color-accent)",
                  }}
                >
                  <div className="flex items-start gap-4">
                  <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "rgba(201, 167, 235, 0.12)",
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <item.icon 
                        className="w-6 h-6"
                        style={{
                          color: "var(--color-primary)",
                        }}
                      />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;