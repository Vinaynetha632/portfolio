import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", id: "about", label: "About" },
  { href: "#experience", id: "experience", label: "Work" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#resume", id: "resume", label: "Resume" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", ...links.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `pb-0.5 transition-colors border-b ${
      active === id
        ? "text-[var(--ink)] border-[var(--accent)]"
        : "text-[var(--muted)] border-transparent hover:text-[var(--ink)]"
    }`;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--line)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[4.25rem] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="font-display text-base sm:text-lg font-semibold tracking-tight shrink-0"
          style={{ color: "#111318" }}
        >
          Vinay Tiramdasu
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClass(link.id)}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden p-2 -mr-2"
          style={{ color: "#111318" }}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div
          className="md:hidden border-t px-5 pb-6 pt-4 space-y-4"
          style={{
            borderColor: "var(--line)",
            background: "var(--bg)",
          }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-display"
              style={{
                color: active === link.id ? "#0f766e" : "#111318",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
