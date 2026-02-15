import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  User,
  AtSign,
  PenTool,
} from "lucide-react";
import { Button } from "@/components/Button";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "piyatank99@gmail.com",
    href: "mailto:piyatank99@gmail.com",
    color: "primary",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9825444922",
    href: "tel:+919265444822",
    color: "secondary",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Ahmedabad, India",
    href: "#",
    color: "accent",
  },
];

const formVariants = {
  hidden: { opacity: 0, x: -50 },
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

const infoVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      staggerChildren: 0.1,
      delayChildren: 0.3,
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

const inputFocusVariants = {
  focused: {
    scale: 1.01,
    borderColor: "var(--color-primary)",
    boxShadow: "0 0 30px rgba(201, 167, 235, 0.15)",
  },
  unfocused: {
    scale: 1,
    borderColor: "var(--color-border)",
    boxShadow: "none",
  },
};

export const Contact = () => {
  const [focusedField, setFocusedField] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS configuration is missing. Please check your environment variables."
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setSubmitStatus({
        type: "error",
        message:
          err.text || "Failed to send message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-[100px]"
          style={{
            background: "linear-gradient(135deg, var(--color-primary), rgba(201, 167, 235, 0.5))",
          }}
          animate={{
            scale: [1, 1.2, 1.1, 1],
            x: [0, 50, 30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-[100px]"
          style={{
            background: "linear-gradient(135deg, rgba(201, 167, 235, 0.5), var(--color-primary))",
          }}
          animate={{
            scale: [1, 1.3, 1.15, 1],
            x: [0, -40, -25, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge badge-primary mb-4">
            <MessageCircle className="w-4 h-4" />
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-primary text-balance">
            Let's build{" "}
            <span className="font-serif font-normal text-white">
              something great.
            </span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Send me a message 
            and let's discuss how we can work together to create something amazing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.form
            className="glass-card p-8 rounded-3xl space-y-6"
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onSubmit={handleSubmit}
          >
            {/* Name Input */}
            <motion.div variants={itemVariants}>
              <label
                htmlFor="name"
                className="flex items-center gap-2 text-sm font-medium mb-2"
              >
                <User className="w-4 h-4" style={{ color: "var(--color-primary)" }} />
                Your Name
              </label>
              <motion.div
                className="relative"
                animate={focusedField === "name" ? "focused" : "unfocused"}
                variants={inputFocusVariants}
              >
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-4 py-4 bg-surface/50 rounded-xl border border-border outline-none transition-all pl-12"
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </motion.div>
            </motion.div>

            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <label
                htmlFor="email"
                className="flex items-center gap-2 text-sm font-medium mb-2"
              >
                <AtSign className="w-4 h-4" style={{ color: "var(--color-secondary)" }} />
                Email Address
              </label>
              <motion.div
                className="relative"
                animate={focusedField === "email" ? "focused" : "unfocused"}
                variants={inputFocusVariants}
              >
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-4 py-4 bg-surface/50 rounded-xl border border-border outline-none transition-all pl-12"
                />
                <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </motion.div>
            </motion.div>

            {/* Message Input */}
            <motion.div variants={itemVariants}>
              <label
                htmlFor="message"
                className="flex items-center gap-2 text-sm font-medium mb-2"
              >
                <PenTool className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
                Your Message
              </label>
              <motion.div
                className="relative"
                animate={focusedField === "message" ? "focused" : "unfocused"}
                variants={inputFocusVariants}
              >
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-4 bg-surface/50 rounded-xl border border-border outline-none transition-all resize-none"
                />
              </motion.div>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants} whileHover={{ scale: 1.01 }}>
              <Button
                className="w-full py-4 text-base"
                type="submit"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Send Message
                    <Send className="w-5 h-5" />
                  </span>
                )}
              </Button>
            </motion.div>

            {/* Status Message */}
            <AnimatePresence mode="wait">
              {submitStatus.type && (
                <motion.div
                  className={`flex items-center gap-3 p-4 rounded-xl ${
                    submitStatus.type === "success"
                      ? "bg-green-500/10 border border-green-500/20 text-green-400"
                      : "bg-red-500/10 border border-red-500/20 text-red-400"
                  }`}
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <p className="text-sm">{submitStatus.message}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            variants={infoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="glass-card rounded-3xl p-8"
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MessageCircle className="w-6 h-6" style={{ color: "var(--color-primary)" }} />
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface/50 transition-all group"
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "rgba(201, 167, 235, 0.12)",
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <item.icon
                        className="w-5 h-5"
                        style={{
                          color: "var(--color-primary)",
                        }}
                      />
                    </motion.div>
                    <div>
                      <div className="text-sm text-muted-foreground">
                        {item.label}
                      </div>
                      <div className="font-medium group-hover:text-primary transition-colors">
                        {item.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability Card */}
            <motion.div
              className="glass-card rounded-3xl p-8 relative overflow-hidden"
              style={{
                borderColor: "rgba(201, 167, 235, 0.3)",
              }}
              variants={itemVariants}
              whileHover={{
                scale: 1.01,
                borderColor: "var(--color-primary)",
                boxShadow: "0 0 40px rgba(201, 167, 235, 0.15)",
              }}
            >
              {/* Animated background effect */}
              <motion.div
                className="absolute inset-0 opacity-30"
                style={{
                  background: "linear-gradient(135deg, rgba(201, 167, 235, 0.08) 0%, rgba(201, 167, 235, 0.04) 100%)",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <motion.span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "#22c55e" }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [1, 0.6, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="font-semibold">Currently Available</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  I'm currently open to new opportunities and exciting projects. 
                  Whether you need a full-time designer or a freelance consultant, 
                  let's talk and create something amazing together!
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

// service_6omgyyh service_id