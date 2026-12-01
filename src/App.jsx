import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RoverDivider from "./components/RoverDivider";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-6">
        <Hero />
        <RoverDivider />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}