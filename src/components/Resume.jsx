import { motion } from "framer-motion";
import { Download } from "lucide-react";

export default function Resume() {
  return (
    <section id="resume" className="section-pad border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-[1.2fr_0.8fr] gap-10 md:gap-16 items-center"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
              Resume
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
              Prefer a one-pager?
            </h2>
            <p className="mt-4 text-[var(--muted)] text-base sm:text-lg max-w-lg leading-relaxed">
              Download a concise PDF with experience, education, and project
              highlights — formatted for recruiters and ATS.
            </p>
          </div>

          <div className="flex md:justify-end">
            <a
              href="/Resume.pdf"
              download
              className="inline-flex items-center gap-3 bg-accent text-white px-7 py-4 text-sm font-medium transition-colors"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
