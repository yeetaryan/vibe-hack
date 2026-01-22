import { motion } from "framer-motion";
import { Trophy, GraduationCap, Star, Rocket, Compass } from "lucide-react";

const benefits = [
  { icon: GraduationCap, text: "Certificates", color: "text-accent" },
  { icon: Star, text: "Internship Opportunities", color: "text-primary" },
  { icon: Rocket, text: "Campus Recognition", color: "text-accent" },
  { icon: Compass, text: "Expert Mentorship", color: "text-primary" },
];

const PrizesSection = () => {
  return (
    <section className="relative py-24 px-4">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2" />
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Prizes & Benefits</span>
          </h2>
        </motion.div>

        {/* Main prize card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-8 md:p-12 text-center mb-8 glow-blue"
        >
          <Trophy className="w-16 h-16 text-primary mx-auto mb-4 animate-float" />
          <p className="text-muted-foreground text-lg mb-2">Total Prize Pool</p>
          <h3 className="font-display text-5xl md:text-7xl font-bold gradient-text">
            ₹20,000
          </h3>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="glass-card glass-card-hover p-6 text-center"
            >
              <benefit.icon className={`w-8 h-8 ${benefit.color} mx-auto mb-3`} />
              <p className="text-sm md:text-base text-foreground font-medium">
                {benefit.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrizesSection;
