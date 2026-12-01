import { motion } from "framer-motion";

const skills = [
  "Python",
  "Java",
  "PyTorch",
  "C",
  "Scikit-learn",
  "Pandas",
  "Linux"
];

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16"
    >
      <h2
        className="flex items-center gap-4 text-2xl md:text-3xl font-bold mb-10"
        style={{ color: "var(--lightest-slate)" }}
      >
        <span className="font-mono text-xl" style={{ color: "var(--accent)" }}>01.</span>
        About Me
        <span className="h-px flex-1 max-w-xs" style={{ background: "var(--light-navy)" }} />
      </h2>

      <div className="max-w-2xl space-y-4 text-lg">
        <p>
          Hi, I'm Ramses. I'm a software engineer from Mexico, currently pursuing an M.S. in 
          Artificial Intelligence Engineering (Software Engineering) at Arizona State University.
        </p>
        <p>
          I've always been fascinated by space, and I want to spend my career building the intelligent 
          systems that help us explore it. My goal is to pursue a PhD in robotics and AI for space exploration.
        </p>
        <p>
          I like learning by building things. I started by assembling custom PCs from scratch and selling them. 
          Now I work on machine learning projects, like a classifier that identifies Martian surface features in NASA 
          HiRISE orbital images. Next, I'm diving into robotics with ROS 2 and simulation tools like Gazebo and PX4.
        </p>
        <p>
          When I'm not coding, you'll find me playing soccer, watching baseball or rewatching Interstellar for the nth time.
        </p>
        <p>Here are a few technologies I've been working with recently:</p>

        <ul className="grid grid-cols-2 gap-2 font-mono text-sm pt-2">
          {skills.map((skill) => (
            <li key={skill} className="flex items-center gap-2">
              <span style={{ color: "var(--accent)" }}>▹</span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}