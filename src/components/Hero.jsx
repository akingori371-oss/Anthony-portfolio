

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="section-container grid min-h-[calc(90vh-76px)] items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <p className="section-label mb-7">
          SOFTWARE ENGINEER
        </p>

        <h1 className="font-heading text-4xl font-medium leading-[1.3] tracking-[-0.08em] sm:text-5xl lg:text-6xl">
          Building digital
          <br />
          experiences with
          <br />
          <span className="text-[var(--accent)]">
            purpose.
          </span>
        </h1>

        <p className="section-description mt-7 max-w-xl text-base sm:text-lg">
          I'm Anthony Kingori Kiarie, a software developer
          and Zindua graduate passionate about building
          practical, well-designed digital solutions.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="primary-button text-sm">
            Explore my work
            <ArrowUpRight size={17} />
          </a>

          <a href="#contact" className="secondary-button text-sm">
            Get in touch
          </a>
        </div>

        <div className="mt-12 flex items-center gap-5">
          <a
            href="https://github.com/akingori371-oss"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <FaGithub size={21} />
          </a>

          <a
            href="https://www.linkedin.com/in/anthonykingori/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <FaLinkedin size={21} />
          </a>
        </div>
      </div>

      <div className="relative flex min-h-[340px] items-center justify-center lg:min-h-[440px]">
        <div className="absolute h-64 w-64 rounded-full border border-[var(--border)] sm:h-80 sm:w-80" />

        <div className="absolute h-52 w-52 rounded-full border border-[var(--border)] sm:h-64 sm:w-64" />

        <div className="relative flex h-40 w-40 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:h-48 sm:w-48">
          <Code2
            size={85}
            strokeWidth={1}
            className="text-[var(--accent)]"
          />
        </div>

        <div className="absolute bottom-4 right-0 font-heading text-xs tracking-widest text-[var(--muted)]">
          DESIGN / DEVELOP / BUILD
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[var(--muted)] lg:block"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}

export default Hero;
