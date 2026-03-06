import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const images = [
  { src: g1, alt: "Gym equipment", span: "col-span-1 row-span-2" },
  { src: g2, alt: "Spinning class", span: "col-span-1" },
  { src: g3, alt: "Pull ups", span: "col-span-1" },
  { src: g4, alt: "Yoga session", span: "col-span-1" },
  { src: g5, alt: "Boxing training", span: "col-span-1" },
  { src: g6, alt: "Couple workout", span: "col-span-1" },
];

export const GallerySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="gallery" className="section-padding bg-secondary/30" ref={ref}>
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
            <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">Gallery</span>
            <div className="w-8 h-0.5 bg-gym-red" />
          </div>
          <h2 className="section-title">
            Inside <span className="text-gradient-red">IronForge</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            A glimpse into our world-class facilities and vibrant fitness community.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                i === 0 ? "row-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "auto" : "4/3" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                style={i === 0 ? { height: "100%", minHeight: "300px" } : {}}
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-primary-foreground text-center">
                  <div className="w-8 h-0.5 bg-gym-red mx-auto mb-2" />
                  <p className="font-display text-lg uppercase tracking-wide">{img.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
