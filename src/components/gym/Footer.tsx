import { Dumbbell, Instagram, Twitter, Facebook, Youtube, ArrowUp } from "lucide-react";

const footerLinks = {
  "Quick Links": ["Home", "About Us", "Programs", "Trainers", "Membership", "Gallery", "Contact"],
  Programs: ["Weight Training", "Cardio Fitness", "Personal Training", "CrossFit", "Yoga & Flexibility"],
  Support: ["FAQ", "Privacy Policy", "Terms of Service", "Refund Policy", "Blog"],
};

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase().replace(" ", "").replace("us", ""));
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Main footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gradient-red rounded flex items-center justify-center shadow-red-glow">
                <Dumbbell className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-2xl tracking-wider text-foreground">
                IRON<span className="text-gym-red">FORGE</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              Premium fitness center dedicated to transforming lives through expert training, 
              cutting-edge equipment, and a motivating community.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Youtube, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-gym-red hover:border-gym-red transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-lg tracking-wider text-foreground mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollTo(link)}
                      className="text-muted-foreground text-sm hover:text-gym-red transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center sm:text-left">
            © 2026 IronForge Fitness. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gym-red transition-colors group"
          >
            Back to top
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
