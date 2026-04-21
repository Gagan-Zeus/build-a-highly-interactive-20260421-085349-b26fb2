import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const TIMELINE_STEPS = [
  {
    title: "Signal Capture",
    description:
      "Neural sensors map intent in real time and stream ultra-low-latency signals into the onboard AI core.",
    phase: "01",
  },
  {
    title: "Cognitive Fusion",
    description:
      "Multimodal models fuse voice, gesture, and environment context to predict your next action before input.",
    phase: "02",
  },
  {
    title: "Adaptive Rendering",
    description:
      "The interface re-composes instantly with spatial overlays, personalized prompts, and ambient intelligence.",
    phase: "03",
  },
  {
    title: "Autonomous Assist",
    description:
      "Tasks execute proactively with safety rails, transparent reasoning, and one-touch user override.",
    phase: "04",
  },
];

const SHOWCASE_SLIDES = [
  {
    title: "Orbit HUD",
    subtitle: "Spatial command center with contextual overlays",
    chips: ["Latency 12ms", "Neural Sync 98.7%", "Energy Adaptive"],
    accent: "from-cyan-400/60 via-blue-500/50 to-violet-500/60",
  },
  {
    title: "Pulse Lens",
    subtitle: "Predictive assistant with live world understanding",
    chips: ["Scene Parsing", "Intent Forecast", "Offline Mode"],
    accent: "from-fuchsia-400/60 via-purple-500/50 to-indigo-500/60",
  },
  {
    title: "Nexus Core",
    subtitle: "On-device intelligence for private autonomous workflows",
    chips: ["Local Inference", "Encrypted Memory", "Zero Cloud Required"],
    accent: "from-emerald-400/60 via-teal-500/50 to-cyan-500/60",
  },
];

const wrapIndex = (index, length) => {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
};

function MockupFrame({ slide }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-950/80 p-5 shadow-[0_24px_80px_-30px_rgba(56,189,248,0.55)] backdrop-blur-xl">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${slide.accent} opacity-25`}
      />
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/80">
            {slide.title}
          </p>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium text-white/80">
            Live
          </span>
        </div>
        <div className="rounded-2xl border border-white/15 bg-black/35 p-4">
          <p className="text-sm text-white/85">{slide.subtitle}</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {slide.chips.map((chip) => (
              <div
                key={chip}
                className="rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-center text-[10px] text-white/75"
              >
                {chip}
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-8 gap-1">
          {Array.from({ length: 32 }).map((_, i) => (
            <motion.div
              key={`${slide.title}-${i}`}
              className="h-4 rounded bg-white/15"
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (i % 8) * 0.08,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TimelineShowcaseSection() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = SHOWCASE_SLIDES.length;
  const safeSlideIndex = useMemo(
    () => wrapIndex(activeSlide, slideCount),
    [activeSlide, slideCount]
  );

  useEffect(() => {
    if (slideCount === 0) return;
    if (activeSlide !== safeSlideIndex) setActiveSlide(safeSlideIndex);
  }, [activeSlide, safeSlideIndex, slideCount]);

  useEffect(() => {
    if (slideCount <= 1 || isPaused) return undefined;

    const id = window.setInterval(() => {
      setActiveSlide((prev) => wrapIndex(prev + 1, slideCount));
    }, 4200);

    return () => window.clearInterval(id);
  }, [isPaused, slideCount]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 15%"],
  });

  const timelineScaleY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1]),
    { stiffness: 140, damping: 28, mass: 0.35 }
  );

  const orbY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const orbX = useTransform(scrollYProgress, [0, 1], [-40, 50]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 20,
  });

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    mouseX.set(Math.max(-0.5, Math.min(0.5, x)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, y)));
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="timeline-showcase"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-24 sm:px-8 lg:px-12"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
        style={{ y: orbY, x: orbX }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"
        style={{ y: useTransform(scrollYProgress, [0, 1], [-60, 80]) }}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-cyan-200/80">
            How It Works
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            A cinematic intelligence pipeline from intent to action.
          </h2>
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative pl-10">
            <div className="absolute left-0 top-0 h-full w-px bg-white/10" />
            <motion.div
              className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-300 via-blue-400 to-fuchsia-400"
              style={{ scaleY: timelineScaleY }}
            />

            <div className="space-y-14">
              {TIMELINE_STEPS.map((step, index) => (
                <motion.article
                  key={step.phase}
                  className="relative"
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  onViewportEnter={() => setActiveStep(index)}
                  viewport={{ amount: 0.5 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  <motion.span
                    className={`absolute -left-[44px] top-1 h-4 w-4 rounded-full border ${
                      activeStep >= index
                        ? "border-cyan-200 bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.8)]"
                        : "border-white/30 bg-slate-900"
                    }`}
                    animate={{ scale: activeStep === index ? [1, 1.25, 1] : 1 }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                  <p className="mb-2 text-xs tracking-[0.18em] text-cyan-200/75">
                    PHASE {step.phase}
                  </p>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                    {step.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            {slideCount === 0 ? (
              <div className="rounded-3xl border border-red-300/30 bg-red-950/20 p-6 text-sm text-red-200">
                Showcase slides are unavailable.
              </div>
            ) : (
              <motion.div
                className="relative [perspective:1200px]"
                style={{ rotateX, rotateY }}
                onMouseMove={handlePointerMove}
                onMouseLeave={resetTilt}
                onMouseEnter={() => setIsPaused(true)}
                onMouseDown={() => setIsPaused(true)}
                onMouseUp={() => setIsPaused(false)}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={SHOWCASE_SLIDES[safeSlideIndex].title}
                      initial={{ opacity: 0, y: 22, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.98 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                    >
                      <MockupFrame slide={SHOWCASE_SLIDES[safeSlideIndex]} />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => wrapIndex(prev - 1, slideCount))
                    }
                    onMouseEnter={() => setIsPaused(true)}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 transition hover:border-cyan-300/50 hover:bg-cyan-400/10"
                  >
                    Prev
                  </button>

                  <div className="flex items-center gap-2">
                    {SHOWCASE_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.title}
                        type="button"
                        aria-label={`Go to ${slide.title}`}
                        onClick={() => setActiveSlide(idx)}
                        onMouseEnter={() => setIsPaused(true)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === safeSlideIndex
                            ? "w-8 bg-cyan-300"
                            : "w-2.5 bg-white/35 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => wrapIndex(prev + 1, slideCount))
                    }
                    onMouseEnter={() => setIsPaused(true)}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 transition hover:border-cyan-300/50 hover:bg-cyan-400/10"
                  >
                    Next
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}