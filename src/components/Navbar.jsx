import { motion } from "framer-motion";

const links = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{ background: "rgba(10, 25, 47, 0.85)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#"
          className="font-mono text-xl font-bold"
          style={{ color: "var(--accent)" }}
        >
          RamDk
        </a>

        <ul className="hidden md:flex gap-8 font-mono text-sm">
          {links.map((link, i) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-[#64ffda] transition"
                style={{ color: "var(--lightest-slate)" }}
              >
                <span style={{ color: "var(--accent)" }}>0{i + 1}. </span>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}