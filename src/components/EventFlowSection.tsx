import { motion } from "framer-motion";
import { BookOpen, Hammer, Trophy, ChevronRight } from "lucide-react";

const days = [
  {
    day: 1,
    title: "LEARN",
    icon: BookOpen,
    color: "from-primary to-accent",
    items: [
      "Advanced AI app tools",
      "Hands-on GenXAI workshop",
      "Prompt-to-product learning",
      "No-code, real building",
    ],
  },
  {
    day: 2,
    title: "BUILD",
    icon: Hammer,
    color: "from-accent to-primary",
    items: [
      "Build real app prototypes",
      "Mentor-guided development",
      "Doubts cleared instantly",
      "Team-based collaboration",
    ],
  },
  {
    day: 3,
    title: "SHOWCASE",
    icon: Trophy,
    color: "from-primary via-accent to-primary",
    items: [
      "Live project demonstrations",
      "Expert judging & evaluation",
      "Final presentations & pitching",
      "Winners & recognition",
    ],
  },
];

const EventFlowSection = () => {
  return (
    <section id="event-flow" className="relative py-28 px-4">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-primary/8 rounded-full blur-[100px]" />
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Event Flow</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Your three-day journey from learner to builder
          </p>
        </motion.div>

        {/* Spotify playlist-style cards */}
        <div className="space-y-4">
          {days.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.15, 
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="group"
            >
              <div className="playlist-item">
                {/* Day Badge */}
                <motion.div 
                  className={`day-badge bg-gradient-to-br ${day.color}`}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <span>{day.day}</span>
                </motion.div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <day.icon className="w-5 h-5 text-primary" />
                    <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
                      DAY {day.day} — {day.title}
                    </h3>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {day.items.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + i * 0.05 + 0.3, duration: 0.4 }}
                        className="text-muted-foreground text-sm md:text-base flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Arrow with enhanced animation */}
                <motion.div 
                  className="hidden md:flex items-center"
                  initial={{ opacity: 0.5 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.div
                    className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors duration-300"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventFlowSection;
