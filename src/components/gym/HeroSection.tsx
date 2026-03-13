import { motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-gym-dark" />

      {/* Animated red accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-red origin-left"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gym-red/40 bg-gym-red/10 text-gym-red text-xs font-semibold uppercase tracking-widest mb-8"
        >
          {/* <span className="w-1.5 h-1.5 rounded-full bg-gym-red animate-pulse-slow" />
          Premium Fitness Center */}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-6 tracking-wide"
        >
          Transform
          <br />
          <span className="text-gradient-red">Your Body.</span>
          <br />
          Transform
          <br />
          <span>Your Life.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="max-w-xl mx-auto text-gym-muted text-lg md:text-xl mb-10 leading-relaxed font-light"
        >
          Elite training programs, certified coaches, and cutting-edge equipment 
          designed to help you reach your peak performance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("membership")}
            className="group px-8 py-4 bg-gradient-red text-primary-foreground font-bold uppercase tracking-widest rounded hover:shadow-red-glow hover:scale-105 transition-all duration-300 text-sm"
          >
            Join Now
          </button>
          <button
            onClick={() => scrollTo("programs")}
            className="group flex items-center gap-3 px-8 py-4 border border-foreground/30 text-foreground font-bold uppercase tracking-widest rounded hover:border-gym-red hover:text-gym-red transition-all duration-300 text-sm glass-card"
          >
            <Play className="w-4 h-4 fill-current" />
            View Programs
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {[
            { value: "500+", label: "Members" },
            { value: "15+", label: "Expert Trainers" },
            { value: "10+", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl text-gym-red">{stat.value}</div>
              <div className="text-xs text-gym-muted uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5, duration: 0.5 }, y: { duration: 1.5, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-gym-red transition-colors"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
};
