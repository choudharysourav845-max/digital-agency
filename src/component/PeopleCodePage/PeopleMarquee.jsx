import "../../css/People.css";

const phrases = [
  "Next-gen marketing",
  "Outstanding people",
  "Outstanding ideas",
  "Identity",
  "Culture",
  "Next-gen marketing",
];

export default function PeopleMarquee() {
  return (
    <section className="people-marquee" aria-label="Our values">
      <div className="people-marquee__viewport" aria-hidden="true">
        {phrases.map((phrase, index) => (
          <span className="people-marquee__phrase" style={{ "--phrase-index": index }} key={`${phrase}-${index}`}>
            {phrase}
          </span>
        ))}
      </div>
      <p className="visually-hidden">Next-gen marketing, Outstanding people, Outstanding ideas, Identity, Culture</p>
    </section>
  );
}
