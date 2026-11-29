
import { GraduationCap, Code2, Target } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "Zindua School graduate",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Building full-stack applications",
  },
  {
    icon: Target,
    title: "Approach",
    description: "Practical problem-solving",
  },
];

function About() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border)] py-24"
    >
      <div className="section-container">
        <p className="section-label mb-5">01 / ABOUT</p>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="section-heading">
              A little about me.
            </h2>
          </div>

          <div>
            <p className="section-description text-base sm:text-lg">
              I'm Anthony, a software developer interested
              in creating digital products that solve
              practical problems.
            </p>

            <p className="section-description mt-5 text-base">
              My journey into software development has
              involved building projects, learning new
              technologies and strengthening my ability
              to turn ideas into working applications.
            </p>

            <p className="section-description mt-5 text-base">
              I enjoy working across the frontend and
              backend, understanding how different parts
              of an application connect, and continuously
              improving the quality of my work.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="border border-[var(--border)] p-6 transition-colors hover:border-[var(--accent)]"
              >
                <Icon
                  size={24}
                  className="text-[var(--accent)]"
                />

                <h3 className="font-heading mt-5 text-base font-medium">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;