import contactVideo from "../../assets/Kontakt.mp4";
import waves from "../../assets/waves-contact.svg";
import "../../css/Contact.css";

export default function ContactHero() {
  return (
    <section className="contact-hero" aria-labelledby="contact-hero-title">
      <video
        className="contact-hero__video"
        src={contactVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="contact-hero__overlay" aria-hidden="true" />
      <h1 className="contact-hero__title" id="contact-hero-title">Contact</h1>
      <div className="contact-hero__wave" aria-hidden="true">
        <div className="contact-hero__wave-track">
          {Array.from({ length: 8 }, (_, index) => <img src={waves} alt="" key={index} />)}
        </div>
      </div>
    </section>
  );
}
