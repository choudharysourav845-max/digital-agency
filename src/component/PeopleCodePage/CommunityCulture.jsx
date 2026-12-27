import c1Image from "../../assets/c1.png";
import c1Video from "../../assets/c1.mp4";
import c2Image from "../../assets/c2.png";
import c2Video from "../../assets/c2.mp4";
import c3Image from "../../assets/c3.jpg";
import c3Video from "../../assets/c3.mp4";
import c4Image from "../../assets/c4.png";
import c4Video from "../../assets/c4.mp4";
import c5Image from "../../assets/c5.png";
import c5Video from "../../assets/c5.mp4";
import c6Image from "../../assets/c6.png";
import c6Video from "../../assets/c6.mp4";
import c7Image from "../../assets/c7.png";
import c7Video from "../../assets/c7.mp4";
import c8Image from "../../assets/c8.jpg";
import c8Video from "../../assets/c8.mp4";
import "../../css/PeopleCommunity.css";

const mediaColumns = [
  { image: c1Image, video: c1Video },
  { image: c2Image, video: c2Video },
  { image: c3Image, video: c3Video },
  { image: c4Image, video: c4Video },
  { image: c5Image, video: c5Video },
  { image: c6Image, video: c6Video },
  { image: c7Image, video: c7Video },
  { image: c8Image, video: c8Video },
];

function MediaColumn({ item, index }) {
  const image = <img className="community-culture__image" src={item.image} alt="" loading="lazy" />;
  const video = (
    <video className="community-culture__video" src={item.video} autoPlay muted loop playsInline preload="metadata" />
  );

  return (
    <div className="community-culture__column">
      {index % 2 === 0 ? <>{image}{video}</> : <>{video}{image}</>}
    </div>
  );
}

function MediaSet({ duplicate = false }) {
  return (
    <div className="community-culture__set" aria-hidden={duplicate ? "true" : undefined}>
      {mediaColumns.map((item, index) => (
        <MediaColumn item={item} index={index} key={`community-${duplicate ? "copy-" : ""}${index}`} />
      ))}
    </div>
  );
}

export default function CommunityCulture() {
  return (
    <section className="community-culture" aria-labelledby="community-culture-title">
      <div className="community-culture__intro">
        <h2 id="community-culture-title">Community. Identity.<br />Culture.</h2>
        <p>This is our culture – no filters, just us. Here’s a glimpse into daily moments from our social profiles.</p>
      </div>

      <div className="community-culture__window">
        <div className="community-culture__track">
          <MediaSet />
          <MediaSet duplicate />
        </div>
      </div>
    </section>
  );
}
