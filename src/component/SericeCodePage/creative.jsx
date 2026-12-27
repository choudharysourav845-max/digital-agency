import { FaArrowRight } from "react-icons/fa6";
import creativeVideo from "../../assets/creative.mp4";
import "../../css/Services.css";

export default function Creative() {
  return (
    <section className="creative-section" id="service-creative" aria-labelledby="creative-title">
      <div className="creative-section__inner container-fluid">
        <div className="creative-section__media" aria-label="Creative video showcase">
          {[0, 1, 2].map((item) => (
            <div className="creative-section__clip" key={item}>
              <video src={creativeVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
            </div>
          ))}
          <span className="creative-section__media-title" aria-hidden="true">Creative</span>
        </div>

        <div className="creative-section__copy">
          <h2 id="creative-title">Creative</h2>
          <p>
            We create visual stories that are here to last. Our work is crafted not only to grab, but to retain attention. Our goal? To give your followers a unique, lasting connection. We go beyond what’s trending and take content as an important part of your brand’s narrative.
          </p>
          <a className="creative-section__link" href="#service-creative">
            Find Out More <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="creative-section__honors" aria-hidden="true"><strong>W.</strong><span>Honors</span></div>
    </section>
  );
}
