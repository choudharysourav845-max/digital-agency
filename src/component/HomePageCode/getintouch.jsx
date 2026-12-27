import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

// Images
import waves from "../../assets/waves.svg";
import waveLehr from "../../assets/waves-lehr.png";

// CSS
import "../../css/Home.css";

export default function GetInTouch() {
    return (
        <section
            className="get-in-touch"
            id="contact"
            aria-labelledby="get-in-touch-title"
            style={{
                "--get-in-touch-art-mask": `url(${waveLehr})`,
            }}
        >

            {/* Right Side Large Wave */}
            <div
                className="get-in-touch__art"
                aria-hidden="true"
            />

            {/* Blue Background */}
            <div
                className="get-in-touch__background"
                aria-hidden="true"
            />

            {/* Top Moving Waves */}
            <div
                className="get-in-touch__top-wave"
                aria-hidden="true"
            >
                <div className="wave-track">
                    {Array.from({ length: 20 }, (_, index) => (
                        <img
                            src={waves}
                            alt=""
                            key={index}
                        />
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="get-in-touch__content">

                <h2 id="get-in-touch-title">
                    Ready To Go Social-First?
                </h2>

                <p>We Got You!</p>

                <a
                    className="get-in-touch__button"
                    href="mailto:hello@digitalagancy.com"
                >
                    Get in Touch
                    <FontAwesomeIcon icon={faArrowRight} />
                </a>

            </div>

            {/* Bottom Moving Waves */}
            <div
                className="get-in-touch__bottom-wave"
                aria-hidden="true"
            >
                <div className="wave-track">
                    {Array.from({ length: 20 }, (_, index) => (
                        <img
                            src={waves}
                            alt=""
                            key={index}
                        />
                    ))}
                </div>
            </div>

        </section>
    );
}