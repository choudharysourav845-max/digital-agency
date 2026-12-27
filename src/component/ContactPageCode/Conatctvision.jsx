
import { FaArrowRight, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import contactPortrait from "../../assets/contact.jpg";
import "../../css/Contact.css";

export default function ContactVision() {
  return (
    <section className="contact-vision" aria-labelledby="contact-vision-title">
      <div className="contact-vision__inner">
        <div className="contact-vision__left">
          <h2 id="contact-vision-title">
            Have a vision for a new project?<br />Call Roland.
          </h2>
          <img className="contact-vision__portrait" src={contactPortrait} alt="Roland Cech" />
        </div>

        <div className="contact-vision__right">
          <p className="contact-vision__intro">
            Let&rsquo;s make your socials stand-out &ndash; hop on a quick call with Roland to discuss how we can turn your brand into a lovebrand.
          </p>
          <div className="contact-vision__details">
            <h3>Roland &#268;ech</h3>
            <span className="contact-vision__role">Business Development Manager</span>
            <a className="contact-vision__link" href="tel:+4210918517767">
              <FaPhoneAlt aria-hidden="true" /> +421(0)918 517 767
            </a>
            <a className="contact-vision__link" href="mailto:rcech@darencurtis.sk">
              <FaEnvelope aria-hidden="true" /> rcech@darencurtis.sk
            </a>
            <a className="contact-vision__button" href="mailto:rcech@darencurtis.sk?subject=Book%20a%20call">
              Book a Call <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
