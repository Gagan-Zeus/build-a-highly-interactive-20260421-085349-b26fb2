import { useMemo } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';

const headlineWords = ['Meet', 'NOVA', '—', 'Your', 'Future', 'AI', 'Companion'];

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.08 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const glowBackground = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.16), rgba(168, 85, 247, 0.08) 35%, transparent 70%)`;

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: (i * 17.3) % 100,
        y: (i * 11.7 + 9) % 100,
        size: 2 + (i % 4),
        delay: (i % 7) * 0.35,
        duration: 4.5 + (i % 5) * 1.1,
      })),
    []
  );

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <section
      id="hero"
      onMouseMove={handlePointerMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_top,#312e81_0%,#020617_45%,#020617_100%)]" />
      <motion.div className="absolute inset-0 -z-20" style={{ background: glowBackground }} />

      <motion.div
        className="absolute -left-32 top-20 -z-20 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 40, -20, 0], y: [0, -20, 30, 0], scale: [1, 1.12, 0.95, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-20 bottom-8 -z-20 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/20 blur-3xl"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -36, 12, 0], y: [0, 20, -16, 0], scale: [1, 0.92, 1.08, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-cyan-200/60"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            animate={prefersReducedMotion ? undefined : { y: [0, -18, 0], opacity: [0.2, 0.95, 0.2] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
          <motion.span
            variants={wordVariants}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-cyan-200 backdrop-blur-xl"
          >
            Neural Intelligence Platform
          </motion.span>

          <motion.h1
            variants={containerVariants}
            className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {headlineWords.map((word, index) => (
              <motion.span key={`${word}-${index}`} variants={wordVariants} className="mr-3 inline-block last:mr-0">
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            variants={wordVariants}
            className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Predict intent, automate routine decisions, and orchestrate your digital world with a cinematic AI
            interface built for tomorrow.
          </motion.p>

          <motion.div variants={wordVariants} className="flex flex-wrap items-center gap-4">
            <motion.a
              href="#features"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_40px_-12px_rgba(56,189,248,0.9)]"
            >
              <span className="relative z-10">Experience NOVA</span>
              <span className="absolute inset-0 -z-0 translate-y-full bg-white/20 transition-transform duration-500 group-hover:translate-y-0" />
            </motion.a>

            <motion.a
              href="#how-it-works"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="rounded-xl border border-white/20 bg-white/5 px-7 py-3 text-sm font-medium text-white backdrop-blur-xl transition-colors hover:bg-white/10"
            >
              Watch Story Flow
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -14, 0], rotate: [0, 0.6, -0.6, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-2xl"
          >
            <div className="rounded-2xl border border-cyan-200/20 bg-slate-900/80 p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-cyan-300">Cognitive Status</span>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs text-emerald-300">Online</span>
              </div>

              <div className="space-y-4">
                {[
                  ['Context Awareness', '98%'],
                  ['Intent Prediction', '95%'],
                  ['Response Latency', '0.08s'],
                ].map(([label, value], idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.55 + idx * 0.12, duration: 0.45 }}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="text-sm text-slate-200">{label}</span>
                    <span className="text-sm font-semibold text-cyan-300">{value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute -bottom-8 left-1/2 h-20 w-[75%] -translate-x-1/2 rounded-full bg-cyan-400/30 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}