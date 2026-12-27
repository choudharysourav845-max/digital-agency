import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import contactMascot from "../../assets/ibo.png";
import officeImage from "../../assets/info.jpg";
import "../../css/Contact.css";

export default function ContactInfo() {
  const [openPanel, setOpenPanel] = useState("");

  const togglePanel = (panel) => {
    setOpenPanel((current) => current === panel ? "" : panel);
  };

  return (
    <section className="contact-info" aria-labelledby="contact-info-title">
      <div className="contact-info__intro">
        <div className="contact-info__intro-inner">
          <div>
            <h2 id="contact-info-title">Get in touch</h2>
            <p>Every great project starts with a first conversation.<br />Please fill out a short form. We will get back to you as soon as possible.</p>
          </div>
          <a className="contact-info__send" href="mailto:info@darencurtis.sk?subject=Project%20enquiry">
            Odoslať <FaArrowRight aria-hidden="true" />
          </a>
        </div>
        <img className="contact-info__mascot" src={contactMascot} alt="" aria-hidden="true" />
      </div>

      <div className={`contact-info__body ${openPanel ? "has-open-panel" : ""}`}>
        <div className="contact-info__left">
          <div className="contact-info__cards">
            <article className="contact-info__card contact-info__card--general">
              <h3>Info:</h3>
              <a href="mailto:info@darencurtis.sk">info@darencurtis.sk</a>
              <h3>Looking for a job?</h3>
              <a className="contact-info__send" href="/career">Open Positions <FaArrowRight aria-hidden="true" /></a>
            </article>

            <article className={`contact-info__card contact-info__accordion ${openPanel === "address" ? "is-open" : ""}`}>
              <button type="button" aria-expanded={openPanel === "address"} onClick={() => togglePanel("address")}>
                Address: <FiChevronDown aria-hidden="true" />
              </button>
              <div className={`contact-info__accordion-content ${openPanel === "address" ? "is-open" : ""}`} aria-hidden={openPanel !== "address"}>
                <p>Martinská 56<br />821 05, Bratislava<br />Slovensko</p>
              </div>
            </article>

            <article className={`contact-info__card contact-info__accordion ${openPanel === "invoicing" ? "is-open" : ""}`}>
              <button type="button" aria-expanded={openPanel === "invoicing"} onClick={() => togglePanel("invoicing")}>
                Invoicing details: <FiChevronDown aria-hidden="true" />
              </button>
              <div className={`contact-info__accordion-content ${openPanel === "invoicing" ? "is-open" : ""}`} aria-hidden={openPanel !== "invoicing"}>
                <p><strong>daren &amp; curtis s.r.o.</strong><br />IČO: 36755311<br />IČ DPH: SK2022352904</p>
              </div>
            </article>
          </div>
        </div>
        <div className="contact-info__image-wrap">
          <img className="contact-info__image" src={officeImage} alt="Reception area at the daren &amp; curtis office" />
        </div>
      </div>
    </section>
  );
}
