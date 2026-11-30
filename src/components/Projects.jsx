import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { GithubIcon, ExternalIcon } from "./Icons";
import { featuredProjects, otherProjects } from "../data";

function ProjectLinks({ project, size }) {
  return (
    <div className="flex gap-4 text-(--lightest-slate)">
      {project.github && (
        <a href={project.github} target="_blank" className="hover:text-(--accent) transition">
          <GithubIcon size={size} />
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" className="hover:text-(--accent) transition">
          <ExternalIcon size={size} />
        </a>
      )}
    </div>
  );
}

function TechList({ tech }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
      {tech.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <SectionHeading number="02" title="Some Things I've Built" />

      {/* Featured projects */}
      <div className="space-y-10">
        {featuredProjects.map((project) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-lg p-8 bg-(--light-navy) border border-transparent hover:border-(--accent)/30 transition"
          >
            <p className="font-mono text-sm text-(--accent) mb-2">Featured Project</p>
            <h3 className="text-2xl font-bold text-(--lightest-slate) mb-4">{project.title}</h3>
            <p className="mb-5 max-w-2xl">{project.description}</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <TechList tech={project.tech} />
              <ProjectLinks project={project} size={22} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Other projects (only shows if there are any) */}
      {otherProjects.length > 0 && (
        <>
          <h3 className="text-center text-2xl font-bold text-(--lightest-slate) mt-24 mb-10">
            Other Noteworthy Projects
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="flex flex-col rounded-lg p-6 bg-(--light-navy)"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="text-(--accent) text-3xl">📁</span>
                  <ProjectLinks project={project} size={18} />
                </div>
                <h4 className="text-lg font-semibold text-(--lightest-slate) mb-2">
                  {project.title}
                </h4>
                <p className="text-sm mb-6 flex-1">{project.description}</p>
                <TechList tech={project.tech} />
              </motion.div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}