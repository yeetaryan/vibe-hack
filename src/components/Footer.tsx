import { motion } from "framer-motion";
import vibeHackLogo from "@/assets/vibe-hack-logo.jfif";
import marksocLogo from "@/assets/marksoc-logo.jfif";

const Footer = () => {
  return (
    <footer className="relative py-16 px-4 border-t border-border/30">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="glass-card p-10 text-center"
        >
          {/* Logo */}
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10">
              <img 
                src={vibeHackLogo} 
                alt="Vibe Hack Logo" 
                className="w-14 h-14 object-contain rounded-xl"
              />
            </div>
          </motion.div>

          {/* Organised by */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <p className="text-muted-foreground text-sm mb-4">Organised by</p>
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
                <img 
                  src={marksocLogo} 
                  alt="MarkSoc Logo" 
                  className="w-12 h-12 object-contain rounded-lg"
                />
              </div>
            </div>
            <p className="text-foreground font-medium text-lg">
              Department of Business Administration, MARKSOC
            </p>
          </motion.div>

          {/* In association with */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <p className="text-muted-foreground text-sm mb-3">In association with</p>
            <p className="font-display text-2xl font-bold gradient-text">
              GenXAI
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div 
            className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent my-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          />

          {/* Copyright */}
          <motion.p 
            className="text-muted-foreground text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            © 2026 Vibe Hack • Techideate MUJ 26
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
