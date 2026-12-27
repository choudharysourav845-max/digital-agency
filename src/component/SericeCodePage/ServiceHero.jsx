import serviceVideo from "../../assets/Serivce-video.mp4";
import waves from "../../assets/waves-service.svg";
import "../../css/Services.css";

export default function ServiceHero() {
  return (
    <section className="services-hero" aria-labelledby="services-hero-title">
      <video
        className="services-hero__video"
        src={serviceVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="services-hero__overlay" aria-hidden="true" />

      <h1 className="services-hero__title" id="services-hero-title">
        <span>What we <em>love</em></span>
        <span>to <em>do</em></span>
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
