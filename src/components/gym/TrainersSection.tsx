import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram, Twitter, Facebook } from "lucide-react";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const trainers = [
  {
    name: "Marcus Steel",
    role: "Strength & Powerlifting Coach",
    bio: "NSCA Certified. 8 years coaching competitive powerlifters and body builders.",
    image: trainer1,
    instagram: "#",
    twitter: "#",
    facebook: "#",
  },
  {
    name: "Sofia Rodriguez",
    role: "Cardio & Nutrition Specialist",
    bio: "ACE Certified trainer specializing in fat loss programs and sports nutrition.",
    image: trainer2,
    instagram: "#",
    twitter: "#",
    facebook: "#",
  },
  {
    name: "Jake Thornton",
    role: "CrossFit & Functional Coach",
    bio: "CF-L3 Certified. Former competitive CrossFit athlete with 7 years coaching experience.",
    image: trainer3,
    instagram: "#",
    twitter: "#",
    facebook: "#",
  },
];

export const TrainersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="trainers" className="section-padding bg-gym-dark" ref={ref}>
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
            <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">Our Team</span>
            <div className="w-8 h-0.5 bg-gym-red" />
          </div>
          <h2 className="section-title">
            Expert <span className="text-gradient-red">Trainers</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            Train with certified professionals dedicated to helping you crush your fitness goals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative bg-gym-card rounded-2xl overflow-hidden border border-border hover:border-gym-red/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gym-card via-black/20 to-transparent" />

                {/* Social icons overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
                  {[
                    { Icon: Instagram, href: trainer.instagram },
                    { Icon: Twitter, href: trainer.twitter },
                    { Icon: Facebook, href: trainer.facebook },
                  ].map(({ Icon, href }) => (
                    <a
                      key={href}
                      href={href}
                      className="w-10 h-10 bg-gym-red rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                      onClick={(e) => e.preventDefault()}
                    >
                      <Icon className="w-4 h-4 text-primary-foreground" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="w-10 h-0.5 bg-gym-red mb-3" />
                <h3 className="font-display text-2xl text-foreground tracking-wide mb-1">{trainer.name}</h3>
                <p className="text-gym-red text-xs font-semibold uppercase tracking-wider mb-3">{trainer.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{trainer.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
