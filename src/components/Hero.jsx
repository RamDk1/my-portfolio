import { motion } from "framer-motion";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay },
});

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center">
      <motion.p {...fadeUp(0.1)} className="font-mono mb-4" style={{ color: "var(--accent)" }}>
        Hi, my name is
      </motion.p>

      <motion.h1
        {...fadeUp(0.2)}
        className="text-5xl md:text-7xl font-bold"
        style={{ color: "var(--lightest-slate)" }}
      >
        Ramses Rodriguez Barroso
      </motion.h1>

      <motion.p {...fadeUp(0.4)} className="mt-6 max-w-xl text-lg">
        I'm an AI Engineering student at ASU building machine learning 
        and robotics systems for space exploration.
      </motion.p>

      <motion.a
        {...fadeUp(0.5)}
        href="https://github.com/RamDK1"
        target="_blank"
        className="mt-10 w-fit px-6 py-3 border rounded font-mono hover:bg-[#64ffda1a] transition"
        style={{ color: "var(--accent)", borderColor: "var(--accent)" }}
      >
        View my GitHub
      </motion.a>
    </section>
  );
}