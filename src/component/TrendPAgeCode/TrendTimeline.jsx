import { useEffect, useRef, useState } from "react";
import "./TrendTimeline.css";
import c1 from "../../assets/c1.png";
import c2 from "../../assets/c2.png";
import c3 from "../../assets/c3.jpg";
import c4 from "../../assets/c4.png";
import c5 from "../../assets/c5.png";
import c6 from "../../assets/c6.png";
import c7 from "../../assets/c7.png";
import c8 from "../../assets/c8.jpg";
import v1 from "../../assets/c1.mp4";
import v2 from "../../assets/c2.mp4";
import v3 from "../../assets/c3.mp4";
import v4 from "../../assets/c4.mp4";
import v5 from "../../assets/c5.mp4";
import v6 from "../../assets/c6.mp4";
import v7 from "../../assets/c7.mp4";
import v8 from "../../assets/c8.mp4";
import stickerOne from "../../assets/o1.png";
import stickerTwo from "../../assets/o2.png";
import trendLogo from "../../assets/Trend-ME-BACK.svg";
import dcMascot from "../../assets/dc-1.png";

const mediaByYear = {
  2025: { image: c1, video: v1, alt: "A sunny gathering with friends" },
  2023: { image: c2, video: v2, alt: "A celebration beneath the Laska sign" },
  2021: { image: c3, video: v3, alt: "A surfer by the sea" },
  2019: { image: c4, video: v4, alt: "A surfer standing with her board" },
  2017: { image: c5, video: v5, alt: "Friends sharing a moment" },
  2015: { image: c6, video: v6, alt: "A runner crossing the finish line" },
  2013: { image: c7, video: v7, alt: "Two people on a diving platform" },
  2011: { image: c8, video: v8, alt: "A relaxed moment outdoors" },
};

const milestoneCopy = {
  2026: { topLabel: "Your Brand's Era →", label: "The Vertical Era", text: "Video creation becomes AI assisted by default and content is generated, adapted and personalized in real time. The future of virality shifts from format to intelligence and speed of iteration." },
  2025: { text: "TikTok turned the internet into a vertical stage. From NPC streamers to meme dances, trends are faster, weirder and more algorithm driven." },
  2020: { label: "A different kind of together", text: "The world changed its rhythm. We found new ways to stay close and keep creating." },
  2015: { label: "Finding our own voice", text: "Small experiments became the work and the point of view we wanted to share." },
  2010: { label: "Making room to grow", text: "More people joined the journey, bringing new energy, skills and stories." },
  2005: { label: "The first big ideas", text: "A few bold ideas set the direction for everything that followed." },
  2000: { label: "A new chapter begins", text: "The turn of the century opened the door to a new era of communication." },
  1995: { label: "Back to the beginning", text: "Every story starts somewhere. This is where our timeline reaches its roots." },
};

const timelineData = Array.from({ length: 32 }, (_, index) => {
  const year = 2026 - index;
  const milestone = milestoneCopy[year];
  return {
    year,
    side: index % 2 === 0 ? "left" : "right",
    media: mediaByYear[year] || null,
    milestone: milestone || null,
    tone: index % 3 === 0 ? "blue" : "white",
  };
});

function useTimelineObserver(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    root.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().then(() => video.closest(".trend-timeline__media")?.classList.add("is-playing")).catch(() => {});
        } else {
          video.pause();
          video.closest(".trend-timeline__media")?.classList.remove("is-playing");
        }
      });
    }, { threshold: 0.45 });

    root.querySelectorAll("video").forEach((video) => videoObserver.observe(video));

    return () => {
      revealObserver.disconnect();
      videoObserver.disconnect();
    };
  }, [rootRef]);
}

function TimelineCard({ item }) {
  if (!item.milestone) {
    return (
      <div className={`trend-timeline__note trend-timeline__note--${item.tone}`} data-reveal>
        <span className="trend-timeline__note-year">{item.year}</span>
        <p>{item.year < 2000 ? "A little idea, finding its place in the world." : "A moment worth keeping in the story."}</p>
      </div>
    );
  }

  return (
    <div className="trend-timeline__milestone" data-reveal>
      <p>{item.milestone.text}</p>
    </div>
  );
}

function TimelineMedia({ media, year }) {
  if (!media) return null;
  return (
    <div className="trend-timeline__media" data-reveal aria-label={`${year} timeline media`}>
      <img src={media.image} alt={media.alt} loading="lazy" />
      <video
        src={media.video}
        poster={media.image}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
    </div>
  );
}

export default function TrendTimeline() {
  const timelineRef = useRef(null);
  const [jumpYear, setJumpYear] = useState("2025");
  useTimelineObserver(timelineRef);

  const jumpToYear = (event) => {
    const year = event.target.value;
    setJumpYear(year);
    timelineRef.current?.querySelector(`[data-year="${year}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main className="trend-timeline" ref={timelineRef}>
      <header className="trend-timeline__hero" data-reveal>
        <h1>Scroll into the Deep with</h1>
        <img className="trend-timeline__logo" src={trendLogo} alt="TREND ME BACK" />
      </header>

      <img className="trend-timeline__mascot" src={dcMascot} alt="" aria-hidden="true" />
      <img className="trend-timeline__sticker trend-timeline__sticker--one" src={stickerOne} alt="" aria-hidden="true" />
      <img className="trend-timeline__sticker trend-timeline__sticker--two" src={stickerTwo} alt="" aria-hidden="true" />
      <span className="trend-timeline__stamp trend-timeline__stamp--one" aria-hidden="true">THEN<br />&amp; NOW</span>
      <span className="trend-timeline__stamp trend-timeline__stamp--two" aria-hidden="true">GOOD<br />TIMES!</span>

      <section className="trend-timeline__list" aria-label="Timeline from 2025 to 1995">
        {timelineData.map((item) => (
          <article className={`trend-timeline__entry trend-timeline__entry--${item.side}${item.media ? " has-media" : ""}${item.milestone ? " has-milestone" : ""}`} data-year={item.year} key={item.year}>
            <div className="trend-timeline__side trend-timeline__side--left">
              {item.side === "left" && <TimelineCard item={item} />}
            </div>
            <div className="trend-timeline__axis">
              {item.milestone?.topLabel && <span className="trend-timeline__axis-label trend-timeline__axis-label--accent">{item.milestone.topLabel}</span>}
              <span className="trend-timeline__year">{item.year}</span>
              {item.milestone?.label && <span className="trend-timeline__axis-label">{item.milestone.label}</span>}
              <span className="trend-timeline__dot" />
              <TimelineMedia media={item.media} year={item.year} />
            </div>
            <div className="trend-timeline__side trend-timeline__side--right">
              {item.side === "right" && <TimelineCard item={item} />}
            </div>
          </article>
        ))}
      </section>
      <label className="trend-timeline__jump">
        <span>Jump to</span>
        <select value={jumpYear} onChange={jumpToYear} aria-label="Jump to a timeline year">
          {timelineData.map(({ year }) => <option key={year} value={year}>{year}</option>)}
        </select>
      </label>
    </main>
  );
}
