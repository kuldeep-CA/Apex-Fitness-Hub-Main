import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    name: "James Mitchell",
    role: "Lost 45 lbs in 6 months",
    image: t1,
    rating: 5,
    text: "IronForge completely changed my life. The trainers here are incredibly knowledgeable and motivating. I never thought I'd enjoy going to the gym until I joined this place.",
  },
  {
    name: "Sarah Collins",
    role: "Gained 12 lbs of muscle",
    image: t2,
    rating: 5,
    text: "The personal training sessions are worth every penny. My trainer Sofia designed a program specifically for my goals and the results have been unbelievable. Best investment I ever made.",
  },
  {
    name: "Ryan Torres",
    role: "CrossFit competitor",
    image: t3,
    rating: 5,
    text: "The CrossFit program here is elite. Coach Jake pushes you beyond what you think is possible. The community here is what makes IronForge truly special.",
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="section-padding bg-gym-dark" ref={ref}>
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
            <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">Testimonials</span>
            <div className="w-8 h-0.5 bg-gym-red" />
          </div>
          <h2 className="section-title">
            Real Results, <span className="text-gradient-red">Real People</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            Don't take our word for it — hear from members who have transformed their lives at IronForge.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="relative bg-gym-card rounded-2xl p-7 border border-border hover:border-gym-red/30 transition-all duration-300 group"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-10 h-10 text-gym-red fill-gym-red" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-gym-red fill-gym-red" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm italic">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gym-red/50"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-gym-red text-xs font-medium uppercase tracking-wide">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
