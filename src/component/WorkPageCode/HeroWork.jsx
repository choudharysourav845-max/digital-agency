import workHeroVideo from "../../assets/WorkHeroVideo.mp4";
import waves from "../../assets/waves-work.svg";
import "../../css/Work.css";

export default function HeroWork() {
  return (
    <section className="work-hero" aria-labelledby="work-hero-title">
      <video
        className="work-hero__video"
        src={workHeroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="work-hero__overlay" aria-hidden="true" />
      <h1 className="work-hero__title" id="work-hero-title">We bring ideas
         that deliver results</h1>
      <div className="work-hero__wave" aria-hidden="true">
        <div className="work-hero__wave-track">
          {Array.from({ length: 8 }, (_, index) => (
            <img src={waves} alt="" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
