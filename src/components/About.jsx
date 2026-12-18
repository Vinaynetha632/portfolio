import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            About
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            Engineer by training.
            <br />
            Builder by habit.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          viewport={{ once: true }}
          className="space-y-5 text-[var(--muted)] text-base sm:text-lg leading-relaxed"
        >
          <p>
            I’m an ECE graduate based in Hyderabad, currently a{" "}
            <span className="text-[var(--ink)] font-medium">
              Backend Developer Intern at V7 AI Solutions
            </span>{" "}
            in Bengaluru. Before that, I spent a focused stretch as a Software
            Developer Intern at Progmaster, shipping full-stack features end to
            end.
          </p>
          <p>
            I care about clear APIs, readable React, and code that another
            engineer can pick up without guessing. Most days I’m somewhere
            between NestJS, TypeScript, PostgreSQL, and making the frontend feel
            effortless.
          </p>
          <p>
            Looking for a full-time role where I can own problems, learn from
            strong teammates, and ship work that matters.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 sm:mt-20 grid sm:grid-cols-3 gap-8 sm:gap-6 border-t border-[var(--line)] pt-10">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[var(--muted)] mb-3">
            Education
          </p>
          <p className="font-display text-lg font-medium text-[var(--ink)]">
            B.Tech — ECE
          </p>
          <p className="text-[var(--muted)] mt-1">Mahatma Gandhi University</p>
          <p className="text-sm text-[var(--muted)] mt-1">CGPA 7.0 · 2021–2025</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[var(--muted)] mb-3">
            Earlier
          </p>
          <p className="font-display text-lg font-medium text-[var(--ink)]">
            Intermediate
          </p>
          <p className="text-[var(--muted)] mt-1">Prathibha Junior College</p>
          <p className="text-sm text-[var(--muted)] mt-1">CGPA 6.5 · 2019–2021</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[var(--muted)] mb-3">
            Based in
          </p>
          <p className="font-display text-lg font-medium text-[var(--ink)]">
            Hyderabad, India
          </p>
          <p className="text-[var(--muted)] mt-1">
            Open to relocate · Actively seeking full-time
          </p>
        </div>
      </div>
    </section>
  );
}
