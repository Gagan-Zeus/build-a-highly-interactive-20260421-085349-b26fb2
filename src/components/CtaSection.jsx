import { useCallback } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";

/**
 * @typedef {Object} CtaSectionProps
 * @property {() => void} [onPrimaryAction]
 * @property {() => void} [onSecondaryAction]
 */

const metrics = [
  { label: "Latency", value: "12ms" },
  { label: "Daily Decisions", value: "3.8M" },
  { label: "Model Uptime", value: "99.99%" },
];

function AnimatedButton({ children, variant = "primary", onClick }) {
  const isPrimary = variant === "primary";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 340, damping: 24 }}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-2xl px-6 py-3 text-sm font-semibold tracking-wide transition-colors sm:px-8 sm:py-4 sm:text-base ${
        isPrimary
          ? "bg-white text-slate-950 shadow-[0_0_40px_rgba(255,255,255,0.22)]"
          : "border border-white/25 bg-white/5 text-white backdrop-blur-md"
      }`}
    >
      <motion.span
        aria-hidden
        initial={{ opacity: 0.35, scale: 0.65 }}
        whileHover={{ opacity: 0.6, scale: 1.8 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`pointer-events-none absolute inset-0 ${
          isPrimary
            ? "bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.45),transparent_60%)]"
            : "bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.35),transparent_65%)]"
        }`}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

/**
 * @param {CtaSectionProps} props
 */
export default function CtaSection({ onPrimaryAction, onSecondaryAction }) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const glow = useMotionTemplate`radial-gradient(420px circle at ${mouseX}% ${mouseY}%, rgba(34,211,238,0.22), transparent 55%)`;

  const updatePointer = useCallback(
    (event) => {
      if (reduceMotion) return;
      const target = event.currentTarget;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nextX = ((event.clientX - rect.left) / rect.width) * 100;
      const nextY = ((event.clientY - rect.top) / rect.height) * 100;

      mouseX.set(Math.max(0, Math.min(100, nextX)));
      mouseY.set(Math.max(0, Math.min(100, nextY)));
    },
    [mouseX, mouseY, reduceMotion]
  );

  const handlePrimary = useCallback(() => {
    if (typeof onPrimaryAction === "function") {
      onPrimaryAction();
      return;
    }
    window.location.hash = "#waitlist";
  }, [onPrimaryAction]);

  const handleSecondary = useCallback(() => {
    if (typeof onSecondaryAction === "function") {
      onSecondaryAction();
      return;
    }
    window.location.hash = "#demo";
  }, [onSecondaryAction]);

  return (
    <section id="cta" className="relative isolate px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <motion.div
        onMouseMove={updatePointer}
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/12 bg-slate-950/65 p-8 backdrop-blur-2xl sm:p-10 lg:p-14"
      >
        <motion.div
          aria-hidden
          style={{ backgroundImage: glow }}
          className="pointer-events-none absolute inset-0 opacity-90"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(56,189,248,0.12),rgba(168,85,247,0.12),rgba(45,212,191,0.1))]"
        />
        <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[90px]" />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.45 }}
              className="inline-flex w-fit rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-cyan-100"
            >
              Activate the Future
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12, duration: 0.55 }}
              className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Deploy your AI co-pilot stack in minutes and scale intelligence across every workflow.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="max-w-2xl text-sm text-slate-300 sm:text-base"
            >
              Neural-grade automation, adaptive memory, and real-time optimization in one cinematic command center.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="flex flex-col gap-3 pt-2 sm:flex-row"
            >
              <AnimatedButton variant="primary" onClick={handlePrimary}>
                Start Free Simulation
              </AnimatedButton>
              <AnimatedButton variant="secondary" onClick={handleSecondary}>
                Watch Live Demo
              </AnimatedButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18, duration: 0.55 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1"
          >
            {metrics.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <p className="text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}