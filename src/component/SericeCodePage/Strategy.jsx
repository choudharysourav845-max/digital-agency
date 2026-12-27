import { FaArrowRight } from "react-icons/fa6";
import strategyVideo from "../../assets/Strategy.mp4";
import "../../css/Services.css";

export default function Strategy() {
  return (
    <section className="strategy-section" id="service-strategy" aria-labelledby="strategy-title">
      <div className="strategy-section__inner container-fluid">
        <div className="strategy-section__copy">
          <h2 id="strategy-title">Strategy</h2>
          <p>
            We’re fluent in social media. We understand what Millennials, Gen Z, and Gen Alpha want to see and hear. Our strategies spark conversations, grow following, and improve engagement.
          </p>
          <a className="strategy-section__link" href="#service-strategy">
            Find Out More <FaArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="strategy-section__media">
          <video
            className="strategy-section__video"
            src={strategyVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Strategy video"
          />
          <span className="strategy-section__video-title" aria-hidden="true">Strategy</span>
        </div>
      </div>
      <div className="strategy-section__honors" aria-hidden="true"><strong>W.</strong><span>Honors</span></div>
    </section>
  );
}
