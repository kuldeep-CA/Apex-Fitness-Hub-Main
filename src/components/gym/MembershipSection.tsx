import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Zap, Star } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: 29,
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      "Full gym access",
      "Locker room access",
      "2 group classes/month",
      "Fitness assessment",
      "Mobile app access",
    ],
    notIncluded: ["Personal training sessions", "Nutrition plan", "Priority booking"],
    popular: false,
    color: "border-border",
  },
  {
    name: "Standard",
    price: 59,
    description: "Most popular choice for dedicated fitness enthusiasts.",
    features: [
      "Full gym access",
      "Unlimited group classes",
      "2 PT sessions/month",
      "Nutrition consultation",
      "Mobile app access",
      "Guest passes (2/month)",
    ],
    notIncluded: ["Priority booking"],
    popular: true,
    color: "border-gym-red",
  },
  {
    name: "Premium",
    price: 99,
    description: "The ultimate fitness experience with all features included.",
    features: [
      "Full gym access",
      "Unlimited group classes",
      "Unlimited PT sessions",
      "Custom nutrition plan",
      "Priority booking",
      "Unlimited guest passes",
      "Recovery & spa access",
    ],
    notIncluded: [],
    popular: false,
    color: "border-border",
  },
];

export const MembershipSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="membership" className="section-padding bg-secondary/30" ref={ref}>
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
            <span className="text-gym-red text-xs font-semibold uppercase tracking-widest">Membership</span>
            <div className="w-8 h-0.5 bg-gym-red" />
          </div>
          <h2 className="section-title">
            Choose Your <span className="text-gradient-red">Plan</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            Flexible membership plans designed for every goal and budget. No hidden fees.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: plan.popular ? -4 : -6 }}
              className={`relative bg-gym-card rounded-2xl border-2 ${plan.color} transition-all duration-300 ${
                plan.popular ? "shadow-red-glow ring-1 ring-gym-red/30 scale-105" : "hover:border-gym-red/40"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-red text-primary-foreground text-xs font-bold uppercase tracking-widest rounded-full flex items-center gap-1.5">
                  <Star className="w-3 h-3 fill-current" /> Most Popular
                </div>
              )}

              <div className="p-8">
                {/* Plan name */}
                <div className="flex items-center gap-2 mb-6">
                  <Zap className={`w-5 h-5 ${plan.popular ? "text-gym-red" : "text-muted-foreground"}`} />
                  <span className={`font-display text-xl tracking-wider ${plan.popular ? "text-gym-red" : "text-muted-foreground"}`}>
                    {plan.name}
                  </span>
                </div>

                {/* Price */}
                <div className="mb-2">
                  <span className="font-display text-6xl text-foreground">${plan.price}</span>
                  <span className="text-muted-foreground text-sm ml-1">/month</span>
                </div>
                <p className="text-muted-foreground text-sm mb-8">{plan.description}</p>

                {/* Divider */}
                <div className="h-px bg-border mb-6" />

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                      <div className="w-5 h-5 rounded-full bg-gym-red/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-gym-red" />
                      </div>
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground line-through opacity-50">
                      <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-muted-foreground" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`w-full py-3.5 rounded-lg font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-red text-primary-foreground hover:shadow-red-glow hover:scale-105"
                      : "border border-border text-foreground hover:border-gym-red hover:text-gym-red"
                  }`}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground text-sm mt-8"
        >
          All plans include a 7-day free trial. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
};
