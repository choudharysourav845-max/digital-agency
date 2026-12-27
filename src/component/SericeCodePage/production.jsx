import { FaArrowRight } from "react-icons/fa6";
import productionVideo from "../../assets/Production.mp4";
import "../../css/Services.css";

export default function Production() {
  return (
    <section className="production-section" id="service-production" aria-labelledby="production-title">
      <div className="production-section__inner container-fluid">
        <div className="production-section__copy">
          <h2 id="production-title">Production</h2>
          <p>
            With our dynamic approach to work and a skilled production team, we are able to capture authentic phone shots, as well as crisp and striking camera visuals. The online world is always alive, that’s why our production is there whenever you need it, with the right tools to capture the moment perfectly.
          </p>
          <a className="production-section__link" href="#service-production">
            Find Out More <FaArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="production-section__media" aria-label="Production video showcase">
          {[0, 1, 2].map((item) => (
            <div className="production-section__clip" key={item}>
              <video src={productionVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
            </div>
          ))}
          <span className="production-section__spark" aria-hidden="true">✦</span>
          <span className="production-section__media-title" aria-hidden="true">Production</span>
        </div>
      </div>
      <div className="production-section__honors" aria-hidden="true"><strong>W.</strong><span>Honors</span></div>
    </section>
  );
}
