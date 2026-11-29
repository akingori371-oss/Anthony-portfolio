
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] py-24"
    >
      <div className="section-container">
        <p className="section-label mb-5">04 / CONTACT</p>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-heading max-w-lg">
              Have a project or opportunity in mind?
            </h2>

            <p className="section-description mt-6 max-w-lg">
              I'm interested in connecting with developers,
              teams and organisations working on meaningful
              digital products.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-5">
            <a
              href="https://www.linkedin.com/in/anthonykingori/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border-b border-[var(--border)] py-5 transition-colors hover:text-[var(--accent)]"
            >
              <span className="flex items-center gap-4">
                <FaLinkedin size={22} />
                <span>Connect on LinkedIn</span>
              </span>

              <ArrowUpRight size={20} />
            </a>

            <a
              href="https://github.com/akingori371-oss"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border-b border-[var(--border)] py-5 transition-colors hover:text-[var(--accent)]"
            >
              <span className="flex items-center gap-4">
                <FaGithub size={22} />
                <span>Explore my GitHub</span>
              </span>

              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;