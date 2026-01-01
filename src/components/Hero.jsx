import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen pt-20 relative overflow-hidden bg-background"
    >
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating shapes */}
      <motion.div
        className="absolute top-32 right-[10%] w-32 h-32 bg-primary border-4 border-foreground brutal-shadow"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 left-[5%] w-24 h-24 bg-secondary border-4 border-foreground brutal-shadow"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 0],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 right-[25%] w-16 h-16 bg-accent border-4 border-foreground"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [45, 90, 45],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-20 md:pt-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-6"
            >
              <span className="bg-foreground text-background px-4 py-2 font-mono text-sm uppercase">
                Web 3.0 Gaming Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl leading-none mb-6"
            >
              THE NEXT
              <br />
              <span className="text-stroke">GENERATION</span>
              <br />
              <span className="text-primary">IGO PLATFORM</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-mono text-lg md:text-xl text-muted-foreground max-w-xl mb-8"
            >
              Launch, stake, and earn with the most powerful decentralized
              gaming launchpad in Web3.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button className="brutal-btn bg-primary text-primary-foreground text-lg flex items-center gap-2">
                Explore IGO <ArrowRight size={20} />
              </button>
              <button className="brutal-btn bg-background text-foreground text-lg">
                Learn More
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t-4 border-foreground"
            >
              {[
                { label: "Total Raised", value: "$42M+" },
                { label: "Projects", value: "120+" },
                { label: "Users", value: "85K+" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl md:text-4xl text-primary">
                    {stat.value}
                  </div>
                  <div className="font-mono text-sm text-muted-foreground uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Featured Project Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-card border-4 border-foreground brutal-shadow-lg p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="bg-primary text-primary-foreground px-3 py-1 font-mono text-xs uppercase">
                  Live Now
                </span>
                <span className="font-mono text-sm">Sale ends in 2d 14h</span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-accent border-4 border-foreground flex items-center justify-center">
                  <Zap size={32} className="text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-2xl">CYBER REALM</h3>
                  <p className="font-mono text-muted-foreground">
                    PRICE = 0.42 BUSD
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between font-mono text-sm mb-2">
                  <span>Total Raised</span>
                  <span className="text-primary">$892,450 (78%)</span>
                </div>
                <div className="h-6 bg-muted border-2 border-foreground relative overflow-hidden">
                  <motion.div
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: "78%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  />
                  {/* Striped pattern */}
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.1) 5px, rgba(0,0,0,0.1) 10px)",
                    }}
                  />
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: Shield, label: "Allocation", value: "500 BUSD" },
                  { icon: TrendingUp, label: "Target", value: "$1.2M" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="bg-muted border-2 border-foreground p-3"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={16} />
                      <span className="font-mono text-xs uppercase text-muted-foreground">
                        {label}
                      </span>
                    </div>
                    <div className="font-display text-lg">{value}</div>
                  </div>
                ))}
              </div>

              <button className="brutal-btn bg-primary text-primary-foreground w-full text-lg">
                Participate Now
              </button>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-foreground -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 border-y-4 border-foreground bg-primary py-4 overflow-hidden">
        <div className="marquee whitespace-nowrap">
          {Array(4)
            .fill(null)
            .map((_, i) => (
              <span
                key={i}
                className="inline-block font-display text-2xl text-primary-foreground mx-8"
              >
                ★ STAKE & EARN ★ NFT GAMING ★ DECENTRALIZED ★ WEB 3.0 ★ IGO
                LAUNCHPAD ★ PLAY TO EARN
              </span>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
