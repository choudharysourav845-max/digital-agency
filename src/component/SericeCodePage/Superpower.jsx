import {
  FaArrowRight,
  FaBullhorn,
  FaCamera,
  FaChartLine,
  FaClipboardCheck,
  FaRobot,
  FaUserCheck,
  FaUsers,
} from "react-icons/fa6";
import { Link } from "react-router-dom";
import shakaImage from "../../assets/shaka.png";
import "../../css/Services.css";

const superpowers = [
  { title: "Local and International Actors and Extras", count: "2 800+", Icon: FaBullhorn },
  { title: "Data Driven Influencer Marketing", count: "45 000+", Icon: FaUsers },
  { title: "Verified UGC Creator Database", count: "200+", Icon: FaUserCheck },
  { title: "Certified Research, Real Data", count: "500 000+", Icon: FaChartLine },
  { title: "Customized AI Assistant for Every Client", Icon: FaRobot },
  { title: "Business-based KPIs and Live Reporting", Icon: FaClipboardCheck },
  { title: "Photo, Video & Voiceover Studio", Icon: FaCamera },
];

export default function Superpower() {
  return (
    <section className="superpower-section" aria-labelledby="superpower-title">
      <div className="superpower-section__inner container-fluid">
        <header className="superpower-section__header">
          <h2 id="superpower-title">Our Social<br />Superpowers</h2>
          <p>We make social media look effortless. How? Take a look at some of our tools and resources.</p>
        </header>

        <div className="superpower-section__cards">
          {superpowers.map(({ title, count, Icon }) => (
            <article className="superpower-card" key={title}>
              <Icon className="superpower-card__icon" aria-hidden="true" />
              <h3>{title}</h3>
              {count && <span className="superpower-card__count">{count}</span>}
            </article>
          ))}
          <Link className="superpower-section__cta" to="/contact">
            I’m Interested <FaArrowRight aria-hidden="true" />
          </Link>
        </div>

      </div>
      <div className="superpower-section__shaka-animation" aria-hidden="true">
        <img className="superpower-section__shaka" src={shakaImage} alt="" />
      </div>
    </section>
  );
}
