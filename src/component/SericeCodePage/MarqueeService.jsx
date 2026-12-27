import dhl from "../../assets/dhl-white.svg";
import dm from "../../assets/dm-cierne.png";
import mecom from "../../assets/mecom-white.svg";
import omv from "../../assets/omv-white.svg";
import radoma from "../../assets/radoma-logo-1.png";
import strabag from "../../assets/strabag-white.svg";
import teta from "../../assets/teta-logo.png";
import yit from "../../assets/yit-white.svg";
import bory from "../../assets/bory-white.svg";
import logo1 from "../../assets/logo-1.svg";
import logo2 from "../../assets/logo-2.svg";
import logo3 from "../../assets/logo-3.svg";
import logo4 from "../../assets/logo-4.svg";
import logo5 from "../../assets/logo-5.svg";
import logo6 from "../../assets/logo-6.svg";
import "../../css/MarqueeService.css";

const firstRow = [logo1, logo2, { src: teta, original: true }, logo3, { src: radoma, original: true }, yit, bory, logo4];
const secondRow = [dm, strabag, logo5, omv, mecom, dhl, bory, logo6];

function LogoRow({ logos, direction, label }) {
  return (
    <div className={`service-client-marquee__row ${direction}`} aria-label={label}>
      <div className="service-client-marquee__track" aria-hidden="true">
        {[...logos, ...logos].map((logo, index) => (
          <div className="service-client-marquee__item" key={`${label}-${index}`}>
            <img src={typeof logo === "string" ? logo : logo.src} className={logo.original ? "service-client-marquee__image--original" : undefined} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MarqueeService() {
  return (
    <section className="service-client-marquee" aria-label="Our clients">
      <LogoRow logos={firstRow} direction="service-client-marquee__row--left" label="Featured clients" />
      <LogoRow logos={secondRow} direction="service-client-marquee__row--right" label="More clients" />
    </section>
  );
}
