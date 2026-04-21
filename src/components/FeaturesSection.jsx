import React, { useMemo } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

const BrainIcon = ({ className = "h-6 w-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 4.5a3.5 3.5 0 0 0-3.5 3.5v.5A2.5 2.5 0 0 0 3 11v2a2.5 2.5 0 0 0 2.5 2.5V16A3.5 3.5 0 0 0 9 19.5h1.5V4.5H9Zm6 0h-1.5v15H15a3.5 3.5 0 0 0 3.5-3.5v-.5A2.5 2.5 0 0 0 21 13v-2a2.5 2.5 0 0 0-2.5-2.5V8A3.5 3.5 0 0 0 15 4.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M10.5 8.5h3M10.5 12h3M10.5 15.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const OrbitIcon = ({ className = "h-6 w-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="12" cy="12" rx="9" ry="4.5" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const ShieldIcon = ({ className = "h-6 w-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 3.5 5 6.5V12c0 4.7 2.8 7.7 7 8.8 4.2-1.1 7-4.1 7-8.8V6.5l-7-3Z" stroke="currentColor" strokeWidth="1.5" />
    <path d="m9.2 11.8 1.8 1.9 3.8-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DEFAULT_FEATURES = [
  {
    id: "adaptive-intelligence",
    title: "Adaptive Intelligence Core",
    description:
      "Learns behavior patterns in real time and predicts actions before you ask, delivering a seamless human-AI flow.",
    accent: "#7C4DFF",
    Icon: BrainIcon,
  },
  {
    id: "neural-orchestration",
    title: "Neural Orchestration Mesh",
    description:
      "Distributes workloads across edge and local devices for ultra-low latency experiences with cinematic responsiveness.",
    accent: "#00E5FF",
    Icon: OrbitIcon,
  },
  {
    id: "zero-trust-privacy",
    title: "Zero-Trust Privacy Layer",
    description:
      "On-device encryption and permission-aware execution protect every interaction without sacrificing speed or UX polish.",
    accent: "#6EE7B7",
    Icon: ShieldIcon,
  },
];

function sanitizeFeatures(features) {
  if (!Array.isArray(features)) return DEFAULT_FEATURES;

  const cleaned = features
    .map((item, index) => {
      if (!item || typeof item !== "object") return null;

      const title = typeof item.title === "string" ? item.title.trim() : "";
      const description = typeof item.description === "string" ? item.description.trim() : "";
      if (!title || !description) return null;

      return {
        id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : `feature-${index + 1}`,
        title,
        description,
        accent: typeof item.accent === "string" && item.accent.trim() ? item.accent.trim() : "#7C4DFF",
        Icon: typeof item.Icon === "function" ? item.Icon : BrainIcon,
      };
    })
    .filter(Boolean);

  return cleaned.length > 0 ? cleaned : DEFAULT_FEATURES;
}

function FeatureCard({ feature, index }) {
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const glowX = useMotionValue(160);
  const glowY = useMotionValue(120);

  const rotateX = useSpring(rotateXValue, { stiffness: 240, damping: 22, mass: 0.7 });
  const rotateY = useSpring(rotateYValue, { stiffness: 240, damping: 22, mass: 0.7 });

  const glowBackground = useMotionTemplate`radial-gradient(280px circle at ${glowX}px ${glowY}px, ${feature.accent}44, transparent 65%)`;

  const onMouseMove = (event) => {
    const bounds = event.currentTarget?.getBoundingClientRect?.();
    if (!bounds || bounds.width <= 0 || bounds.height <= 0) return;

    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    glowX.set(x);
    glowY.set(y);

    const normalizedX = x / bounds.width - 0.5;
    const normalizedY = y / bounds.height - 0.5;

    rotateYValue.set(normalizedX * 14);
    rotateXValue.set(-normalizedY * 14);
  };

  const onMouseLeave = () => {
    rotateXValue.set(0);
    rotateYValue.set(0);
  };

  const Icon = feature.Icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.35 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl sm:p-8"
    >
      <motion.div
        aria-hidden="true"
        style={{ backgroundImage: glowBackground }}
        className="pointer-events-none absolute inset-0 rounded-3xl"
      />
      <div className="relative z-10">
        <motion.div
          whileHover={{ scale: 1.08, rotate: 4 }}
          transition={{ type: "spring", stiffness: 320, damping: 16 }}
          className="mb-5 inline-flex rounded-2xl border border-white/20 bg-black/20 p-3 text-white"
          style={{ boxShadow: `0 0 30px ${feature.accent}33` }}
        >
          <Icon />
        </motion.div>

        <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{feature.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{feature.description}</p>

        <motion.div
          aria-hidden="true"
          className="mt-6 h-px w-full rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${feature.accent}, transparent)`,
          }}
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.article>
  );
}

export default function FeaturesSection({ features }) {
  const safeFeatures = useMemo(() => sanitizeFeatures(features), [features]);

  return (
    <section id="features" className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
      >
        <p className="mb-4 inline-block rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
          Core Capabilities
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Designed to Feel Like Tomorrow, Built to Perform Today
        </h2>
        <p className="mt-4 text-sm text-zinc-300 sm:text-base">
          Every module is engineered for immersive interaction, responsive motion, and precise real-time intelligence.
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {safeFeatures.map((feature, index) => (
          <FeatureCard key={feature.id} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}