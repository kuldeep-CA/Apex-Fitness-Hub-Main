import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import weightsImg from "@/assets/program-weights.jpg";
import cardioImg from "@/assets/program-cardio.jpg";
import personalImg from "@/assets/program-personal.jpg";
import crossfitImg from "@/assets/program-crossfit.jpg";

const programs = [
  {
    title: "Weight Training",
    desc: "Build strength and muscle mass with our structured powerlifting and bodybuilding programs. Equipment for all levels.",
    image: weightsImg,
    tag: "Strength",
    duration: "60 min",
    level: "All Levels",
  },
  {
    title: "Cardio Fitness",
    desc: "Boost your endurance, burn fat, and improve cardiovascular health with high-energy cardio sessions.",
    image: cardioImg,
    tag: "Endurance",
    duration: "45 min",
    level: "Beginner",
  },
  {
    title: "Personal Training",
    desc: "Get dedicated 1-on-1 attention from a certified trainer. Customized programs built around your specific goals.",
    image: personalImg,
    tag: "Custom",
    duration: "60 min",
    level: "All Levels",
  },
  {
    title: "CrossFit",
    desc: "High-intensity functional movements combining weightlifting, cardio, and gymnastics for elite conditioning.",
    image: crossfitImg,
    tag: "HIIT",
    duration: "50 min",
    level: "Intermediate",
  },
];

export const ProgramsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="programs" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-gym-red" />
            <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">Our Programs</span>
            <div className="w-8 h-0.5 bg-gym-red" />
          </div>
          <h2 className="section-title">
            Train Smarter, <span className="text-gradient-red">Perform Better</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            Choose from our expert-designed programs built to maximize results at every fitness level.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group bg-gym-card rounded-2xl overflow-hidden border border-border hover:border-gym-red/50 transition-all duration-300 hover:shadow-red-glow/20 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gym-card via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 bg-gym-red text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full">
                  {prog.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>{prog.duration}</span>
                  <span className="px-2 py-0.5 bg-muted rounded-full">{prog.level}</span>
                </div>
                <h3 className="font-display text-2xl text-foreground mb-2 tracking-wide">{prog.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">{prog.desc}</p>
                <button className="flex items-center gap-2 text-gym-red text-sm font-semibold group/btn hover:gap-3 transition-all duration-200">
                  Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
