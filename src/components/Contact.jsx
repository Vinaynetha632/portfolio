import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_sj8ufni",
        "template_z9w1zh4",
        form.current,
        "hCz-5eUqr4eRZq1Gs",
      )
      .then(
        () => {
          setStatus("sent");
          form.current.reset();
        },
        () => {
          setStatus("error");
        },
      );
  };

  return (
    <section
      id="contact"
      className="section-pad bg-[var(--bg-deep)] border-t border-[var(--line)]"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            Let’s talk about the next role.
          </h2>
          <p className="mt-5 text-[var(--muted)] text-base sm:text-lg leading-relaxed max-w-md">
            Open to full-time opportunities on product and engineering teams.
            Say hello — I read every message.
          </p>

          <div className="mt-10 space-y-5 text-sm sm:text-base">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[var(--muted)] mb-1">
                Email
              </p>
              <a
                href="mailto:tiramdasuvinay123@gmail.com"
                className="text-[var(--ink)] border-b border-[var(--line)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                tiramdasuvinay123@gmail.com
              </a>
            </div>
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[var(--muted)] mb-1">
                Location
              </p>
              <p className="text-[var(--ink)]">Hyderabad, India</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs tracking-[0.14em] uppercase text-[var(--muted)]">
                Name
              </span>
              <input
                type="text"
                name="user_name"
                required
                className="mt-2 w-full bg-[var(--surface)] border border-[var(--line)] px-4 py-3 text-[var(--ink)] outline-none focus:border-[var(--ink)] transition-colors"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-xs tracking-[0.14em] uppercase text-[var(--muted)]">
                Email
              </span>
              <input
                type="email"
                name="user_email"
                required
                className="mt-2 w-full bg-[var(--surface)] border border-[var(--line)] px-4 py-3 text-[var(--ink)] outline-none focus:border-[var(--ink)] transition-colors"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs tracking-[0.14em] uppercase text-[var(--muted)]">
              Subject
            </span>
            <input
              type="text"
              name="subject"
              required
              className="mt-2 w-full bg-[var(--surface)] border border-[var(--line)] px-4 py-3 text-[var(--ink)] outline-none focus:border-[var(--ink)] transition-colors"
              placeholder="Role / opportunity"
            />
          </label>

          <label className="block">
            <span className="text-xs tracking-[0.14em] uppercase text-[var(--muted)]">
              Message
            </span>
            <textarea
              name="message"
              rows="5"
              required
              className="mt-2 w-full bg-[var(--surface)] border border-[var(--line)] px-4 py-3 text-[var(--ink)] outline-none focus:border-[var(--ink)] transition-colors resize-y min-h-[140px]"
              placeholder="A short note is enough."
            />
          </label>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-accent disabled:opacity-60 text-white px-7 py-3.5 text-sm font-medium transition-colors"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "sent" && (
              <p className="text-sm text-[var(--success)]">Sent — thank you.</p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-600">
                Something went wrong. Try again or email me directly.
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
