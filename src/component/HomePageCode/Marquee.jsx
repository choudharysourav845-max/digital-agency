import React from "react";
import "../../css/Home.css";

const phrase = "Social-first digital agency  ~  ";

function Marquee() {
  return (
    <section className="agency-marquee" aria-label="Social-first digital agency">
      <div className="agency-marquee-track" aria-hidden="true">
        <span>{phrase}{phrase}</span>
        <span>{phrase}{phrase}</span>
      </div>
    </section>
  );
}

export default Marquee;
