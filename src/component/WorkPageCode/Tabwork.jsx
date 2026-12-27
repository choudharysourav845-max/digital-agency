import React, { useState } from "react";
import "../../css/Work.css";

// Font Awesome Icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faPlus,
    faMinus
} from "@fortawesome/free-solid-svg-icons";

// Import Images
import work1 from "../../assets/work-1.png";
import work2 from "../../assets/work-2.png";
import work3 from "../../assets/work-3.png";
import work4 from "../../assets/work-4.png";
import work5 from "../../assets/work--5.webp";
import work6 from "../../assets/work-6.png";

// Filter Categories
const categories = [
    "All",
    "TikTok a Reels",
    "Video Production",
    "Other",
    "Social Media Management",
    "Digital Campaign",
    "Social performance",
];

// Projects Data
const projects = [
    {
        id: 1,
        image: work1,
        client: "RADOMA",
        title: "We took Treska to school",
        categories: [
            "TikTok a Reels",
            "Digital Campaign"
        ],
    },
    {
        id: 2,
        image: work2,
        client: "Pierre Baguette",
        title: "Peter is now Pierre",
        categories: [
            "Social Media Management",
            "Digital Campaign"
        ],
    },
    {
        id: 3,
        image: work3,
        client: "Drogerie Teta",
        title: "The drugstore you can wear",
        categories: [
            "TikTok a Reels",
            "Other"
        ],
    },
    {
        id: 4,
        image: work4,
        client: "Lidl Slovensko",
        title: "Lidl Lidl Lidl",
        categories: [
            "TikTok a Reels",
            "Social performance"
        ],
    },
    {
        id: 5,
        image: work5,
        client: "GOLEM",
        title: "Golem Fitness – Social media",
        categories: [
            "Video Production",
            "Social Media Management"
        ],
    },
    {
        id: 6,
        image: work6,
        client: "Bory Mall",
        title: "#1 in the segment across all social media",
        categories: [
            "Social performance",
            "Social Media Management"
        ],
    },
];

// Main Component
function Tabwork() {

    const [activeCategory, setActiveCategory] = useState("All");
    const [showAll, setShowAll] = useState(false);

    // Filter Projects
    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((project) =>
                project.categories.includes(activeCategory)
            );

    // Initially Show Four Projects
    const visibleProjects = showAll
        ? filteredProjects
        : filteredProjects.slice(0, 4);

    // Change Category
    const selectCategory = (category) => {
        setActiveCategory(category);
        setShowAll(false);
    };

    return (
        <section
            className="work-projects"
            aria-label="Selected projects"
        >

            <div className="container-fluid">

                {/* Filter Buttons */}
                <div
                    className="work-projects__filters"
                    role="group"
                    aria-label="Filter projects"
                >

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={`work-projects__filter ${
                                activeCategory === category
                                    ? "is-active"
                                    : ""
                            }`}
                            aria-pressed={activeCategory === category}
                            onClick={() => selectCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>

                {/* Projects Grid */}
                <div className="work-projects__grid">

                    {visibleProjects.map((project) => (

                        <article
                            className="work-project"
                            key={project.id}
                        >

                            {/* Project Image */}
                            <a
                                href="/#contact"
                                className="work-project__image-link"
                                aria-label={`Ask us about ${project.title}`}
                            >

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="work-project__image"
                                    loading="lazy"
                                />

                                {/* Font Awesome Arrow */}
                                <span
                                    className="work-project__arrow"
                                    aria-hidden="true"
                                >
                                    <FontAwesomeIcon
                                        icon={faArrowRight}
                                    />
                                </span>

                            </a>

                            {/* Project Caption */}
                            <div className="work-project__caption">

                                <span className="work-project__client">
                                    {project.client}
                                </span>

                                <h2>{project.title}</h2>

                            </div>

                        </article>

                    ))}

                </div>

                {/* Show More / Show Less Button */}
                {filteredProjects.length > 4 && (

                    <button
                        className="work-projects__more"
                        type="button"
                        aria-expanded={showAll}
                        onClick={() => setShowAll((prev) => !prev)}
                    >

                        {showAll ? "Show Less" : "Show More"}

                        <span aria-hidden="true">
                            <FontAwesomeIcon
                                icon={showAll ? faMinus : faPlus}
                            />
                        </span>

                    </button>

                )}

            </div>

        </section>
    );
}

export default Tabwork;