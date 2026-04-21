import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

const DEFAULT_STORY_STEPS = [
  {
    id: "sense",
    eyebrow: "Phase 01",
    title: "Sense the Environment",
    description:
      "NOVA continuously maps context from your calendar, devices, and active workflows to understand intent before commands are spoken.",
    metric: "24/7 Context Mapping",
    accent: "from-cyan-400/80 via-sky-400/60 to-indigo-400/60",
  },
  {
    id: "predict",
    eyebrow: "Phase 02",
    title: "Predict Next Actions",
    description:
      "A neural forecasting layer scores likely outcomes in milliseconds, surfacing the best action path while reducing decision fatigue.",
    metric: "12ms Prediction Latency",
    accent: "from-violet-400/80 via-fuchsia-400/70 to-pink-400/60",
  },
  {
    id: "orchestrate",
    eyebrow: "Phase 03",
    title: "Orchestrate Across Devices",
    description:
      "Tasks are distributed between local and edge compute to keep interactions fluid, private, and cinematic on every screen.",
    metric: "3.8M Daily Actions",
    accent: "from-emerald-400/80 via-teal-400/70 to-cyan-400/70",
  },
  {
    id: "evolve",
    eyebrow: "Phase 04",
    title: "Evolve With Every Interaction",
    description:
      "Behavioral signals refine the model in real time, making each session smarter, more adaptive, and uniquely tuned to you.",
    metric: "99.99% Adaptive Uptime",
    accent: "from-indigo-400/80 via-blue-400/70 to-cyan-400/70",
  },
];

const sectionReveal = {
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

/**
 * @typedef {Object} StoryStep
 * @property {string} id
 * @property {string} eyebrow
 * @property {string} title
 * @property {string} description
 * @property {string} metric
 * @property {string} accent
 */

function sanitizeStorySteps(storySteps) {
  if (!Array.isArray(storySteps)) return DEFAULT_STORY_STEPS;

  const cleaned = storySteps
    .map((step, index) => {
      if (!step || typeof step !== "object") return null;

      const title = typeof step.title === "string" ? step.title.trim() : "";
      const description =
        typeof step.description === "string" ? step.description.trim() : "";

      if (!title || !description) return null;

      return {
        id:
          typeof step.id === "string" && step.id.trim()
            ? step.id.trim()
            : `story-step-${index + 1}`,
        eyebrow:
          typeof step.eyebrow === "string" && step.eyebrow.trim()
            ? step.eyebrow.trim()
            : `Phase ${String(index + 1).padStart(2, "0")}`,
        title,
        description,
        metric:
          typeof step.metric === "string" && step.metric.trim()
            ? step.metric.trim()
            : "Live Neural Sync",
        accent:
          typeof step.accent === "string" && step.accent.trim()
            ? step.accent.trim()
            : "from-cyan-400/80 via-indigo-400/70 to-fuchsia-400/70",
      };
    })
    .filter(Boolean);

  return cleaned.length > 0 ? cleaned : DEFAULT_STORY_STEPS;
}

function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * @param {{ step: StoryStep; index: number; activeIndex: number }} props
 */
function StoryTrackItem({ step, index, activeIndex }) {
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [64, -64]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.25, 1, 1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.97]);

  const isActive = index === activeIndex;

  return (
    <article ref={itemRef} className="relative min-h-[65vh] py-10 sm:min-h-[70vh]">
      <motion.div
        style={{ y, opacity, scale }}
        className={`group relative overflow-hidden rounded-3xl border p-6 backdrop-blur-2xl sm:p-8 lg:p-10 ${
          isActive
            ? "border-cyan-300/35 bg-slate-900/55 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.55)]"
            : "border-white/10 bg-slate-900/35"
        }`}
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${step.accent} opacity-25 transition-opacity duration-500 group-hover:opacity-35`}
        />
        <div className="pointer-events-none absolute -right-14 top-8 h-36 w-36 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-200/90">{step.eyebrow}</p>
          <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">{step.title}</h3>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/95 sm:text-base">
            {step.description}
          </p>
          <div className="mt-7 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-100">
            {step.metric}
          </div>
        </div>
      </motion.div>
    </article>
  );
}

/**
 * @param {{ storySteps?: StoryStep[] }} props
 */
export default function ScrollStorySection({ storySteps }) {
  const safeSteps = useMemo(() => sanitizeStorySteps(storySteps), [storySteps]);
  const sectionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const timelineFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const orbY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = clamp(
      Math.round(latest * (safeSteps.length - 1)),
      0,
      safeSteps.length - 1
    );
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  const activeStep = safeSteps[activeIndex] ?? safeSteps[0];

  return (
    <section id="how-it-works" ref={sectionRef} className="section-shell relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: orbY }}
          className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [28, -28]) }}
          className="absolute right-[-7rem] top-[20%] h-80 w-80 rounded-full bg-fuchsia-400/20 blur-[140px]"
        />
      </div>

      <motion.div {...sectionReveal} className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-100">
          Scroll Story Engine
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          A Cinematic Journey Through the NOVA Intelligence Loop
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
          Scroll to move through each stage. The narrative and visuals evolve as NOVA senses, predicts, orchestrates,
          and adapts in real time.
        </p>
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-12">
        <motion.aside {...sectionReveal} className="story-sticky hidden lg:block">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-6">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Live Story Progress</p>
              <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs text-cyan-100">
                {String(activeIndex + 1).padStart(2, "0")} / {String(safeSteps.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mb-6 grid grid-cols-[10px_1fr] gap-4">
              <div className="relative mt-1 h-full w-[2px] rounded-full bg-white/10">
                <motion.div
                  aria-hidden
                  style={{ height: timelineFill }}
                  className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-300 via-indigo-300 to-fuchsia-300"
                />
              </div>

              <div className="space-y-4">
                {safeSteps.map((step, index) => {
                  const isCurrent = index === activeIndex;
                  return (
                    <div key={step.id} className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 rounded-full transition ${
                          isCurrent ? "bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.95)]" : "bg-white/25"
                        }`}
                      />
                      <div>
                        <p className={`text-xs uppercase tracking-[0.18em] ${isCurrent ? "text-cyan-100" : "text-slate-400"}`}>
                          {step.eyebrow}
                        </p>
                        <p className={`mt-1 text-sm ${isCurrent ? "text-white" : "text-slate-300/85"}`}>{step.title}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-white/10 bg-slate-900/65 p-4"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">{activeStep.eyebrow}</p>
                <p className="mt-2 text-sm text-slate-200">{activeStep.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.aside>

        <div className="relative">
          {safeSteps.map((step, index) => (
            <StoryTrackItem key={step.id} step={step} index={index} activeIndex={activeIndex} />
          ))}
        </div>
      </div>
    </section>
  );
}