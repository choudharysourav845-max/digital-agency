import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import "../../css/Service.css";

const services = ["Strategy", "Creative", "Production", "Performance"];

function Service() {
  const [activeService, setActiveService] = useState(1);

  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="container-fluid">
        <header className="services-header">
          <h2 id="services-heading">Our Services</h2>
          <p>Everything social, in one place. Take a peek into what we do.</p>
        </header>

        <div className="services-list">
          {services.map((service, index) => (
            <button
              className={`service-row${activeService === index ? " is-active" : ""}`}
              key={service}
              type="button"
              aria-pressed={activeService === index}
              onMouseEnter={() => setActiveService(index)}
              onFocus={() => setActiveService(index)}
              onClick={() => setActiveService(index)}
            >
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="service-name">{service}</span>
              <span className="service-arrow" aria-hidden="true"><FaArrowRight /></span>
            </button>
          ))}
        </div>

        <a className="services-all-link" href="#services">
          All Services <FaArrowRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default Service;
