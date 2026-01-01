import { motion } from "framer-motion";
import {
  Twitter,
  Send,
  Github,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const footerLinks = {
  Platform: ["IGO Projects", "Staking", "Governance", "NFT Market"],
  Resources: ["Documentation", "Whitepaper", "Brand Kit", "API"],
  Company: ["About Us", "Careers", "Blog", "Contact"],
  Legal: ["Terms of Service", "Privacy Policy", "Cookie Policy", "Disclaimer"],
};

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
  { icon: MessageCircle, label: "Discord", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* CTA Section */}
      <div className="border-b-4 border-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
          <ScrollReveal variant="fadeUp">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="font-display text-3xl md:text-5xl mb-2">
                  READY TO <span className="text-primary">LAUNCH</span>?
                </h2>
                <p className="font-mono text-background/60">
                  Join thousands of investors already earning with NexusFi
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 py-4 bg-background text-foreground border-4 border-background font-mono w-64 focus:outline-none focus:border-primary"
                />
                <button className="brutal-btn bg-primary text-primary-foreground border-primary">
                  Subscribe
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <ScrollReveal variant="fadeRight">
              <a href="#" className="font-display text-3xl inline-block mb-4">
                NEXUS<span className="text-primary">FI</span>
              </a>
              <p className="font-mono text-sm text-background/60 mb-6 max-w-xs">
                The next generation gaming launchpad for Initial Game Offerings
                and NFT ecosystems.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 bg-background text-foreground border-4 border-background flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <ScrollReveal key={category} variant="fadeUp" delay={index * 0.1}>
              <h4 className="font-display text-lg mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="font-mono text-sm text-background/60 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-4 border-background">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-sm text-background/60">
              © {new Date().getFullYear()} NexusFi. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="font-mono text-sm text-background/60">
                Built with
              </span>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary animate-pulse" />
                <span className="font-mono text-sm">React + Framer Motion</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
