
import React, { useEffect, useRef, useState } from "react";
import {
    FaArrowLeft,
    FaArrowRight,
    FaMicrophone
} from "react-icons/fa6";

import "../../css/Home.css";

// Article Images
import s1 from "../../assets/s1.jpg";
import s2 from "../../assets/s2.jpg";
import s3 from "../../assets/s3.jpg";
import s4 from "../../assets/s4.jpg";
import s5 from "../../assets/s5.jpg";
import s6 from "../../assets/s6.jpg";
import s7 from "../../assets/s7.jpg";
import s8 from "../../assets/s8.jpg";
import s9 from "../../assets/s9.jpg";
import s10 from "../../assets/s10.png";

// Articles Data
const articles = [
    {
        id: 1,
        image: s1,
        categories: ["Performance"],
        podcast: false,
        title: "ChatGPT Ads Have Arrived in Slovakia. Can They Help Brands?",
        description:
            "According to the latest data, 2.7 million Slovaks aged 14–79 actively use AI tools. As many as 83% of AI users turn to them when looking for information.",
    },
    {
        id: 2,
        image: s2,
        categories: [],
        podcast: true,
        title: "Jakub Čech x E-shop King, What social-first means for e-shops",
        description:
            "Competing for search engine rankings is becoming increasingly difficult and expensive for e-shops. That is why successful brands are looking for new opportunities.",
    },
    {
        id: 3,
        image: s3,
        categories: ["Worklife"],
        podcast: true,
        title: "OMV’s Instagram: the collaboration with daren&curtis",
        description:
            "The OMV network of petrol stations is moving from the roads into Instagram feeds as well, and truly in a big way. In collaboration with the social-first agency.",
    },
    {
        id: 4,
        image: s4,
        categories: ["Performance"],
        podcast: true,
        title: "Cutting your marketing budget? Turn social media into an investment",
        description:
            "Looking for a place to save in your marketing budget? Social media is often the first item that comes up for the chop. The reason is simple.",
    },
    {
        id: 5,
        image: s5,
        categories: ["Performance"],
        podcast: true,
        title: "Stop looking for your target audience. In 2026, the ad has to find it for you",
        description:
            "If someone today claims that advertising success on Meta rests on clicking through interests or demographics, they have probably missed the latest changes.",
    },
    {
        id: 6,
        image: s6,
        categories: ["Performance", "Content", "Social"],
        podcast: false,
        title: "Meta Ads 2026: Either you nail the format, or the algorithm",
        description:
            "Why does your beautiful graphic in Meta Ads deliver only average results? The truth is that Meta’s algorithm has changed. Today the format matters.",
    },
    {
        id: 7,
        image: s7,
        categories: ["Behind the scenes", "Inspirations"],
        podcast: false,
        title: "How was the Cannes Lions, the biggest advertising festival?",
        description:
            "The week of the best advertising works from all over the world, two days dedicated to a competition Young Lions, inspiring lectures and creative ideas.",
    },
    {
        id: 8,
        image: s8,
        categories: ["Inspirations"],
        podcast: false,
        title: "Dollar Shave Club – Success sharp as a razor",
        description:
            "The essence of the entire business Dollar Shave Club is basically the sale of shaving equipment. Discover the story behind its success.",
    },
    {
        id: 9,
        image: s9,
        categories: ["Online world"],
        podcast: false,
        title: "Trends in social media for 2017",
        description:
            "As 2016 draws to a close, we’re all in high holiday spirits as we count down the last working days. But before all that, here is a summary of the trends.",
    },
    {
        id: 10,
        image: s10,
        categories: ["Inspirations"],
        podcast: false,
        title: "7 tips for non-designers to achieve more beautiful content",
        description:
            "You don’t have to be a designer to create more beautiful content on social networks, blogs or your own website. You just have to pay attention.",
    },
];

function LatestInsights() {

    const sliderRef = useRef(null);
    const targetIndex = useRef(0);

    const [activeIndex, setActiveIndex] = useState(0);
    const [visibleCards, setVisibleCards] = useState(4);
    const [progress, setProgress] = useState(0);

    // Get Card Width Including Gap
    const getCardStep = () => {

        const slider = sliderRef.current;

        if (!slider) return 0;

        const card = slider.querySelector(".insight-card");

        if (!card) return 0;

        const styles = window.getComputedStyle(slider);
        const gap = parseFloat(styles.columnGap) || 0;

        return card.getBoundingClientRect().width + gap;
    };

    // Update Slider Progress
    const updateSlider = () => {

        const slider = sliderRef.current;

        if (!slider) return;

        const step = getCardStep();

        const maxScroll =
            slider.scrollWidth - slider.clientWidth;

        const currentIndex = step
            ? Math.round(slider.scrollLeft / step)
            : 0;

        setActiveIndex(currentIndex);

        setProgress(
            maxScroll > 0
                ? Math.min(
                    100,
                    Math.max(
                        0,
                        (slider.scrollLeft / maxScroll) * 100
                    )
                )
                : 0
        );
    };

    // Responsive Cards
    useEffect(() => {

        const slider = sliderRef.current;

        if (!slider) return;

        const handleResize = () => {

            const styles = window.getComputedStyle(slider);

            const count =
                parseInt(
                    styles.getPropertyValue("--visible-cards"),
                    10
                ) || 4;

            setVisibleCards(count);

            const step = getCardStep();

            const maxIndex = Math.max(
                0,
                articles.length - count
            );

            const index = Math.min(
                maxIndex,
                step
                    ? Math.round(slider.scrollLeft / step)
                    : 0
            );

            targetIndex.current = index;

            slider.scrollTo({
                left: index * step,
                behavior: "instant"
            });

            updateSlider();
        };

        handleResize();

        const observer = new ResizeObserver(handleResize);

        observer.observe(slider);

        return () => observer.disconnect();

    }, []);

    // Sync Index After Manual Scrolling
    const handleScrollEnd = () => {

        const slider = sliderRef.current;
        const step = getCardStep();

        if (!slider || !step) return;

        targetIndex.current = Math.round(
            slider.scrollLeft / step
        );
    };

    // Next and Previous Slide
    const slide = (direction) => {

        const slider = sliderRef.current;

        if (!slider) return;

        const step = getCardStep();

        const maxIndex = Math.max(
            0,
            articles.length - visibleCards
        );

        const nextIndex = Math.min(
            maxIndex,
            Math.max(
                0,
                targetIndex.current + direction
            )
        );

        targetIndex.current = nextIndex;

        slider.scrollTo({
            left: nextIndex * step,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth"
        });
    };

    // Progress Bar
    const progressWidth =
        (visibleCards / articles.length) * 100;

    const progressPosition =
        (progress / 100) * (100 - progressWidth);

    return (

        <section className="latest-insights" id="insights">

            <div className="insights-container">

                {/* Section Heading */}

                <h2 className="insights-heading">
                    Latest Insights
                </h2>

                {/* Articles Slider */}

                <div
                    className="insights-slider"
                    ref={sliderRef}
                    onScroll={updateSlider}
                    onScrollEnd={handleScrollEnd}
                    tabIndex={0}
                    aria-label="Latest articles"
                >

                    {articles.map((article) => (

                        <article
                            className="insight-card"
                            key={article.id}
                        >

                            {/* Card Image */}

                            <div className="insight-image">

                                <img
                                    src={article.image}
                                    alt={article.title}
                                    loading="lazy"
                                    draggable="false"
                                />

                                {/* Categories */}

                                <div className="insight-categories">

                                    {article.categories.map(
                                        (category) => (

                                            <span
                                                className="insight-category"
                                                key={category}
                                            >
                                                {category}
                                            </span>

                                        )
                                    )}

                                    {/* Podcast Label */}

                                    {article.podcast && (

                                        <span className="insight-podcast">

                                            <FaMicrophone />

                                            Podcast Option

                                        </span>

                                    )}

                                </div>

                            </div>

                            {/* Card Content */}

                            <div className="insight-content">

                                <h3>
                                    {article.title}
                                </h3>

                                <p>
                                    {article.description}
                                </p>

                            </div>

                        </article>

                    ))}

                </div>

                {/* Bottom Controls */}

                <div className="insights-controls">

                    {/* All Articles Button */}

                    <a
                        href="/blog"
                        className="insights-all-btn"
                    >

                        All Articles

                        <FaArrowRight />

                    </a>

                    {/* Progress Bar */}

                    <div
                        className="insights-progress"
                        aria-hidden="true"
                    >

                        <div
                            className="insights-progress-active"
                            style={{
                                width: `${progressWidth}%`,
                                left: `${progressPosition}%`
                            }}
                        />

                    </div>

                    {/* Navigation Arrows */}

                    <div className="insights-arrows">

                        <button
                            type="button"
                            className="insights-arrow-btn"
                            onClick={() => slide(-1)}
                            disabled={activeIndex === 0}
                            aria-label="Previous article"
                        >

                            <FaArrowLeft />

                        </button>

                        <button
                            type="button"
                            className="insights-arrow-btn"
                            onClick={() => slide(1)}
                            disabled={
                                activeIndex >=
                                articles.length - visibleCards
                            }
                            aria-label="Next article"
                        >

                            <FaArrowRight />

                        </button>

                    </div>

                </div>

            </div>

        </section>

    );
}

export default LatestInsights;
