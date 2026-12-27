import careerVideo from "../../assets/Career.mp4";
import waves from "../../assets/waves-career.svg";
import "../../css/career.css";

export default function HeroCareer() {
  return (
    <section className="career-hero" aria-labelledby="career-hero-title">
      <video className="career-hero__video" src={careerVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      <div className="career-hero__shade" aria-hidden="true" />
      <h1 id="career-hero-title" className="career-hero__title">
        <span>Make Your Work</span>
        <span>Stand Out</span>
      </h1>
      <div className="career-hero__wave" aria-hidden="true">
        <div className="career-hero__wave-track">
          {Array.from({ length: 8 }, (_, index) => <img src={waves} alt="" key={index} />)}
        </div>
      </div>
    </section>
  );
}
