import { motion } from "framer-motion";
import { Check, Circle, Lock } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const phases = [
  {
    phase: "Q1 2024",
    title: "Foundation",
    status: "completed",
    items: [
      "Platform Development",
      "Smart Contract Audit",
      "Community Building",
      "Private Sale Launch",
    ],
  },
  {
    phase: "Q2 2024",
    title: "Launch",
    status: "completed",
    items: [
      "Public Sale Event",
      "DEX Listing",
      "Staking Platform",
      "First IGO Launch",
    ],
  },
  {
    phase: "Q3 2024",
    title: "Expansion",
    status: "current",
    items: [
      "Multi-chain Support",
      "NFT Marketplace",
      "Mobile App Beta",
      "Tier System v2",
    ],
  },
  {
    phase: "Q4 2024",
    title: "Evolution",
    status: "upcoming",
    items: [
      "DAO Governance",
      "Cross-chain Bridge",
      "Institutional Features",
      "Global Expansion",
    ],
  },
];

const statusConfig = {
  completed: {
    icon: Check,
    color: "bg-primary",
    borderColor: "border-primary",
  },
  current: {
    icon: Circle,
    color: "bg-secondary",
    borderColor: "border-secondary",
  },
  upcoming: { icon: Lock, color: "bg-muted", borderColor: "border-muted" },
};

const Roadmap = () => {
  return (
    <section id="roadmap" className="py-24 bg-card relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-foreground text-background px-4 py-2 font-mono text-sm uppercase mb-4">
            Our Journey
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl">
            ROAD<span className="text-primary">MAP</span>
          </h2>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-foreground" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {phases.map((phase, index) => {
              const config = statusConfig[phase.status];
              const Icon = config.icon;

              return (
                <ScrollReveal
                  key={phase.phase}
                  variant="fadeUp"
                  delay={index * 0.15}
                >
                  <motion.div
                    className={`relative bg-background border-4 ${config.borderColor} p-6`}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Timeline dot */}
                    <div
                      className={`hidden lg:flex absolute -top-12 left-1/2 -translate-x-1/2 w-8 h-8 ${config.color} border-4 border-foreground items-center justify-center`}
                    >
                      <Icon size={16} className="text-primary-foreground" />
                    </div>

                    {/* Phase badge */}
                    <div
                      className={`inline-block ${config.color} text-primary-foreground px-3 py-1 font-mono text-xs uppercase mb-4`}
                    >
                      {phase.phase}
                    </div>

                    <h3 className="font-display text-2xl mb-4">
                      {phase.title}
                    </h3>

                    <ul className="space-y-3">
                      {phase.items.map((item, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-2 font-mono text-sm"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                        >
                          <span
                            className={`mt-1 w-2 h-2 ${
                              phase.status === "completed"
                                ? "bg-primary"
                                : "bg-muted"
                            }`}
                          />
                          <span
                            className={
                              phase.status === "upcoming"
                                ? "text-muted-foreground"
                                : ""
                            }
                          >
                            {item}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Status indicator */}
                    {phase.status === "current" && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-secondary"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
