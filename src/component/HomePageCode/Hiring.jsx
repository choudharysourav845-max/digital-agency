import { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa6";
import "../../css/Home.css";

const HIRING_VIDEO =
  "https://darencurtis.sk/wp-content/uploads/2025/11/DC_HR23_VIDEO_NASIRKU_EXPORT-v2.mp4";

export default function Hiring() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        const travel = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -bounds.top / travel));
        section.style.setProperty("--hiring-progress", progress.toFixed(3));
        section.style.setProperty("--hiring-width", `${84 + progress * 16}%`);
        section.style.setProperty("--hiring-radius", `${28 * (1 - progress)}px`);
        section.style.setProperty("--hiring-video-scale", `${1 + progress * 0.32}`);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section className="hiring-section" id="career" ref={sectionRef}>
      <div className="hiring-sticky">
        <header className="container-fluid hiring-heading">
          <h2>We're Hiring!</h2>
          <p>Obsessed with social, online trends, and bold ideas? Sounds like you'll fit right in.</p>
        </header>
        <div className="hiring-video-frame">
          <video
            className="hiring-video"
            src={HIRING_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="A glimpse of life at Daren and Curtis"
          />
        </div>
        <div className="hiring-footer">
          <button className="hiring-open-positions" type="button">
            Open Positions <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
