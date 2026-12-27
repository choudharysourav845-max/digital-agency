import React, { useCallback, useEffect, useRef, useState } from "react";
import "../../css/Home.css";
import video1 from "../../assets/slidervideo1.mp4";
import video2 from "../../assets/slidervideo2.mp4";
import video3 from "../../assets/slidervideo3.mp4";
import video4 from "../../assets/slidervideo4.mp4";
import video5 from "../../assets/slidervideo5.mp4";
import video6 from "../../assets/slidervideo6.mp4";
import radomaLogo from "../../assets/radoma-logo-1.png";
import tetaLogo from "../../assets/teta-logo.png";
import yitLogo from "../../assets/yit.png";
import perlickaLogo from "../../assets/perlicka-logo.png";
import urbanixLogo from "../../assets/urbanix-logo.png";

const reels = [
  { name: "Lidl", stat: "8,1 M", label: "views", mark: "Lidl", color: "#e31e24" },
  { name: "Bory", stat: "930 K", label: "views", mark: "BORY", color: "#253b83" },
  { name: "Radoma", stat: "631 K", label: "views", video: video1, mark: "RADOMA", logo: radomaLogo, color: "#ec174c", description: "On TikTok, It's important to build a relationship with our followers, understand their interests, and show them content they can relate to.", backStats: [["631 K", "likes"], ["41 K", "likes"], ["200", "comments"], ["2.6 K", "shares"]] },
  { name: "Teta", stat: "2,3 M", label: "views", video: video2, mark: "teta", logo: tetaLogo, color: "#e74689" },
  { name: "YIT", stat: "38", label: "leads", video: video3, mark: "YIT", logo: yitLogo, color: "#00a9e0", description: "Through campaigns on Meta, we generate demand for B2B clients as well, such as YIT.", backStats: [["38", "leads"], ["19,04 €", "CPO"]] },
  { name: "Perlička", stat: "150", label: "purchases", video: video4, mark: "✿", logo: perlickaLogo, color: "#ec2588" },
  { name: "Urbanix", stat: "58", label: "leads", video: video5, mark: "URBANIX", logo: urbanixLogo, color: "#288846" },
  { name: "Perlička", stat: "314", label: "purchases", video: video6, mark: "✿", logo: perlickaLogo, color: "#ec2588" },
];

function ReachBubble() {
  return (
    <svg className="reach-bubble" xmlns="http://www.w3.org/2000/svg" width="322" height="237" viewBox="0 0 322 237" fill="none" role="img" aria-labelledby="reach-title">
      <title id="reach-title">Overall Video Reach Count of Our Clients: 159 078 250</title>
      <path d="M232.68 174.395C231.494 175.609 231.014 177.486 231.607 179.18M247.854 70.7293C247.784 70.6163 247.713 70.5034 247.643 70.3905M248.489 71.9856C248.433 71.8585 248.377 71.7315 248.32 71.6044M263.734 157.583C264.384 161.818 262.351 165.911 258.949 167.93C262.351 165.925 264.384 161.818 263.734 157.583ZM263.734 157.583L249.167 74.3993C249.139 74.2441 249.111 74.1029 249.082 73.9476M251.143 170.005L256.055 169.045C256.366 168.988 256.662 168.904 256.959 168.819M251.016 212.338L236.717 188.031M30.5858 213.382C30.4587 213.396 30.3458 213.425 30.2188 213.439C30.3458 213.425 30.4587 213.411 30.5858 213.382ZM30.5858 213.382L174.933 184.996M174.933 184.996C175.201 184.939 175.469 184.925 175.737 184.925C175.469 184.925 175.201 184.953 174.933 184.996ZM21.7776 209.938C21.8482 210.037 21.9187 210.122 21.9893 210.206M21.707 209.839C21.707 209.839 21.6505 209.769 21.6223 209.726L34.4676 227.837C34.5805 228.006 34.7075 228.161 34.8346 228.317C34.8346 228.331 34.8628 228.345 34.8769 228.373C35.004 228.514 35.1169 228.655 35.2439 228.797C35.258 228.825 35.2863 228.839 35.3004 228.867C35.4274 228.994 35.5545 229.135 35.6956 229.262C35.7239 229.291 35.738 229.305 35.7662 229.333C35.9074 229.46 36.0344 229.573 36.1897 229.7C36.2038 229.714 36.232 229.728 36.2603 229.756C36.3167 229.799 36.3591 229.841 36.4155 229.884C36.4861 229.94 36.5708 229.996 36.6414 230.053C36.6696 230.081 36.712 230.095 36.7402 230.123C36.8955 230.236 37.0507 230.335 37.206 230.42C37.2484 230.448 37.2766 230.462 37.3189 230.49C37.446 230.561 37.573 230.632 37.7001 230.702C37.7424 230.73 37.7989 230.759 37.8412 230.773C37.9965 230.843 38.1518 230.928 38.3212 230.985C38.3212 230.985 38.3494 230.985 38.3635 230.999C38.5329 231.069 38.7164 231.14 38.8858 231.196C38.9422 231.21 38.9846 231.225 39.041 231.239C39.1822 231.281 39.3234 231.323 39.4645 231.366C39.5069 231.366 39.5633 231.394 39.6057 231.408C39.7892 231.45 39.9727 231.493 40.1562 231.535C40.1844 231.535 40.2126 231.535 40.255 231.549C40.4103 231.577 40.5655 231.606 40.7349 231.62C40.7914 231.62 40.8479 231.62 40.9043 231.634C41.0596 231.648 41.2149 231.662 41.3701 231.662C41.4125 231.662 41.4407 231.662 41.4831 231.662C41.6807 231.662 41.8642 231.662 42.0618 231.662C42.1042 231.662 42.1606 231.662 42.203 231.662C42.3582 231.662 42.5135 231.634 42.6547 231.62C42.7111 231.62 42.7676 231.62 42.8241 231.606C43.0217 231.577 43.2193 231.549 43.4169 231.507L187.764 203.12C188.484 202.979 189.218 203.036 189.895 203.29L263.847 230.462L244.805 198.095C243.253 195.441 244.763 191.912 247.713 191.334L268.887 187.169C273.954 186.167 277.384 181.043 276.566 175.708L261.998 92.5239C261.758 90.9288 261.165 89.5031 260.318 88.3174L247.473 70.207C247.473 70.207 247.558 70.3199 247.6 70.3764C245.624 67.4403 242.152 65.8452 238.524 66.551L13.0541 110.86C7.98656 111.862 4.55645 116.986 5.37516 122.322L19.9425 205.506C20.1966 207.143 20.8177 208.611 21.707 209.839ZM231.649 179.279C231.692 179.378 231.734 179.491 231.777 179.589C231.734 179.491 231.678 179.378 231.649 179.279ZM248.094 71.1527C248.024 71.0398 247.967 70.9128 247.897 70.7998C247.967 70.9128 248.038 71.0398 248.094 71.1527ZM248.306 71.5762C248.25 71.4492 248.193 71.3362 248.122 71.2233C248.179 71.3362 248.25 71.4633 248.306 71.5762ZM248.673 72.4514C248.631 72.3243 248.574 72.1973 248.518 72.0561C248.574 72.1832 248.617 72.3102 248.673 72.4514ZM248.842 72.9313C248.8 72.7902 248.758 72.6631 248.701 72.522C248.744 72.649 248.8 72.7902 248.842 72.9313ZM248.955 73.3689C248.913 73.2277 248.885 73.0866 248.842 72.9454C248.885 73.0866 248.927 73.2277 248.955 73.3689ZM249.082 73.8629C249.054 73.7218 249.026 73.5806 248.984 73.4395C249.012 73.5806 249.054 73.7218 249.082 73.8629ZM256.987 168.805C257.368 168.692 257.721 168.551 258.074 168.382C257.721 168.537 257.354 168.678 256.987 168.805ZM29.9788 213.467C29.9788 213.467 29.9364 213.467 29.9223 213.467C29.9364 213.467 29.9647 213.467 29.9788 213.467ZM28.5249 213.538C28.5672 213.538 28.6096 213.538 28.6519 213.538C28.6096 213.538 28.5813 213.538 28.539 213.538H28.5249ZM28.0449 213.495C28.0449 213.495 28.0308 213.495 28.0167 213.495C28.0167 213.495 28.0449 213.495 28.0591 213.495H28.0449ZM26.7604 213.283C26.7604 213.283 26.6898 213.269 26.6616 213.255C26.7039 213.255 26.7463 213.283 26.7886 213.283C26.7886 213.283 26.7886 213.283 26.7745 213.283H26.7604ZM25.49 212.86C25.49 212.86 25.4618 212.846 25.4335 212.832C25.4759 212.846 25.5182 212.874 25.5606 212.888H25.5323C25.5323 212.888 25.5041 212.888 25.49 212.874V212.86ZM25.0101 212.634C25.0101 212.634 24.9818 212.62 24.9677 212.606C24.9959 212.606 25.0101 212.634 25.0383 212.634C25.0383 212.634 25.0383 212.634 25.0242 212.634H25.0101ZM23.8949 211.985C23.8949 211.985 23.8385 211.943 23.8102 211.914C23.8526 211.943 23.8949 211.971 23.9373 211.999C23.9373 211.999 23.909 211.985 23.909 211.971L23.8949 211.985ZM23.4009 211.618C23.4009 211.618 23.3726 211.59 23.3444 211.575C23.3726 211.59 23.4009 211.618 23.415 211.632C23.415 211.632 23.4009 211.632 23.3868 211.618H23.4009ZM22.8504 211.138C22.8504 211.138 22.8363 211.11 22.8221 211.11C22.8504 211.138 22.8786 211.166 22.9068 211.194C22.8927 211.18 22.8645 211.166 22.8504 211.152V211.138ZM22.3987 210.686C22.4269 210.729 22.4692 210.757 22.4975 210.799C22.4975 210.799 22.4692 210.771 22.4551 210.757C22.441 210.729 22.4128 210.714 22.3987 210.686Z" stroke="#2A2627" strokeWidth="9.88097" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35.5121 229.375C35.5121 229.375 35.4697 229.333 35.4415 229.305C35.3145 229.178 35.1733 229.051 35.0463 228.91C35.018 228.881 35.0039 228.867 34.9898 228.839C34.8628 228.698 34.7357 228.557 34.6228 228.415C34.6228 228.401 34.5946 228.387 34.5804 228.359C34.4534 228.204 34.3264 228.048 34.2134 227.879L21.3682 209.769C21.4811 209.938 21.6081 210.093 21.7352 210.249C21.7352 210.263 21.7634 210.277 21.7775 210.305C21.9046 210.446 22.0175 210.587 22.1445 210.729C22.1586 210.757 22.1869 210.771 22.201 210.799C22.328 210.926 22.4551 211.067 22.5962 211.194C22.6245 211.223 22.6386 211.237 22.6668 211.265C22.808 211.392 22.935 211.505 23.0903 211.632C23.1044 211.646 23.1326 211.66 23.1467 211.688C23.2738 211.787 23.4008 211.886 23.542 211.985C23.5702 212.013 23.6126 212.027 23.6408 212.055C23.7961 212.168 23.9513 212.267 24.1066 212.352C24.149 212.38 24.1772 212.394 24.2195 212.422C24.3466 212.493 24.4736 212.564 24.6007 212.634C24.643 212.662 24.6995 212.691 24.7418 212.705C24.8971 212.775 25.0524 212.86 25.2217 212.916C25.2217 212.916 25.25 212.916 25.2641 212.931C25.4335 213.001 25.617 213.072 25.7864 213.128C25.8428 213.142 25.8852 213.156 25.9416 213.171C26.0828 213.213 26.224 213.255 26.3651 213.298C26.4075 213.298 26.4639 213.326 26.5063 213.34C26.6898 213.382 26.8733 213.425 27.0568 213.467C27.085 213.467 27.1132 213.467 27.1415 213.481C27.2967 213.509 27.4661 213.538 27.6214 213.552C27.6779 213.552 27.7343 213.552 27.7908 213.566C27.9461 213.58 28.1013 213.594 28.2566 213.594C28.299 213.594 28.3272 213.594 28.3695 213.594C28.5672 213.594 28.7507 213.594 28.9483 213.594C28.9906 213.594 29.0471 213.594 29.0894 213.594C29.2447 213.594 29.4 213.566 29.5553 213.552C29.6117 213.552 29.6682 213.552 29.7246 213.538C29.9223 213.509 30.1199 213.481 30.3175 213.439L174.664 185.052C175.384 184.911 176.118 184.967 176.796 185.222L250.748 212.394L231.706 180.027C230.153 177.373 231.664 173.844 234.614 173.266L255.787 169.101C260.855 168.099 264.285 162.975 263.466 157.639L248.899 74.4558C248.659 72.8607 248.066 71.435 247.219 70.2493L260.064 88.3597C260.911 89.5596 261.504 90.9853 261.744 92.5662L276.311 175.75C277.13 181.086 273.686 186.224 268.632 187.212L247.459 191.376C244.523 191.955 242.998 195.498 244.551 198.137L263.593 230.505L189.641 203.332C188.964 203.078 188.23 203.021 187.51 203.163L43.1628 231.549C42.9652 231.592 42.7675 231.62 42.5699 231.648C42.5134 231.648 42.457 231.648 42.4005 231.662C42.2452 231.676 42.09 231.69 41.9347 231.704C41.8924 231.704 41.8359 231.704 41.7935 231.704C41.5959 231.704 41.4124 231.704 41.2148 231.704C41.1725 231.704 41.1442 231.704 41.1019 231.704C40.9466 231.704 40.7913 231.69 40.6361 231.676C40.5796 231.676 40.5231 231.676 40.4667 231.662C40.3114 231.648 40.142 231.62 39.9867 231.592C39.9585 231.592 39.9303 231.592 39.8879 231.577C39.7044 231.549 39.5209 231.507 39.3374 231.45C39.2951 231.45 39.2386 231.422 39.1963 231.408C39.0551 231.366 38.9139 231.323 38.7728 231.281C38.7163 231.267 38.674 231.253 38.6175 231.239C38.434 231.182 38.2646 231.112 38.0952 231.041C38.0952 231.041 38.067 231.041 38.0529 231.027C37.8976 230.956 37.7423 230.886 37.573 230.815C37.5306 230.787 37.4741 230.773 37.4318 230.745C37.3048 230.674 37.1777 230.603 37.0507 230.533C37.0083 230.505 36.9801 230.491 36.9378 230.462C36.7825 230.363 36.6272 230.265 36.4719 230.166C36.4437 230.138 36.4014 230.123 36.3731 230.095C36.2884 230.039 36.2179 229.982 36.1473 229.926C36.0908 229.884 36.0485 229.841 35.992 229.799C35.9638 229.785 35.9497 229.771 35.9214 229.742C35.7803 229.629 35.6391 229.502 35.498 229.375H35.5121Z" fill="#0039FF" />
      <path d="M12.7997 110.931C7.73217 111.933 4.30205 117.057 5.12076 122.393L19.6881 205.576C20.5069 210.912 25.278 214.427 30.3314 213.439L174.678 185.052C175.398 184.911 176.132 184.967 176.81 185.222L250.762 212.394L231.72 180.027C230.167 177.373 231.677 173.844 234.628 173.266L255.801 169.101C260.869 168.099 264.299 162.975 263.48 157.639L248.913 74.4558C248.094 69.1201 243.323 65.6053 238.269 66.5933L12.7997 110.931Z" fill="#BEFC00" />
      <path d="M301.028 23.0041L272.783 56.4159" stroke="#0039FF" strokeWidth="2.82314" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M255.844 2L258.737 47.8195" stroke="#0039FF" strokeWidth="2.82314" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M277.102 72.0278L319.689 71.1385" stroke="#0039FF" strokeWidth="2.82314" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(-5 -8) rotate(-10 140 160)">
        <text className="reach-bubble-heading" x="140" y="139" textAnchor="middle">Overall Video Reach</text>
        <text className="reach-bubble-heading" x="140" y="157" textAnchor="middle">Count of Our Clients</text>
        <text className="reach-bubble-number" x="140" y="185" textAnchor="middle">159 078 250</text>
      </g>
    </svg>
  );
}

function ReelSlider() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const updateProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    track.addEventListener("scroll", updateProgress, { passive: true });
    const observer = new ResizeObserver(updateProgress);
    observer.observe(track);
    updateProgress();
    return () => {
      track.removeEventListener("scroll", updateProgress);
      observer.disconnect();
    };
  }, [updateProgress]);

  const move = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".reel-card");
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    track.scrollBy({ left: direction * ((card?.getBoundingClientRect().width || track.clientWidth / 5) + gap), behavior: "smooth" });
  };

  return (
    <section className="reel-slider-section" aria-label="Featured video reels">
      <div className="waves-sp" aria-hidden="true" />
      <div className="reel-slider-inner">
        <div className="reel-track" ref={trackRef}>
          {reels.map((reel, index) => (
            <article className="reel-card" key={`${reel.name}-${index}`} aria-label={`${reel.name} campaign reel`}>
              <div className="reel-card-inner">
                <div className="reel-face reel-front">
                  {reel.video && <video
                      src={reel.video}
                      autoPlay
                      muted
                      defaultMuted
                      loop
                      playsInline
                      preload="auto"
                      onLoadedData={(event) => event.currentTarget.play().catch(() => {})}
                    />}
                  {reel.video && <div className="reel-front-shade" />}
                  {!reel.video && <div className="reel-video-unavailable" role="status">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3M5 4l15 16" /></svg>
                    <span>Video unavailable</span>
                  </div>}
                  <div className="reel-front-meta">
                    <span className="reel-mark" style={{ "--brand-color": reel.color }}>{reel.logo ? <img src={reel.logo} alt={`${reel.name} logo`} /> : reel.mark}</span>
                    <span className="reel-stat"><strong>{reel.stat}</strong><small>{reel.label}</small></span>
                  </div>
                </div>
                <div className="reel-face reel-back">
                  {reel.logo ? <img className="reel-back-logo" src={reel.logo} alt={`${reel.name} logo`} /> : <span className="reel-back-wordmark" style={{ "--brand-color": reel.color }}>{reel.mark}</span>}
                  <div className="reel-back-scroll">
                    <p>{reel.description || "Creative social campaigns that connect brands with people and turn attention into meaningful results."}</p>
                    <div className="reel-back-stats">
                      {(reel.backStats || [[reel.stat, reel.label]]).map(([value, label]) => <span key={`${value}-${label}`}><strong>{value}</strong>{label && <small>{label}</small>}</span>)}
                    </div>
                  </div>
                  <button className="reel-back-arrow" type="button" aria-label={`Explore ${reel.name}`} onClick={(event) => event.currentTarget.closest(".reel-card").classList.toggle("is-flipped")}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                  </button>
                </div>
              </div>
g            </article>
          ))}
        </div>
        <div className="reel-navigation" aria-label="Reel slider navigation">
          <a className="reel-work-link" href="#work">Our Work <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg></a>
          <div className="reel-progress" role="progressbar" aria-label="Slider position" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress * 100)}><span style={{ left: `${progress < 0.01 ? 0 : progress * 82}%` }} /></div>
          <div className="reel-nav-buttons">
            <button type="button" aria-label="Previous videos" onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg></button>
            <button type="button" aria-label="Next videos" onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg></button>
          </div>
        </div>
        <div className="reel-bottom-copy">
          <div className="reel-bottom-title"><h2>Why Social-first?</h2><ReachBubble /></div>
          <p>Social is where life happens, especially for today’s generations. We see it as a chance to connect brands with people in real time, in real life. Let’s Make You Stand Out!</p>
        </div>
      </div>
    </section>
  );
}

export default ReelSlider;
