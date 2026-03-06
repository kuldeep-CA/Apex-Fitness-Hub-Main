import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";

export const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
    { icon: Mail, label: "Email", value: "hello@ironforge.com" },
    { icon: MapPin, label: "Address", value: "123 Fitness Ave, New York, NY 10001" },
    { icon: Clock, label: "Hours", value: "Mon–Fri: 5am–11pm | Sat–Sun: 6am–10pm" },
  ];

  return (
    <section id="contact" className="section-padding bg-gym-dark" ref={ref}>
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
            <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">Contact Us</span>
            <div className="w-8 h-0.5 bg-gym-red" />
          </div>
          <h2 className="section-title">
            Get In <span className="text-gradient-red">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            Ready to start your fitness journey? We're here to answer your questions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 p-5 bg-gym-card rounded-xl border border-border hover:border-gym-red/30 transition-colors group"
              >
                <div className="w-11 h-11 bg-gradient-red rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-red-glow transition-all">
                  <info.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{info.label}</p>
                  <p className="text-foreground font-medium text-sm">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden border border-border h-48 bg-gym-card relative">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215209179941!2d-73.9878449!3d40.7484405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(90%)" }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-gym-card rounded-2xl border border-border p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Smith"
                    className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-gym-red focus:outline-none text-foreground placeholder:text-muted-foreground text-sm transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@email.com"
                    className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-gym-red focus:outline-none text-foreground placeholder:text-muted-foreground text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-gym-red focus:outline-none text-foreground placeholder:text-muted-foreground text-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-muted-foreground uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us about your fitness goals..."
                  rows={5}
                  className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-gym-red focus:outline-none text-foreground placeholder:text-muted-foreground text-sm transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-lg font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
                  submitted
                    ? "bg-green-600 text-white"
                    : "bg-gradient-red text-primary-foreground hover:shadow-red-glow hover:scale-[1.02]"
                }`}
              >
                {submitted ? (
                  "Message Sent! ✓"
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
