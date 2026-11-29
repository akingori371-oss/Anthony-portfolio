
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <a
            href="#home"
            className="font-heading text-lg font-bold"
          >
            AKK<span className="text-[var(--accent)]">.</span>
          </a>

          <p className="mt-2 text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} Anthony Kingori Kiarie.
            All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/akingori371-oss"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] hover:text-[var(--accent)]"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/anthonykingori/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] hover:text-[var(--accent)]"
          >
            <FaLinkedin size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border)] hover:border-[var(--accent)]"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;