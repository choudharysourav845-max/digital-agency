import { FaArrowRight } from "react-icons/fa6";
import performanceVideo from "../../assets/Performance.mp4";
import "../../css/Services.css";

export default function Performence() {
  return (
    <section className="performance-section" id="service-performance" aria-labelledby="performance-title">
      <div className="performance-section__inner container-fluid">
        <div className="performance-section__media">
          <video
            src={performanceVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Performance video"
          />
          <span className="performance-section__media-title" aria-hidden="true">Performance</span>
        </div>
        <div className="performance-section__copy">
          <h2 id="performance-title">Performance</h2>
          <p>
            We study your customer’s behaviors to build real connections and turn emotion into conversion. Through smart social selling and campaigns that add real value, we make your brand stand out – across every channel, including AI engines.
          </p>
          <a className="performance-section__link" href="#service-performance">
            Find Out More <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="performance-section__honors" aria-hidden="true"><strong>W.</strong><span>Honors</span></div>
    </section>
  );
}
