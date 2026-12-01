import { motion } from "framer-motion";
import Astronaut from "./Astronaut";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay },
});

export default function Hero() {
  return (
    <section className="pt-40 pb-16 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10">
      <div>
        <motion.p {...fadeUp(0.1)} className="font-mono mb-4 text-(--accent)">
          Hi, my name is
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl md:text-7xl font-bold text-(--lightest-slate)"
        >
          Ramses Rodriguez Barroso
        </motion.h1>

        <motion.p {...fadeUp(0.3)} className="mt-6 max-w-xl text-lg">
          I'm an AI Engineering student at ASU building machine learning and
          robotics systems for space exploration.
        </motion.p>

        <motion.a
          {...fadeUp(0.4)}
          href="https://github.com/RamDk1"
          target="_blank"
          className="inline-block mt-10 px-6 py-3 border rounded font-mono text-(--accent) border-(--accent) hover:bg-(--accent)/10 transition"
        >
          View my GitHub
        </motion.a>
      </div>

      <Astronaut />
    </section>
  );
}