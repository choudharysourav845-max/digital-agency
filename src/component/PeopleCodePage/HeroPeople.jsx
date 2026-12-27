import peoplevideo from "../../assets/Web-My.mp4";
import waves from "../../assets/waves.svg";
import "../../css/People.css";
export default function ServiceHero() {
  return (
    <section className="services-hero" aria-labelledby="services-hero-title">
      <video
        className="services-hero__video"
        src={peoplevideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="services-hero__overlay" aria-hidden="true" />

      <h1 className="services-hero__title" id="services-hero-title">
        <span>We are </span>
        <span>daren&curtis</span>
      </h1>

      <div className="services-hero__wave" aria-hidden="true">
        <div className="services-hero__wave-track">
          {Array.from({ length: 8 }, (_, index) => (
            <img src={waves} alt="" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
