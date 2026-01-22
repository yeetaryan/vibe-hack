import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const RegistrationSection = () => {
  return (
    <section id="register" className="relative py-24 px-4">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-[250px] h-[250px] bg-primary/10 rounded-full blur-[80px]" />
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Register Now</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Secure your spot in Vibe Hack
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-8 md:p-12 max-w-lg mx-auto text-center glow-cyan flex flex-col items-center"
        >
          {/* QR Code */}
          <div className="glass-card p-4 rounded-2xl mb-6">
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://forms.gle/NozX74uur5sw4YBV8" 
              alt="Registration QR Code"
              className="w-40 h-40 rounded-xl"
            />
          </div>

          <p className="text-lg text-foreground font-medium mb-2 text-center">
            Scan the QR & Register Now
          </p>
          <p className="text-muted-foreground text-sm mb-6 text-center">
            Or click the button below to open the registration form
          </p>

          <a
            href="https://forms.gle/NozX74uur5sw4YBV8"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button inline-flex items-center justify-center gap-2 text-lg"
          >
            <ExternalLink className="w-5 h-5" />
            <span>Open Registration Form</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default RegistrationSection;
