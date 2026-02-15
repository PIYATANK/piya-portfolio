import { motion } from "framer-motion";
import { Calendar, Building2, ArrowRight } from "lucide-react";

const experiences = [
  {
    period: "2024 — Present",
    role: "UI/UX Designer",
    company: "Personal Projects",
    description:
      "Designed end-to-end user experiences for multiple portfolio projects, focusing on user flows, wireframes, visual design, and usability. Emphasized clean layouts, accessibility, and consistent design systems.",
    technologies: ["UI Design", "UX Design", "Figma", "Design Systems"],
    current: true,
  },
  {
    period: "2023 — 2024",
    role: "UI/UX Design Learner",
    company: "Self-Learning & Practice",
    description:
      "Learned core UI/UX principles including user research, wireframing, prototyping, and usability testing. Practiced redesigning real-world apps to improve clarity, accessibility, and user experience.",
    technologies: ["Wireframing", "Prototyping", "User Research", "Usability Testing"],
    current: false,
  },
  {
    period: "2023",
    role: "Visual & Interface Design",
    company: "Design Practice",
    description:
      "Created responsive UI designs for web and mobile interfaces with a strong focus on typography, spacing, color systems, and visual hierarchy.",
    technologies: ["Visual Design", "Typography", "Responsive Design"],
    current: false,
  },
  {
    period: "2022 — 2023",
    role: "Design Foundations",
    company: "Academic & Personal Work",
    description:
      "Built a strong foundation in design thinking, user-centered design, and problem-solving through coursework and hands-on practice.",
    technologies: ["Design Thinking", "User Flows", "Information Architecture"],
    current: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
};

const rightItemVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
};

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <motion.div
        className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full opacity-8 blur-[120px]"
        style={{
          background: "linear-gradient(135deg, var(--color-primary), rgba(201, 167, 235, 0.5))",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.08, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge badge-primary mb-4">
            <Calendar className="w-4 h-4" />
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text---color-primary text-balance">
            Experience that{" "}
            <span className="font-serif font-normal text-white">
              speaks volumes.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
            A timeline of my professional growth and learning journey, from curious beginner 
            to creating meaningful design experiences that make a difference.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Animated timeline line */}
          <motion.div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{
              background: "linear-gradient(to bottom, transparent, var(--color-primary), var(--color-primary), transparent)",
            }}
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Experience Items */}
          <motion.div
            className="space-y-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className={`relative grid md:grid-cols-2 gap-12 ${
                  idx % 2 === 0 ? "" : "md:grid-flow-col"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-5 h-5 rounded-full -translate-x-1/2 z-10">
                  <motion.div
                    className="w-full h-full rounded-full"
                    style={{
                      backgroundColor: "var(--color-primary)",
                      boxShadow: "0 0 20px rgba(201, 167, 235, 0.5)",
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2, type: "spring" }}
                  />
                  {exp.current && (
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: "var(--color-primary)" }}
                      animate={{ 
                        scale: [1, 1.8, 1],
                        opacity: [0.6, 0.2, 0.6] 
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>

                {/* Content */}
                <motion.div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                  variants={idx % 2 === 0 ? itemVariants : rightItemVariants}
                >
                  <motion.div
                    className="glass-card rounded-2xl p-6 relative overflow-hidden"
                    style={{
                      borderColor: exp.current ? "var(--color-primary)" : "var(--color-border-light)",
                    }}
                    whileHover={{
                      scale: 1.02,
                      borderColor: "var(--color-primary)",
                      boxShadow: "0 0 40px rgba(201, 167, 235, 0.15)",
                    }}
                  >
                    {/* Current indicator */}
                    {exp.current && (
                      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                        <div 
                          className="absolute top-0 right-0 w-20 h-20 bg-primary/10 transform rotate-45 translate-x-10 -translate-y-10"
                        />
                        <span className="absolute top-2 right-2 text-xs font-medium"
                          style={{ color: "var(--color-primary)" }}
                        >
                          Current
                        </span>
                      </div>
                    )}

                    {/* Period badge */}
                    <motion.span
                      className="inline-flex items-center gap-1.5 text-sm font-medium mb-3"
                      style={{ color: "var(--color-primary)" }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </motion.span>

                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-5 h-5 text-muted-foreground" />
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                    </div>
                    <p className="text-muted-foreground font-medium mb-4">{exp.company}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div className={`flex flex-wrap gap-2 ${idx % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.technologies.map((tech, techIdx) => (
                        <motion.span
                          key={techIdx}
                          className="px-3 py-1.5 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: "rgba(201, 167, 235, 0.1)",
                            color: "var(--color-primary)",
                            border: "1px solid rgba(201, 167, 235, 0.2)",
                          }}
                          whileHover={{
                            scale: 1.08,
                            backgroundColor: "rgba(201, 167, 235, 0.2)",
                            y: -2,
                          }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-primary/10 transition-all"
            style={{ color: "var(--color-primary)" }}
            whileHover={{ gap: 4 }}
          >
            <span className="font-medium">Let's work together</span>
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;