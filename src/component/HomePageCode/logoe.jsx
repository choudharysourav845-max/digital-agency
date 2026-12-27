import React from "react";
import "../../css/Home.css";

import logo1 from "../../assets/logo-1.svg";
import logo2 from "../../assets/logo-2.svg";
import logo3 from "../../assets/logo-3.svg";
import logo4 from "../../assets/logo-4.svg";
import logo5 from "../../assets/logo-5.svg";
import logo6 from "../../assets/logo-6.svg";
import dhl from "../../assets/dhl-white.svg";
import omv from "../../assets/omv-white.svg";
import mecom from "../../assets/mecom-white.svg";
import bory from "../../assets/bory-white.svg";
import yit from "../../assets/yit-white.svg";
import strabag from "../../assets/strabag-white.svg";
import radoma from "../../assets/radoma-logo-1.png";
import teta from "../../assets/teta-logo.png";
import dm from "../../assets/dm-svetle.png";

const firstRow = [logo1, logo2, logo3, logo4, logo5, logo6];
const secondRow = [omv, mecom, dhl, bory, yit, dm, strabag, radoma, teta];

function LogoRow({ logos, direction, label }) {
  const repeatedLogos = [...logos, ...logos];

  return (
    <div className={`client-marquee-row ${direction}`} aria-label={label}>
      <div className="client-marquee-track" aria-hidden="true">
        {repeatedLogos.map((logo, index) => (
          <div className="client-marquee-item" key={`${label}-${index}`}>
            <img src={logo} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Logoe() {
  return (
    <section className="client-marquee" aria-label="Our clients">
      <LogoRow logos={firstRow} direction="client-marquee-left" label="Featured clients" />
      <LogoRow logos={secondRow} direction="client-marquee-right" label="More clients" />
    </section>
  );
}

export default Logoe;
