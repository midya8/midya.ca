import { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { EducationPlanets } from "./components/EducationPlanets";
import { ExperienceOrbit } from "./components/ExperienceOrbit";
import { GitHubProjects } from "./components/GitHubProjects";
import { Hero } from "./components/Hero";
import { InterestsSignals } from "./components/InterestsSignals";
import { Navigation } from "./components/Navigation";

const GalaxyBackground = lazy(() =>
  import("./components/GalaxyBackground").then((module) => ({
    default: module.GalaxyBackground,
  })),
);

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let scheduled = false;
    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0,
      );
      scheduled = false;
    };
    const handleScroll = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Suspense fallback={null}>
        <GalaxyBackground />
      </Suspense>
      <div className="space-scrim" aria-hidden="true" />
      <div className="space-grid" aria-hidden="true" />
      <div className="space-noise" aria-hidden="true" />

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <ExperienceOrbit />
        <GitHubProjects />
        <EducationPlanets />
        <InterestsSignals />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
