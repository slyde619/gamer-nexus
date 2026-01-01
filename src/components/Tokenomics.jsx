import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const tokenData = [
  { label: "Team", percentage: 15, color: "bg-primary" },
  { label: "Private Sale", percentage: 20, color: "bg-secondary" },
  { label: "Public Sale", percentage: 10, color: "bg-accent" },
  { label: "Staking Rewards", percentage: 25, color: "bg-primary" },
  { label: "Ecosystem", percentage: 18, color: "bg-secondary" },
  { label: "Marketing", percentage: 7, color: "bg-accent" },
  { label: "Reserve", percentage: 5, color: "bg-muted" },
];

const stats = [
  { label: "Total Supply", value: "100M" },
  { label: "Circulating", value: "42M" },
  { label: "Burned", value: "8M" },
  { label: "Locked", value: "50M" },
];

const Tokenomics = () => {
  return (
    <section
      id="tokenomics"
      className="py-24 bg-foreground text-background relative overflow-hidden"
    >
      {/* Decorative circles */}
      <motion.div
        className="absolute -top-32 -right-32 w-64 h-64 border-4 border-primary rounded-full opacity-30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-48 -left-48 w-96 h-96 border-4 border-secondary rounded-full opacity-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-primary text-primary-foreground px-4 py-2 font-mono text-sm uppercase mb-4">
            Statistics
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl">
            TOKEN<span className="text-stroke-primary">OMICS</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Token Distribution */}
          <ScrollReveal variant="fadeRight">
            <div className="space-y-4">
              {tokenData.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-24 font-mono text-sm text-right">
                    {item.label}
                  </div>
                  <div className="flex-1 h-10 bg-background/10 border-2 border-background relative overflow-hidden">
                    <motion.div
                      className={`h-full ${item.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 font-display text-lg">
                      {item.percentage}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right - Stats and Info */}
          <ScrollReveal variant="fadeLeft">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-background text-foreground border-4 border-primary p-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="font-mono text-xs uppercase text-muted-foreground mb-2">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl md:text-4xl">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 bg-primary text-primary-foreground border-4 border-background p-6">
              <h3 className="font-display text-2xl mb-3">NEXUS Token</h3>
              <p className="font-mono text-sm leading-relaxed mb-4">
                The native utility token powering the entire ecosystem. Stake to
                earn allocation tiers, governance rights, and exclusive rewards.
              </p>
              <div className="flex gap-4">
                <button className="brutal-btn bg-background text-foreground border-background">
                  Buy NEXUS
                </button>
                <button className="brutal-btn bg-transparent text-primary-foreground border-primary-foreground">
                  View Chart
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
