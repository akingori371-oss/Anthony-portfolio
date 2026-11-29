
import {
  Code2,
  Palette,
  Braces,
  Database,
  GitBranch,
  Server,
  Wind,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: Code2 },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "React", icon: Code2 },
      { name: "Tailwind CSS", icon: Wind },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Python", icon: Code2 },
      { name: "Django", icon: Server },
      { name: "REST APIs", icon: Database },
      { name: "PostgreSQL", icon: Database },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: FaGithub },
      { name: "Vite", icon: Code2 },
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--border)] py-24"
    >
      <div className="section-container">
        <p className="section-label mb-5">02 / SKILLS</p>

        <h2 className="section-heading">
          Technologies I work with.
        </h2>

        <p className="section-description mt-5 max-w-xl">
          Tools and technologies I use to develop,
          build and maintain digital applications.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-heading mb-6 border-b border-[var(--border)] pb-4 text-sm font-semibold">
                {group.title}
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="flex min-h-24 flex-col justify-between border border-[var(--border)] p-4 transition-colors hover:border-[var(--accent)]"
                    >
                      <Icon
                        size={21}
                        className="text-[var(--accent)]"
                      />

                      <span className="text-sm font-medium">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
