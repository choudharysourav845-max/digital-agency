import React from "react";
import "../../css/Home.css";

import work1 from "../../assets/work-1.png";
import work2 from "../../assets/work-2.png";
import work3 from "../../assets/work-3.png";
import work4 from "../../assets/work-4.png";
import work5 from "../../assets/work--5.webp";
import work6 from "../../assets/work-6.png";

const projects = [
  { image: work1, category: "Social Media", title: "Creative that gets people talking" },
  { image: work2, category: "Campaign", title: "A campaign made to stand out" },
  { image: work3, category: "Content Creation", title: "Stories built for the feed" },
  { image: work4, category: "Social Media", title: "Making brands part of the conversation" },
  { image: work5, category: "Campaign", title: "From scroll to connection" },
  { image: work6, category: "Content Creation", title: "Fresh ideas, made social" },
];

function Work() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-heading">
      <div className="container-fluid">
        <h2 className="work-heading" id="work-heading">Our Work</h2>
        <div className="work-grid">
          {projects.map((project) => (
            <article className="work-card" key={project.image}>
              <a className="work-image-link" href="#contact" aria-label={`Learn more: ${project.title}`}>
                <img className="work-image" src={project.image} alt={project.title} loading="lazy" />
                <span className="work-arrow-circle" aria-hidden="true">
                  <svg className="work-arrow-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </a>
              <div className="work-info">
                <span className="work-category">{project.category}</span>
                <h3 className="work-title">{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <div className="all-works-wrapper">
          <a className="all-works-btn" href="#contact">All Works <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}

export default Work;
