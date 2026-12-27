import { FaArrowRight, FaLocationArrow, FaParking } from "react-icons/fa";
import "../../css/Contact.css";

const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2662.3011660989064!2d17.1624809!3d48.1429988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c897202dcdb11%3A0x32a6607427f06bc1!2sdaren%26curtis!5e0!3m2!1sen!2sin!4v1798336716443!5m2!1sen!2sin";
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=48.1429988,17.1624809";
const placeUrl = "https://www.google.com/maps/search/?api=1&query=48.1429988,17.1624809";

export default function ContactMap() {
  return (
    <section className="contact-directions" aria-labelledby="contact-directions-title">
      <div className="contact-directions__intro">
        <h2 id="contact-directions-title">Directions to our office</h2>
        <div className="contact-directions__info">
          <p><FaParking aria-hidden="true" /> <span>Client parking is reserved in<br className="contact-directions__desktop-break" /> front of our building</span></p>
          <div className="contact-directions__actions">
            <a className="contact-info__send" href={directionsUrl} target="_blank" rel="noreferrer">
              Navigate <FaLocationArrow aria-hidden="true" />
            </a>
            <a className="contact-directions__map-link" href={placeUrl} target="_blank" rel="noreferrer">
              Show on Map <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="contact-directions__map-wrap">
        <iframe
          className="contact-directions__map"
          src={mapEmbedUrl}
          title="Map showing directions to daren & curtis office in Bratislava"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
