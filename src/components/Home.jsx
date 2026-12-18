import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 18,
  });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#f7f8fa" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 0% 0%, rgba(15,118,110,0.10) 0%, transparent 45%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 min-h-screen grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-8 items-start lg:items-center pt-28 pb-14 lg:pt-24 lg:pb-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.16em] uppercase mb-5 font-medium"
            style={{ color: "#0f766e" }}
          >
            Backend Intern · V7 AI Solutions · Bengaluru
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-[clamp(2.75rem,8vw,5.75rem)] leading-[0.92] font-semibold tracking-tight"
            style={{ color: "#111318" }}
          >
            Vinay
            <br />
            Tiramdasu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 max-w-md text-base sm:text-lg leading-relaxed"
            style={{ color: "#5c6570" }}
          >
            Full stack developer who ships clean APIs, solid React UIs, and
            products that hold up under real use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ background: "#0f766e", color: "#ffffff" }}
            >
              See selected work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-2 py-3.5 text-sm font-medium border-b transition-colors"
              style={{ color: "#111318", borderColor: "#111318" }}
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        <div className="[perspective:1200px]">
          <motion.div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            initial={{ opacity: 0, z: -40, rotateY: -12 }}
            animate={{ opacity: 1, z: 0, rotateY: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              border: "1px solid #d7dce2",
              background: "#eef1f4",
            }}
            className="relative w-full aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-[min(78vh,640px)] overflow-hidden will-change-transform shadow-[0_30px_60px_-28px_rgba(17,19,24,0.35)]"
          >
            <motion.img
              src="/profile.png"
              alt="Vinay Tiramdasu"
              className="w-full h-full object-cover object-[center_18%]"
              style={{ transform: "translateZ(28px)" }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
