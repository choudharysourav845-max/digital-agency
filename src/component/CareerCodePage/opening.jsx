import { FaArrowRight } from "react-icons/fa6";
import extraCaster from "../../assets/o1.png";
import ugcCreator from "../../assets/o2.png";
import careerHand from "../../assets/career-hand.svg";
import "../../css/career.css";

const jobs = [
  {
    title: "Social Media Content Creator (UGC)",
    tags: ["Senior", "Expert", "English", "Slovensky"],
    location: "CZ  SK  PL  HU  AT  Remote",
    contract: "Negotiable",
    salary: "Negotiable",
  },
  {
    title: "Social Media Extra",
    tags: ["Mid", "Senior", "Slovensky"],
    location: "SK  Bratislava",
    contract: "Dohodou",
    salary: "From €10/hour",
  },
];

function Arrow({ blue = false }) {
  return <span className={`career-openings__arrow${blue ? " career-openings__arrow--blue" : ""}`} aria-hidden="true"><FaArrowRight /></span>;
}

export default function Opening() {
  return (
    <section className="career-openings" id="career-openings" aria-labelledby="career-openings-title">
      <img className="career-openings__hand" src={careerHand} alt="" aria-hidden="true" />
      <div className="container-fluid career-openings__inner">
        <header className="career-openings__intro">
          <h2 id="career-openings-title">Current Openings</h2>
          <p>If you’re looking for a place where your ideas get space and support.<br />You’re in the right spot.</p>
        </header>

        <div className="career-openings__list">
          <a className="career-openings__no-match" href="#career-openings-title">
            <span><strong>No match (yet)?</strong><small>We still want to hear from you. Let’s talk!</small></span>
            <Arrow blue />
          </a>

          {jobs.map((job) => (
            <article className="career-openings__job" key={job.title}>
              <div className="career-openings__job-main">
                <h3>{job.title}</h3>
                <div className="career-openings__tags">{job.tags.map((tag, index) => <span className={index < 2 ? "career-openings__tag career-openings__tag--lime" : "career-openings__tag career-openings__tag--blue"} key={tag}>{tag}</span>)}</div>
              </div>
              <div className="career-openings__job-meta"><strong>{job.location}</strong><strong>{job.contract}</strong><strong>{job.salary}</strong></div>
              <button className="career-openings__job-link" type="button" aria-label={`View ${job.title} opening`}><Arrow /></button>
            </article>
          ))}

          <div className="career-openings__groups">
            <a className="career-openings__group" href="#career-openings-title">
              <div className="career-openings__group-copy"><h3>Extras Casting Group</h3><p>Follow our private extras casting group on Facebook and be the first to know about new gigs.</p><Arrow blue /></div>
              <img src={extraCaster} alt="Illustration of a creator with a laptop" loading="lazy" />
            </a>
            <a className="career-openings__group" href="#career-openings-title">
              <div className="career-openings__group-copy"><h3>UGC Creators Group</h3><p>Join our UGC creator group and collaborate on exciting brands or projects.</p><Arrow blue /></div>
              <img src={ugcCreator} alt="Illustration of a creator filming a video" loading="lazy" />
            </a>
          </div>
          
        </div>
      </div>
        
    </section>
  );
}
