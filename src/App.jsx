import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Roadmap from "./components/RoadMap";
import Tokenomics from "./components/Tokenomics";

const App = () => {
  return (
    <div className="min-h-screen bg-background dark">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />

      <Navbar />
      <Hero />
      <HowItWorks />
      <Projects />
      <Tokenomics />
      <Roadmap />
      <Footer />
    </div>
  );
};
export default App;
