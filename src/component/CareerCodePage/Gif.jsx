import { useRef, useState } from "react";
import g from "../../assets/g.gif";
import g1 from "../../assets/g1.gif";
import g2 from "../../assets/g2.gif";
import g3 from "../../assets/g3.gif";
import g4 from "../../assets/g4.gif";
import g5 from "../../assets/g5.gif";
import g6 from "../../assets/g6.gif";
import "../../css/career.css";

const perks = [
  { icon: "🏄🏻‍♂️", title: "Cool, supportive, zero-drama coworkers", gif: g },
  { icon: "🎓", title: "Space to grow with educational platforms & events", gif: g1 },
  { icon: "🏝️", title: "Hybrid life – work from anywhere", gif: g2 },
  { icon: "🏋️", title: "Muscle gains in our garage gym", gif: g3 },
  { icon: "👩🏻‍💻", title: "Fully equipped daren&curtis creative hub", gif: g4 },
  { icon: "🐕", title: "Got a pet? Bring it with you!", gif: g5 },
  { icon: "📷", title: "Professional production studio", gif: g6 },
];

export default function Gif() {
  const [activePerk, setActivePerk] = useState(null);
  const [previewPosition, setPreviewPosition] = useState({ x: 215, y: 210 });
  const containerRef = useRef(null);
  const previewRef = useRef(null);
  const switchTimerRef = useRef(null);
  const active = activePerk === null ? null : perks[activePerk];

  const queuePerkPreview = (index) => {
    window.clearTimeout(switchTimerRef.current);
    switchTimerRef.current = window.setTimeout(() => setActivePerk(index), 300);
  };

  const hidePreview = () => {
    window.clearTimeout(switchTimerRef.current);
    setActivePerk(null);
  };

  const movePreview = (event) => {
    const container = containerRef.current;
    if (!container) return;

    const bounds = container.getBoundingClientRect();
    const previewWidth = previewRef.current?.offsetWidth || Math.min(430, bounds.width * 0.7);
    const previewHeight = previewRef.current?.offsetHeight || previewWidth;
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    setPreviewPosition({
      x: Math.max(previewWidth / 2 + 8, Math.min(x, bounds.width - previewWidth / 2 - 8)),
      y: Math.max(previewHeight / 2 + 8, Math.min(y, bounds.height - previewHeight / 2 - 8)),
    });
  };

  return (
    <section className="career-perks" aria-labelledby="career-perks-title">
      <div
        className="container-fluid career-perks__container"
        ref={containerRef}
        onPointerMove={movePreview}
        onPointerLeave={hidePreview}
      >
        <h2 className="career-perks__title" id="career-perks-title">What You Get:</h2>
        <div className="career-perks__list">
          {perks.map((perk, index) => (
            <div
              className={`career-perks__row${activePerk === index ? " is-active" : ""}`}
              key={perk.title}
              tabIndex={0}
              onPointerEnter={() => queuePerkPreview(index)}
              onFocus={() => queuePerkPreview(index)}
              onBlur={hidePreview}
            >
              <span className="career-perks__number">{String(index + 1).padStart(2, "0")}</span>
              <span className="career-perks__emoji" aria-hidden="true">{perk.icon}</span>
              <span className="career-perks__text">{perk.title}</span>
            </div>
          ))}
        </div>
        <div
          ref={previewRef}
          className={`career-perks__preview${active ? " is-visible" : ""}`}
          style={{ left: `${previewPosition.x}px`, top: `${previewPosition.y}px` }}
          aria-hidden="true"
        >
          {active && <img src={active.gif} alt="" />}
        </div>
      </div>
    </section>
  );
}
