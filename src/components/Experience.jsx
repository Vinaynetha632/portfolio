import { motion } from "framer-motion";

const experiences = [
  {
    status: "Now",
    title: "Backend Developer Intern",
    company: "V7 AI Solutions",
    date: "Oct 2026 — Present",
    location: "Bengaluru",
    contributions: [
      "Contributing to backend application development using Node.js, TypeScript, and NestJS.",
      "Developing REST APIs, database entities, and application business logic.",
      "Working with PostgreSQL and TypeORM for database operations and entity relationships.",
      "Implementing CSV data ingestion workflows and working with BullMQ queues and background workers.",
      "Using Docker and Docker Compose to manage services; debugging backend issues in development.",
    ],
    techStack: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "BullMQ",
      "Docker",
      "REST APIs",
    ],
  },
  {
    status: "Previous",
    title: "Software Developer Intern",
    company: "ProgMaster Pvt. Ltd.",
    date: "Jan 2026 — Apr 2026",
    location: "Remote",
    contributions: [
      "Developed responsive web application interfaces using React.js, JavaScript, HTML5, and CSS3.",
      "Built and integrated REST APIs using Node.js and Express.js.",
      "Worked with MongoDB and MySQL databases for application data.",
      "Integrated frontend and backend features, debugged issues, and used Git and GitHub for version control.",
    ],
    techStack: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Git",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-pad bg-deep border-t border-[var(--line)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 sm:mb-16 max-w-xl">
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            Where I’ve been building
          </h2>
        </div>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-[220px_1fr] gap-6 lg:gap-10 py-10 sm:py-12 border-t border-[var(--line)] first:border-t-0 first:pt-0"
            >
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-accent mb-3">
                  {exp.status}
                </p>
                <p className="font-medium text-[var(--ink)]">{exp.date}</p>
                <p className="text-sm text-[var(--muted)] mt-1">{exp.location}</p>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-lg text-[var(--muted)]">{exp.company}</p>

                <ul className="mt-7 space-y-3 text-[var(--muted)] leading-relaxed">
                  {exp.contributions.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs sm:text-sm px-3 py-1.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
