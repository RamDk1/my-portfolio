import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GithubIcon } from "./Icons";

const EMAIL = "ramses2002rb@gmail.com";

export default function Contact() {
  const [showEmail, setShowEmail] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // if copying fails, the email is still visible
    }
  };

  return (
    <>
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-32 text-center max-w-xl mx-auto"
      >
        <p className="font-mono text-(--accent) mb-4">03. What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-(--lightest-slate) mb-6">
          Get In Touch
        </h2>
        <p className="text-lg mb-12">
          I'm always open to talking about research opportunities, internships, 
          or anything related to AI, robotics, and space. Feel free to reach out!
        </p>

        <button
          onClick={() => setShowEmail(!showEmail)}
          className="px-8 py-4 border rounded font-mono text-(--accent) border-(--accent) hover:bg-(--accent)/10 transition cursor-pointer"
        >
          {showEmail ? "Hide email" : "Say Hello"}
        </button>

        <AnimatePresence>
          {showEmail && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded bg-(--light-navy) font-mono">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-(--lightest-slate) hover:text-(--accent) transition"
                >
                  {EMAIL}
                </a>
                <button
                  onClick={copyEmail}
                  className="text-xs px-3 py-1 rounded border border-(--accent) text-(--accent) hover:bg-(--accent)/10 transition cursor-pointer"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      <footer className="py-8 text-center font-mono text-xs">
        <a
          href="https://github.com/RamDk1"
          target="_blank"
          className="inline-flex items-center gap-2 hover:text-(--accent) transition"
        >
          <GithubIcon size={16} />
          Built by Ramses Rodriguez
        </a>
      </footer>
    </>
  );
}