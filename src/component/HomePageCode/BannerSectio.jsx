import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import wavesUrl from "../../assets/waves.svg";
import heroVideo from "../../assets/HeroVideo.mp4";
import "../../css/Home.css";

function BannerSectio() {
  return (
    <section className="hero-section">
      <video className="hero-video" autoPlay muted loop playsInline aria-hidden="true">
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="hero-overlay" />

      <div className="hero-copy">
        <h1>Social <span>Media</span></h1>
        <p>with Real Business Results</p>
        <a className="hero-cta" href="#contact">I Want Real Results <FaArrowRight aria-hidden="true" /></a>
      </div>

      <svg className="hero-hand" viewBox="0 0 215 344" role="img" aria-label="Lime green hand illustration">
        <path d="M50.759 4.984 50.608 185.127l-9.028 13.364-7.918 24.308-1.21 23.098L3 326.84l5.094 12.457 9.279 2.925 7.968-1.967 5.85-7.212 20.122-48.616.403 24.964 6.455 6.152 7.968.707 5.447-1.866 3.883-2.875 1.412-2.673 8.069 7.262 8.069 1.412 2.875-2.168c.403-.303 5.194-3.177 5.446-3.581.252-.403 1.967-2.975 1.967-2.975l6.354 5.648 4.085 1.866h4.287l3.581-.403 2.874-2.27 2.572-2.471 1.715-3.48.807-40.85 3.177-6.052 4.791-1.311 5.8-5.043 10.288.807 8.674 6.909 16.441 16.542 8.271 5.648 7.161 1.412 6.96-1.311 5.547-3.984 3.379-7.161 1.009-6.758-1.664-6.657-35.202-42.817-9.229-23.602-13.617-11.145-8.522-5.447-3.581-4.085L139.62 1 50.356 1.656l.201 3.278z" fill="#CEFF00" stroke="#151010" strokeWidth="4" strokeLinejoin="round" />
        <path d="M80 166c-37.5 10-50 49-49 80l-28 78c-2.5 9 3 18 12 20 8 2 16-2 19-10l20-49m70-119c27 8 43 23 49 46l30 39c8 8 8 20 0 28-7 7-18 8-26 2l-26-25c-15-10-31 2-32 17m-61-80c3 30 18 46 45 46" fill="none" stroke="#151010" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#CEFF00" stroke="#151010" strokeWidth="5">
          <rect x="51" y="252" width="27" height="66" rx="13" transform="rotate(-.2 51 252)" /><rect x="77" y="247" width="27" height="73" rx="13" transform="rotate(.2 77 247)" /><rect x="103" y="259" width="27" height="62" rx="13" transform="rotate(.2 103 259)" />
        </g>
      </svg>
      </section >

  );
}

export default BannerSectio;
















