import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Dumbbell, Heart, Users, Award, CheckCircle2 } from "lucide-react";

const features = [
  { icon: Dumbbell, label: "Strength Training", desc: "State-of-the-art weight equipment for every level" },
  { icon: Heart, label: "Cardio Zone", desc: "Advanced cardio machines for endurance and fat burn" },
  { icon: Users, label: "Personal Training", desc: "1-on-1 certified coaching tailored to your goals" },
];

const highlights = [
  "10+ years of excellence in fitness",
  "Certified & experienced trainers",
  "Modern & premium equipment",
  "Customized nutrition plans",
  "Supportive fitness community",
];

export const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="section-padding bg-gym-dark" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={item} className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-gym-red" />
              <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">About Us</span>
            </motion.div>

            <motion.h2 variants={item} className="section-title text-foreground mb-6">
              Elevate Your <br />
              <span className="text-gradient-red">Fitness Journey</span>
            </motion.h2>

            <motion.p variants={item} className="text-muted-foreground text-lg leading-relaxed mb-6">
              At IronForge, we believe fitness is more than a workout — it's a lifestyle. 
              Founded over a decade ago, we've helped thousands transform their bodies and 
              mindsets through expert coaching and a world-class training environment.
            </motion.p>

            <motion.ul variants={item} className="space-y-3 mb-8">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-gym-red flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Award key={i} className="w-5 h-5 text-gym-red fill-gym-red" />
                ))}
              </div>
              <span className="text-muted-foreground text-sm">Award-winning fitness center since 2015</span>
            </motion.div>
          </motion.div>

          {/* Right: Feature Cards */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid gap-5"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.label}
                variants={item}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-start gap-5 p-6 bg-gym-card rounded-xl border border-border hover:border-gym-red/40 transition-all duration-300 group cursor-default"
              >
                <div className="w-12 h-12 bg-gradient-red rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-red-glow transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-foreground mb-1 tracking-wide">{feature.label}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
