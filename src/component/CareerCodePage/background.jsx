import backgroundImage from "../../assets/back.jpg";
import "../../css/career.css";

export default function CareerBackground() {
  return (
    <section className="career-photo-strip" aria-label="A glimpse of our team at work and together">
      <img className="career-photo-strip__image" src={backgroundImage} alt="Our team working together and sharing a meal outdoors" />
      <div className="career-photo-strip__honors" aria-label="W. Honors">
        <strong>W.</strong>
        <span>Honors</span>
      </div>
    </section>
  );
}
