import { motion } from "framer-motion";
import { UserCheck, Wallet, Rocket, Coins } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: UserCheck,
    number: "01",
    title: "Submit KYC",
    description:
      "Complete identity verification to unlock full platform access and participation rights.",
    color: "bg-primary",
  },
  {
    icon: Wallet,
    number: "02",
    title: "Connect Wallet",
    description:
      "Link your Web3 wallet to access decentralized features and manage your assets.",
    color: "bg-secondary",
  },
  {
    icon: Coins,
    number: "03",
    title: "Stake Tokens",
    description:
      "Stake NEXUS tokens to gain allocation tiers and maximize your IGO participation.",
    color: "bg-accent",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Join IGO",
    description:
      "Participate in exclusive game launches and be among the first to access new projects.",
    color: "bg-primary",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-card relative">
      {/* Diagonal stripes background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 20px, hsl(var(--foreground)) 20px, hsl(var(--foreground)) 22px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-foreground text-background px-4 py-2 font-mono text-sm uppercase mb-4">
            3 Easy Steps
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl">
            HOW TO <span className="text-primary">PARTICIPATE</span>
          </h2>
        </ScrollReveal>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <ScrollReveal
              key={step.number}
              variant="fadeUp"
              delay={index * 0.1}
            >
              <motion.div
                className="bg-background border-4 border-foreground p-6 h-full relative group"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {/* Step Number */}
                <div className="font-display text-8xl text-muted opacity-20 absolute top-2 right-4">
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`${step.color} w-16 h-16 border-4 border-foreground brutal-shadow flex items-center justify-center mb-6`}
                >
                  <step.icon size={28} className="text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl md:text-2xl mb-3">
                  {step.title}
                </h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Hover line */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 ${step.color}`}
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal
          variant="fadeUp"
          delay={0.4}
          className="text-center mt-12"
        >
          <button className="brutal-btn bg-primary text-primary-foreground text-lg">
            Verify KYC Now
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HowItWorks;
