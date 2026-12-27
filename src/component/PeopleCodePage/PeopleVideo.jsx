import { useRef, useState } from "react";
import poster from "../../assets/video-img.jpg";
import video from "../../assets/video-play.mp4";
import "../../css/People.css";

export default function PeopleVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const playVideo = async () => {
    setPlaying(true);
    try {
      await videoRef.current?.play();
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section className={`people-video ${playing ? "is-playing" : ""}`} aria-label="People video">
      <img className="people-video__poster" src={poster} alt="A creator in front of a Lidl store" />
      <video ref={videoRef} className="people-video__media" src={video} controls playsInline preload="none" aria-label="People video" />
      {!playing && (
        <button className="people-video__play" type="button" onClick={playVideo} aria-label="Play video">
          <span aria-hidden="true" />
        </button>
      )}
      <div className="people-video__honors" aria-hidden="true"><strong>W.</strong><span>Honors</span></div>
    </section>
  );
}
