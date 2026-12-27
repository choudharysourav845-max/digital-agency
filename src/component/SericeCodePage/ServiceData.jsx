import { useState } from "react";
import "../../css/Services.css";

const services = [
  { id: "strategy", name: "Strategy" },
  { id: "creative", name: "Creative" },
  { id: "production", name: "Production" },
  { id: "performance", name: "Performance" },
];

export default function ServiceData() {
  const [activeService, setActiveService] = useState("strategy");

  return (
    <main className="service-data">
      <nav className="service-nav" aria-label="Services">
        <div className="service-nav__inner container-fluid">
          <h1 className="service-nav__title">Services</h1>
          <div className="service-nav__buttons">
            {services.map((service) => (
              <a
                className={`service-nav__button${activeService === service.id ? " is-active" : ""}`}
                href={`#service-${service.id}`}
                key={service.id}
                aria-current={activeService === service.id ? "location" : undefined}
                onMouseEnter={() => setActiveService(service.id)}
                onFocus={() => setActiveService(service.id)}
                onClick={() => setActiveService(service.id)}
              >
                {service.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

    </main>
  );
}
