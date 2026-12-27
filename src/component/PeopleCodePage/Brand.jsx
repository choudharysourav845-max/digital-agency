import { useRef, useState } from "react";
import titlePhoto from "../../assets/t1.png";
import storyOne from "../../assets/l1.jpg";
import storyTwo from "../../assets/l2.jpg";
import "../../css/People.css";

export default function Brand() {
  const [isPhotoExpanded, setIsPhotoExpanded] = useState(false);
  const dragState = useRef(null);
  const wheelLocked = useRef(false);

  const startDrag = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    dragState.current = {
      x: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event) => {
    if (dragState.current) {
      const distance = event.clientX - dragState.current.x;
      if (Math.abs(distance) > 2) dragState.current.moved = true;
      event.currentTarget.scrollLeft = dragState.current.scrollLeft - distance * 1.6;
      event.preventDefault();
    }
  };

  const endDrag = (event) => {
    if (dragState.current?.moved) {
      const slider = event.currentTarget;
      const slides = [...slider.querySelectorAll(".brand-stories__slide")];
      const currentX = slider.scrollLeft + slider.clientWidth * 0.217;
      const slideIndex = slides.findIndex((slide) => slide.offsetLeft + slide.offsetWidth > currentX);
      const currentIndex = slideIndex < 0 ? slides.length - 1 : slideIndex;
      const direction = event.clientX < dragState.current.x ? 1 : -1;
      const target = slides[Math.max(0, Math.min(slides.length - 1, currentIndex + direction))];
      if (target) slider.scrollTo({ left: target.offsetLeft - slider.clientWidth * 0.217, behavior: "smooth" });
    }
    dragState.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section className="brand-stories" aria-labelledby="brand-stories-title">
      <div className="brand-stories__heading" id="brand-stories-title">
        <h2>Brands create stories.</h2>
        <div className="brand-stories__second-line">
          <span>We</span>
          <button
            className={`brand-stories__title-photo${isPhotoExpanded ? " is-expanded" : ""}`}
            type="button"
            aria-label={isPhotoExpanded ? "Close expanded team photo" : "Expand team photo"}
            aria-pressed={isPhotoExpanded}
            onClick={() => setIsPhotoExpanded((expanded) => !expanded)}
          >
            <img src={titlePhoto} alt="The team together at a celebration" />
          </button>
          <span>create brands.</span>
        </div>
      </div>

      <div className="brand-stories__gallery">
        <div
          className="brand-stories__slider"
          aria-label="Brand stories photo gallery. Drag or scroll horizontally to see more photos."
          tabIndex="0"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="brand-stories__track">
            <figure className="brand-stories__slide">
              <img src={storyOne} alt="The team enjoying an outdoor gathering" loading="lazy" draggable="false" />
            </figure>
            <figure className="brand-stories__slide">
              <img src={storyTwo} alt="The team sharing a moment together" loading="lazy" draggable="false" />
            </figure>
          </div>
        </div>
        <p className="brand-stories__caption" aria-hidden="true">Culture true to us</p>
      </div>
    </section>
  );
}
