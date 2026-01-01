import { motion } from "framer-motion";
import { Clock, TrendingUp, Users, ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    name: "Galaxy War",
    category: "Action RPG",
    price: "0.59 BUSD",
    raised: "$892K",
    progress: 78,
    daysLeft: 8,
    allocation: "500 BUSD",
    status: "live",
  },
  {
    name: "Meta Realm",
    category: "Metaverse",
    price: "0.33 BUSD",
    raised: "$456K",
    progress: 45,
    daysLeft: 12,
    allocation: "300 BUSD",
    status: "live",
  },
  {
    name: "Cyber Knights",
    category: "Strategy",
    price: "0.89 BUSD",
    raised: "$1.2M",
    progress: 92,
    daysLeft: 3,
    allocation: "800 BUSD",
    status: "closing",
  },
  {
    name: "Neon Drift",
    category: "Racing",
    price: "0.25 BUSD",
    raised: "$0",
    progress: 0,
    daysLeft: 15,
    allocation: "400 BUSD",
    status: "upcoming",
  },
  {
    name: "Phantom Arena",
    category: "Battle Royale",
    price: "0.45 BUSD",
    raised: "$678K",
    progress: 65,
    daysLeft: 6,
    allocation: "600 BUSD",
    status: "live",
  },
  {
    name: "Void Walkers",
    category: "Adventure",
    price: "0.18 BUSD",
    raised: "$0",
    progress: 0,
    daysLeft: 20,
    allocation: "250 BUSD",
    status: "upcoming",
  },
];

const statusColors = {
  live: "bg-primary",
  closing: "bg-secondary",
  upcoming: "bg-accent",
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary opacity-5 skew-x-12 translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <ScrollReveal variant="fadeRight">
            <span className="inline-block bg-foreground text-background px-4 py-2 font-mono text-sm uppercase mb-4">
              Next Projects
            </span>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl">
              UPCOMING <span className="text-primary">IGO</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fadeLeft">
            <button className="brutal-btn bg-background text-foreground">
              View Calendar
            </button>
          </ScrollReveal>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.name}
              variant="scale"
              delay={index * 0.1}
            >
              <motion.div
                className="bg-card border-4 border-foreground group cursor-pointer"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {/* Header */}
                <div className="p-6 border-b-4 border-foreground">
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className={`${
                        statusColors[project.status]
                      } text-primary-foreground px-3 py-1 font-mono text-xs uppercase`}
                    >
                      {project.status}
                    </span>
                    <motion.div
                      className="w-10 h-10 border-2 border-foreground flex items-center justify-center"
                      whileHover={{ rotate: 45 }}
                    >
                      <ArrowUpRight size={20} />
                    </motion.div>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl mb-1">
                    {project.name}
                  </h3>
                  <p className="font-mono text-sm text-muted-foreground">
                    {project.category}
                  </p>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground uppercase">
                        Price
                      </p>
                      <p className="font-display text-lg">{project.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs text-muted-foreground uppercase">
                        Raised
                      </p>
                      <p className="font-display text-lg text-primary">
                        {project.raised}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="h-4 bg-muted border-2 border-foreground relative overflow-hidden">
                      <motion.div
                        className={`h-full ${statusColors[project.status]}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${project.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                    <p className="font-mono text-xs text-right mt-1">
                      {project.progress}%
                    </p>
                  </div>

                  {/* Meta Info */}
                  <div className="flex justify-between font-mono text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock size={14} />
                      <span>{project.daysLeft}d left</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp size={14} />
                      <span>{project.allocation}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <motion.div
                  className="h-2 bg-primary"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  style={{ originX: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
