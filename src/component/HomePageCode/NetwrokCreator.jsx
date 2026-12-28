
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import "../../css/NetworkCreator.css";

// Earth Image
import earth from "../../assets/earth.png";

// Flag Images
import flagPl from "../../assets/pl.png";
import flagDe from "../../assets/de.png";
import flagCz from "../../assets/cz.png";
import flagHu from "../../assets/hu.png";
import flagUk from "../../assets/uk.png";
import flagIt from "../../assets/it.png";
import flagEs from "../../assets/es.png";
import flagHr from "../../assets/cr.png";

// Flag Data
const flagSets = [
    [flagHu, flagPl],
    [flagCz, flagDe],
    [flagUk, flagEs],
    [flagPl, flagCz],
    [flagHr, flagHu],
    [flagEs, flagIt],
    [flagDe, flagUk],
    [flagIt, flagHr],
    [flagUk, flagEs],
];

// Flag Positions
const flagPositions = [
    "network-flag--one",
    "network-flag--two",
    "network-flag--three",
    "network-flag--four",
    "network-flag--five",
    "network-flag--six",
    "network-flag--seven",
    "network-flag--eight",
    "network-flag--nine",
];

// Changing Words
const words = [
    "Everywhere.",
    "Überall.",
    "Partout.",
    "Všade.",
    "Mindenhol.",
    "Svugdje.",
    "Všude.",
];

// Floating Flag Component
function FloatingFlag({ flags, className, delay }) {

    const [activeFlag, setActiveFlag] = useState(0);
    const [flipping, setFlipping] = useState(false);

    useEffect(() => {

        let flipTimeout;

        const interval = setInterval(() => {

            setFlipping(true);

            flipTimeout = setTimeout(() => {

                setActiveFlag(
                    (current) => (current + 1) % flags.length
                );

                setFlipping(false);

            }, 350);

        }, 3500 + delay * 400);

        return () => {
            clearInterval(interval);
            clearTimeout(flipTimeout);
        };

    }, [flags.length, delay]);

    return (
        <div
            className={`network-flag ${className}`}
            style={{
                "--flag-delay": `${delay * -0.5}s`
            }}
        >

            <div
                className={`network-flag-inner ${
                    flipping ? "is-flipping" : ""
                }`}
            >

                <img
                    src={flags[activeFlag]}
                    className="network-flag-image"
                    alt=""
                    draggable="false"
                />

            </div>

        </div>
    );
}

// Typewriter Component
function TypewriterMessage() {

    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        const currentWord = words[wordIndex];

        let timeout;

        // Typing
        if (
            !deleting &&
            displayText.length < currentWord.length
        ) {

            timeout = setTimeout(() => {

                setDisplayText(
                    currentWord.substring(
                        0,
                        displayText.length + 1
                    )
                );

            }, 85);

        }

        // Hold Text
        else if (
            !deleting &&
            displayText.length === currentWord.length
        ) {

            timeout = setTimeout(() => {

                setDeleting(true);

            }, 2200);

        }

        // Delete Changing Text
        else if (
            deleting &&
            displayText.length > 0
        ) {

            timeout = setTimeout(() => {

                setDisplayText(
                    displayText.substring(
                        0,
                        displayText.length - 1
                    )
                );

            }, 45);

        }

        // Next Word
        else if (
            deleting &&
            displayText.length === 0
        ) {

            timeout = setTimeout(() => {

                setDeleting(false);

                setWordIndex(
                    (current) => (current + 1) % words.length
                );

            }, 250);

        }

        return () => clearTimeout(timeout);

    }, [displayText, deleting, wordIndex]);

    return (

        <div className="network-typewriter">

            <span className="network-fixed-text">
                We’re ready to grow.
            </span>

            <span className="network-changing-text">
                {displayText}
                <span className="network-cursor">|</span>
            </span>

        </div>

    );
}

// Main Network Component
function NetworkCreator() {

    const sectionRef = useRef(null);
    const leftEarthRef = useRef(null);
    const rightEarthRef = useRef(null);

    // Smooth Earth Scroll Rotation
    useEffect(() => {

        let animationFrame;

        let currentRotation = 0;
        let targetRotation = 0;

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const updateRotation = () => {

            if (!sectionRef.current) return;

            const rect =
                sectionRef.current.getBoundingClientRect();

            targetRotation = motionPreference.matches
                ? 0
                : -rect.top * 0.22;

        };

        const animateEarth = () => {

            // Smooth circular rotation
            currentRotation +=
                (targetRotation - currentRotation) * 0.085;

            // Left Earth Clockwise
            if (leftEarthRef.current) {

                leftEarthRef.current.style.transform =
                    `rotate(${currentRotation}deg)`;

            }

            // Right Earth Anticlockwise
            if (rightEarthRef.current) {

                rightEarthRef.current.style.transform =
                    `rotate(${-currentRotation}deg)`;

            }

            animationFrame =
                requestAnimationFrame(animateEarth);

        };

        updateRotation();

        currentRotation = targetRotation;

        animateEarth();

        window.addEventListener(
            "scroll",
            updateRotation,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            updateRotation
        );

        motionPreference.addEventListener(
            "change",
            updateRotation
        );

        return () => {

            window.removeEventListener(
                "scroll",
                updateRotation
            );

            window.removeEventListener(
                "resize",
                updateRotation
            );

            motionPreference.removeEventListener(
                "change",
                updateRotation
            );

            cancelAnimationFrame(animationFrame);

        };

    }, []);

    return (

        <section
            className="network-creators"
            ref={sectionRef}
        >

            {/* Heading Section */}

            <div className="network-container">

                <div className="network-heading">

                    <h2>
                        A Network of Remote Creators
                    </h2>

                    <div className="network-heading-content">

                        <p>
                            We build smart, insight-driven
                            strategies tailored to your audience,
                            wherever they are.
                        </p>

                        <Link
                            to="/contact"
                            className="network-interest-btn"
                        >
                            I’m Interested
                            <FaArrowRight />
                        </Link>

                    </div>

                </div>

            </div>

            {/* Left Earth */}

            <div className="network-earth-wrapper earth-left">

                <img
                    ref={leftEarthRef}
                    src={earth}
                    className="network-earth"
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                />

            </div>

            {/* Right Earth */}

            <div className="network-earth-wrapper earth-right">

                <img
                    ref={rightEarthRef}
                    src={earth}
                    className="network-earth"
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                />

            </div>

            {/* Flags and Typewriter */}

            <div className="network-visual">

                <div className="network-flags">

                    {flagSets.map((flags, index) => (

                        <FloatingFlag
                            key={index}
                            flags={flags}
                            className={flagPositions[index]}
                            delay={index}
                        />

                    ))}

                </div>

                <TypewriterMessage />

            </div>

        </section>

    );
}

export default NetworkCreator;
