import { useState } from "react";
import { FiPlus, FiMinus, FiArrowRight } from "react-icons/fi";

import surfer from "../../assets/surf.png";
import wave from "../../assets/w1.png";

import "../../css/career.css";

const hubFeatures = [
    {
        icon: "💻",
        title: "Flexible shared space",
        description:
            "Choose your vibe. From quiet corners to shared tables — work the way you want.",
    },
    {
        icon: "🎥",
        title: "Fully equipped with everything you need",
        description:
            "From cameras and creative tools to a space built for making great work, we’ve got you covered.",
    },
    {
        icon: "🔐",
        title: "Team members only",
        description:
            "Choose your vibe. From quiet corners to shared tables — work the way you want.",
    },
];

export default function Creative() {

    const [activeIndex, setActiveIndex] = useState(2);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? -1 : index);
    };

    return (
        <section className="creative-hub-section">

            {/* Background Illustration */}
            <div className="creative-hub-art" aria-hidden="true">

                <img
                    src={wave}
                    alt=""
                    className="creative-hub-wave"
                />

                <img
                    src={surfer}
                    alt=""
                    className="creative-hub-surfer"
                />

            </div>

            {/* Main Container */}
            <div className="container-fluid creative-hub-container">

                <div className="row align-items-start">

                    {/* Left Column */}
                    <div className="col-lg-6 creative-hub-left">

                        <h2 className="creative-hub-heading">
                            daren&curtis Creative Hub
                        </h2>

                    </div>

                    {/* Right Column */}
                    <div className="col-lg-6 creative-hub-right">

                        <p className="creative-hub-description">
                            As a team member, you’re welcome to work
                            from our fully equipped creative hub.
                            Pick your seat to focus in peace, or catch
                            up with the team. Whether you need silence,
                            connection, or some snacks and coffee –
                            our hub is there for you.
                        </p>

                        {/* Accordion */}
                        <div className="creative-hub-accordion">

                            {hubFeatures.map((item, index) => {

                                const isOpen = activeIndex === index;

                                return (
                                    <div
                                        className={`creative-hub-card ${
                                            isOpen ? "creative-hub-active" : ""
                                        }`}
                                        key={item.title}
                                    >

                                        {/* Accordion Header */}
                                        <button
                                            type="button"
                                            className="creative-hub-trigger"
                                            onClick={() => toggleAccordion(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={`hub-panel-${index}`}
                                        >

                                            <span className="creative-hub-label">

                                                <span
                                                    className="creative-hub-emoji"
                                                    aria-hidden="true"
                                                >
                                                    {item.icon}
                                                </span>

                                                <span>{item.title}</span>

                                            </span>

                                            <span
                                                className="creative-hub-icon"
                                                aria-hidden="true"
                                            >
                                                {isOpen ? <FiMinus /> : <FiPlus />}
                                            </span>

                                        </button>

                                        {/* Accordion Content */}
                                        <div
                                            id={`hub-panel-${index}`}
                                            className="creative-hub-collapse"
                                            aria-hidden={!isOpen}
                                        >
                                            <div className="creative-hub-collapse-inner">

                                                <p>{item.description}</p>

                                            </div>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                        {/* Open Positions Button */}
                        <a
                            href="#career-openings"
                            className="creative-hub-btn"
                        >
                            <span>Open Positions</span>
                            <FiArrowRight aria-hidden="true" />
                        </a>

                    </div>

                </div>

            </div>

            {/* Honors Badge */}
            <div className="creative-hub-honors">
                <strong>W.</strong>
                <span>Honors</span>
            </div>

        </section>
    );
}