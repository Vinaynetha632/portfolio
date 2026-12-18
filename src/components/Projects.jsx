import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Full-Stack Chat Application",
    description:
      "Real-time MERN chat with auth, one-to-one messaging, WebSockets, and a backend built for speed and security.",
    image: "/Project1.jpeg",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    demo: "https://chat-application-eight-kappa.vercel.app/",
    github: "https://github.com/Vinaynetha632/Chat-application",
    featured: true,
  },
  {
    title: "Arya Arcade Constructions",
    description:
      "Responsive marketing site for Arya Arcade — services, amenities, and booking flows across devices.",
    image: "/Project2.png",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    demo: "https://arya-arcade.vercel.app/",
    github: "https://github.com/Vinaynetha632/Arya-Arcade",
  },
  {
    title: "Ping Pong Game",
    description:
      "Browser ping pong with real-time rendering, game logic, and responsive keyboard controls.",
    image: "/Project3.png",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    demo: "https://vinaynetha632.github.io/ping-pong-game/",
    github: "https://github.com/Vinaynetha632/ping-pong-game",
  },
];

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section
      id="projects"
      className="section-pad bg-deep border-t border-line"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 sm:mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.2em] uppercase text-muted mb-3">
              Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-ink">
              Selected work
            </h2>
          </div>
          <p className="text-muted max-w-sm text-sm sm:text-base">
            A few builds that show how I think about product, APIs, and the
            details users actually notice.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 sm:mb-20 [perspective:1100px]"
        >
          <motion.a
            href={featured.demo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              rotateY: -6,
              rotateX: 3,
              z: 24,
              transition: { type: "spring", stiffness: 220, damping: 18 },
            }}
            className="group relative overflow-hidden bg-surface aspect-[16/11] border border-line will-change-transform shadow-[0_24px_50px_-30px_rgba(17,19,24,0.4)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </motion.a>

          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-accent mb-3">
              Featured
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              {featured.title}
            </h3>
            <p className="mt-4 text-muted leading-relaxed">
              {featured.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {featured.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 border border-line bg-surface text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-5">
              <a
                href={featured.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-[var(--ink)] pb-0.5 hover:text-accent hover:border-[var(--accent)] transition-colors"
              >
                Live demo <ArrowUpRight size={16} />
              </a>
              <a
                href={featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
              >
                <Github size={16} /> Code
              </a>
            </div>
          </div>
        </motion.article>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 [perspective:1000px]">
          {rest.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{
                y: -8,
                rotateY: i % 2 === 0 ? -4 : 4,
                transition: { type: "spring", stiffness: 240, damping: 18 },
              }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden bg-surface border border-line aspect-[16/10] mb-5 shadow-[0_18px_40px_-28px_rgba(17,19,24,0.35)]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </a>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                {project.title}
              </h3>
              <p className="mt-3 text-muted text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 border border-line bg-surface text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-5">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink border-b border-line pb-0.5 hover:border-[var(--accent)] hover:text-accent transition-colors"
                >
                  Demo <ArrowUpRight size={14} />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted hover:text-ink transition-colors"
                >
                  GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
