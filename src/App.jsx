import { Component, Suspense, lazy } from "react";
import { motion } from "framer-motion";

const HeroSection = lazy(() => import("./components/HeroSection"));
const ScrollStorySection = lazy(() => import("./components/ScrollStorySection"));
const FeaturesSection = lazy(() => import("./components/FeaturesSection"));
const TimelineShowcaseSection = lazy(() =>
  import("./components/TimelineShowcaseSection")
);
const CtaSection = lazy(() => import("./components/CtaSection"));

const reveal = {
  initial: { opacity: 0, y: 36, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.2 },
};

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("App render failure:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-slate-950 px-6 text-slate-200">
          <div className="max-w-lg rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl">
            <h1 className="text-2xl font-semibold">Something went wrong</h1>
            <p className="mt-3 text-sm text-slate-300">
              The landing page could not load. Refresh to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-cyan-400 px-6 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Reload
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

function SectionLoader() {
  return (
    <div className="grid min-h-[40vh] place-items-center">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
    </div>
  );
}

function AmbientBackdrop() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.16),transparent_35%),radial-gradient(circle_at_80%_15%,rgba(168,85,247,0.14),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.16),transparent_40%),#020617]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_0%,rgba(2,6,23,0.2)_35%,rgba(2,6,23,0.95)_100%)]" />
    </>
  );
}

function App() {
  return (
    <AppErrorBoundary>
      <main className="relative overflow-x-clip text-slate-100 selection:bg-cyan-400/30">
        <AmbientBackdrop />

        <Suspense fallback={<SectionLoader />}>
          <HeroSection />

          <motion.section id="story" {...reveal} className="relative z-10">
            <ScrollStorySection />
          </motion.section>

          <motion.section id="features" {...reveal} className="relative z-10">
            <FeaturesSection />
          </motion.section>

          <motion.section id="timeline" {...reveal} className="relative z-10">
            <TimelineShowcaseSection />
          </motion.section>

          <motion.section id="cta" {...reveal} className="relative z-10 pb-10">
            <CtaSection />
          </motion.section>
        </Suspense>
      </main>
    </AppErrorBoundary>
  );
}

export default App;