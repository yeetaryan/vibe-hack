import { motion } from "framer-motion";
import { Calendar, Trophy, GraduationCap, Star, Rocket, Compass } from "lucide-react";
import vibeHackLogo from "@/assets/vibe-hack-logo.jfif";

const eventInfo = [
  { icon: Calendar, text: "30 Jan – 1 Feb 2026" },
  { icon: Trophy, text: "Prize Pool: ₹20,000" },
  { icon: GraduationCap, text: "Certificates" },
  { icon: Star, text: "Internships" },
  { icon: Rocket, text: "Recognition" },
  { icon: Compass, text: "Guidance" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/15 rounded-full blur-[100px] animate-float" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-8"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="glass-card p-4 rounded-2xl glow-blue">
              <img 
                src={vibeHackLogo} 
                alt="Vibe Hack Logo" 
                className="w-24 h-24 md:w-32 md:h-32 object-contain rounded-xl"
              />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            <span className="gradient-text">PLAY THE FUTURE.</span>
            <br />
            <span className="text-foreground">HACK THE VIBE.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            MarkSoc presents <span className="text-foreground font-medium">Techideate MUJ 26 – Vibe Hack</span>,
            a three-day beginner-friendly hackathon designed to introduce participants to the power of{" "}
            <span className="accent-text font-medium">Artificial Intelligence</span> and creative problem-solving.
          </motion.p>

          {/* Tagline pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="glass-pill text-base md:text-lg">
              <span className="text-primary">Learn</span>
              <span className="text-muted-foreground">×</span>
              <span className="text-accent">Pitch</span>
              <span className="text-muted-foreground">×</span>
              <span className="text-foreground">Build</span>
            </div>
          </motion.div>

          {/* Event Info Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 md:gap-4 pt-4"
          >
            {eventInfo.map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                className="icon-badge"
              >
                <item.icon className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
          >
            <a
              href="https://forms.gle/NozX74uur5sw4YBV8"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button inline-flex items-center justify-center gap-2 text-lg"
            >
              <span>👉</span>
              <span>Register Now</span>
            </a>
            <a
              href="#event-flow"
              className="glass-button-secondary inline-flex items-center justify-center gap-2 text-lg"
            >
              <span>📖</span>
              <span>View Event Flow</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
