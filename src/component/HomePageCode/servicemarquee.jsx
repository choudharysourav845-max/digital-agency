import React from "react";
import "../../css/Service.css";

const phrase = "Social-first digital agency  ~  ";

function ServiceMarquee() {
  return (
    <section className="service-marquee" aria-label="Social-first digital agency">
      <div className="service-marquee-track" aria-hidden="true">
        <span>{phrase}{phrase}</span>
        <span>{phrase}{phrase}</span>
      </div>
    </section>
  );
}

export default ServiceMarquee;
