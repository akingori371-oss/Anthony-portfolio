
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    name: "Urban Nest",
    category: "Full-stack web application",
    description:
      "A property booking platform that connects users with available apartments and supports booking management and manager approval workflows.",
    technologies: ["React", "Django", "DRF", "PostgreSQL"],
    github: "https://github.com/akingori371-oss/Urban-nest",
    live: null,
  },
  {
    number: "02",
    name: "Karia Medical",
    category: "Healthcare web application",
    description:
      "A healthcare-focused web application built to provide a digital interface for accessing medical services.",
    technologies: ["React", "JavaScript", "CSS"],
    github: null,
    live: "https://karia-lovat.vercel.app",
  },
  {
    number: "03",
    name: "Project Hub",
    category: "Developer project",
    description:
      "A personal development project built to organise and present software projects and development work.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/akingori371-oss/project-hub",
    live: "https://project-hub.akingori371.workers.dev/frontend",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[var(--border)] py-24"
    >
      <div className="section-container">
        <p className="section-label mb-5">03 / PROJECTS</p>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-heading">
              Selected work.
            </h2>

            <p className="section-description mt-5 max-w-xl">
              A selection of applications and projects
              I've worked on.
            </p>
          </div>

          <a
            href="https://github.com/akingori371-oss"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[var(--accent)] hover:underline"
          >
            More on GitHub
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="mt-14 grid gap-5">
          {projects.map((project) => (
            <article
              key={project.number}
              className="grid gap-6 border border-[var(--border)] p-6 transition-colors hover:border-[var(--accent)] sm:grid-cols-[80px_1fr_auto] sm:items-start sm:p-8"
            >
              <span className="font-heading text-sm text-[var(--accent)]">
                / {project.number}
              </span>

              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
                  {project.category}
                </p>

                <h3 className="font-heading mt-3 text-xl font-semibold">
                  {project.name}
                </h3>

                <p className="section-description mt-4 max-w-2xl text-sm">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 sm:justify-end">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub repository for ${project.name}`}
                    className="text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    <FaGithub size={20} />
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Live website for ${project.name}`}
                    className="text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;