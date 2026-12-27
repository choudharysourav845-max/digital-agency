import "../../css/SocialFirst.css";
import img1 from "../../assets/img-1.jpg";
import img2 from "../../assets/img-2.jpg";
import img3 from "../../assets/img-3.jpg";
import img4 from "../../assets/img-4.jpg";
import img5 from "../../assets/img-5.jpg";
import img6 from "../../assets/img-6.jpg";
import img7 from "../../assets/img-7.jpg";
import img8 from "../../assets/img-8.jpg";
import img9 from "../../assets/img-9.jpg";
import hover1 from "../../assets/h1.jpg";
import hover2 from "../../assets/h2.jpg";
import hover3 from "../../assets/h3.jpg";
import hover4 from "../../assets/h4.jpg";
import hover5 from "../../assets/h5.jpg";
import hover6 from "../../assets/h6.jpg";
import hover7 from "../../assets/h7.jpg";
import hover8 from "../../assets/h8.jpg";
import hover9 from "../../assets/h9.jpg";

const portraits = [
  [img1, hover1], [img2, hover2], [img3, hover3],
  [img4, hover4], [img5, hover5], [img6, hover6],
  [img7, hover7], [img8, hover8], [img9, hover9],
];

const people = [
  { name: "Jakub Čech", role: "CEO" },
  { name: "Michal Salva", role: "Creative Director" },
  { name: "Adam Mészáros", role: "Strategy Director, Head of Idea & Copy" },
  { name: "Daniela Schmidt", role: "HR Specialist" },
  { name: "Matúš Kováč", role: "Head of Art & Design" },
  { name: "Buba Mikušová", role: "Head of TikTok" },
  { name: "Nina Čepková", role: "Head of Social" },
  { name: "Marek Šugra", role: "Head of Production" },
  { name: "Roland Čech", role: "Business Development Manager" },
];

export default function SocialFirst() {
  return (
    <section className="social-first" aria-labelledby="social-first-title">
      <div className="container-fluid">
        <header className="social-first__intro">
          <h2 id="social-first-title">Social-first = people first</h2>
          <p>We’re always growing, evolving, and pushing boundaries… but it all starts with the people who shape daren&amp;curtis. Get to know our team leads and thinkers who keep the ideas flowing.</p>
        </header>

        <div className="social-first__grid">
          {people.map((person, index) => {
            const number = index + 1;
            return (
              <article className="social-first__card" key={person.name}>
                <div className="social-first__image-wrap">
                  <img className="social-first__image" src={portraits[index][0]} alt={person.name} loading="lazy" />
                  <img className="social-first__image social-first__image--hover" src={portraits[index][1]} alt="" loading="lazy" />
                </div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            );
          })}
        </div>
        <p className="social-first__more">a mnoho ďalších...</p>
      </div>
    </section>
  );
}
