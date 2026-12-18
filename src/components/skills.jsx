import { motion } from "framer-motion";

const groups = [
  {
    label: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "Vite"],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 sm:mb-16 max-w-xl">
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            The stack I work with
          </h2>
          <p className="mt-4 text-[var(--muted)] text-base sm:text-lg">
            Languages, frameworks, and databases from my internship and project
            work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 [perspective:1000px]">
          {groups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{
                y: -6,
                rotateY: -4,
                rotateX: 3,
                transition: { type: "spring", stiffness: 260, damping: 18 },
              }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              viewport={{ once: true }}
              className="border border-[var(--line)] bg-[var(--surface)] p-6 origin-center will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <h3 className="font-display text-xl font-semibold mb-5 pb-3 border-b border-[var(--line)]">
                {group.label}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[var(--muted)] flex items-baseline gap-3"
                  >
                    <span className="text-accent text-xs">▸</span>
                    <span className="text-[var(--ink)]">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
