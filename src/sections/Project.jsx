import { ArrowUpRight, Github, ExternalLink, Star } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimationButton";
import ecommerceImg from "@/projects/e-commerce.jpeg";
import mobileImg from "@/projects/mobile-app-design.jpeg";
import webAppImg from "@/projects/web-app.jpeg";
import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "Krishna Swaad & Caterers",
    description:
      "A mobile app design focused on simplifying food ordering, showcasing menus clearly, and creating a smooth, intuitive experience for users through thoughtful layouts and user flows.",
    image: mobileImg,
    tags: [
      "App UI Design",
      "UX Design",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Mobile Design"
    ],
    link: "#",
    github: "https://github.com/PIYATANK/Krishna-Swaad-Caters-UI-UX-Case-Study",
    featured: true,
  },
  {
    title: "E-Commerce Platform",
    description:
      "A user-centered e-commerce experience focused on intuitive navigation, clear product discovery, seamless checkout flow, and responsive interface design.",
    image: ecommerceImg,
    tags: [
      "UI Design",
      "UX Design",
      "User Flows",
      "Wireframing",
      "Prototyping",
      "Responsive Design"
    ],
    link: "#",
    github: "https://github.com/PIYATANK/Easycart-Ecommerce-UI-UX-Designing",
    target: "_blank",
    featured: true,
  },
  {
    title: "Landing Page Design",
    description:
      "An intelligent writing tool powered by GPT-4, helping users create better content faster with a clean, conversion-focused landing page design.",
    image: webAppImg,
    tags: ["UI Design", "UX Design", "Landing Page", "Prototyping", "Web Design"],
    link: "#",
    github: "https://github.com/PIYATANK/Krishna-swad-caters-landing-page",
    target: "_blank",
    featured: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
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

export const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <motion.div
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-8 blur-[120px]"
        style={{
          background: "linear-gradient(135deg, var(--color-primary), rgba(201, 167, 235, 0.5))",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.08 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full opacity-6 blur-[100px]"
        style={{
          background: "linear-gradient(135deg, rgba(201, 167, 235, 0.5), var(--color-primary))",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.06 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.2 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mx-auto max-w-3xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge badge-primary mb-4">
            <Star className="w-4 h-4" />
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-primary text-balance">
            Projects that{" "}
            <span className="font-serif font-normal text-white">
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            A curated selection of my recent work, showcasing thoughtful design 
            solutions that solve real-world problems and create meaningful user experiences.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className={`group relative glass-card rounded-3xl overflow-hidden card-hover ${
                project.featured ? "lg:col-span-1" : ""
              }`}
              variants={itemVariants}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{
                y: -10,
                boxShadow: "0 0 50px rgba(201, 167, 235, 0.25)",
              }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent z-10"
                  animate={{
                    opacity: hoveredProject === idx ? 0.6 : 0.4,
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Image */}
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredProject === idx ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                />

                {/* Featured Badge */}
                {project.featured && (
                  <motion.div
                    className="absolute top-4 left-4 z-20"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: "var(--gradient-primary)",
                        color: "white",
                      }}
                    >
                      <Star className="w-3 h-3" />
                      Featured
                    </span>
                  </motion.div>
                )}

                {/* Overlay Actions */}
                <motion.div
                  className="absolute inset-0 z-20 flex items-center justify-center gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProject === idx ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target={project.target || "_self"}
                      className="p-4 rounded-full glass backdrop-blur-md hover:bg-primary hover:text-primary-foreground transition-all"
                      style={{
                        backgroundColor: "rgba(22, 27, 34, 0.8)",
                      }}
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-6 h-6" />
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      className="p-4 rounded-full glass backdrop-blur-md hover:bg-primary hover:text-primary-foreground transition-all"
                      style={{
                        backgroundColor: "rgba(22, 27, 34, 0.8)",
                      }}
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-6 h-6" />
                    </motion.a>
                  )}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <motion.div
                    animate={{
                      x: hoveredProject === idx ? 8 : 0,
                      y: hoveredProject === idx ? -8 : 0,
                      color: hoveredProject === idx ? "var(--color-primary)" : "var(--color-muted-foreground)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </motion.div>
                </div>

                {/* Tags */}
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {project.tags.map((tag, tagIdx) => (
                    <motion.span
                      key={tagIdx}
                      className="tag text-xs"
                      whileHover={{
                        scale: 1.05,
                        borderColor: "var(--color-primary)",
                        color: "var(--color-primary)",
                        backgroundColor: "rgba(201, 167, 235, 0.15)",
                      }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Hover border glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  border: "2px solid transparent",
                  background: "linear-gradient(var(--color-card), var(--color-card)) padding-box, var(--gradient-primary) border-box",
                }}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: hoveredProject === idx ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <a href="https://github.com/PIYATANK" target="_blank">
              <AnimatedBorderButton>
                View All Projects
                <ArrowUpRight className="w-5 h-5" />
              </AnimatedBorderButton>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;