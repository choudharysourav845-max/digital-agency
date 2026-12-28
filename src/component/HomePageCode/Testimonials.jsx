import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import "../../css/Testimonials.css";
import alexandraPhoto from "../../assets/Alexandra-Schild-.png";
import lidlLogo from "../../assets/lidl-black.svg";
import boryLogo from "../../assets/bory-tmave.png";
import lydiaPhoto from "../../assets/lydia.png";
import dmLogo from "../../assets/dm-cierne.png";
import ondrejPhoto from "../../assets/ekoprofil.png";
import ekoprofilLogo from "../../assets/ekoprofil-black.png";
import gabrielaPhoto from "../../assets/KunajG.png";
import hcaLogo from "../../assets/hca-cierne.png";
import janPhoto from "../../assets/Jan-Vakrcka-profilova-fotografia.png";
import urbanixLogo from "../../assets/urbanix-cierne.png";

const testimonials = [
  {
    quote: "We have been working with the daren&curtis for several years, collaborating on a wide range of activities. Managing TikTok and video production requires agility, solid planning, and precise coordination. The daren&curtis team consistently meets these expectations, and I especially value their client-oriented mindset and seamless communication.",
    name: "Alexandra Schild",
    role: "Online Marketing & Social Media Specialist",
    photo: alexandraPhoto,
    logo: lidlLogo,
    client: "Lidl",
  },
  {
    quote: "Our collaboration with daren & curtis is primarily built on giving content creators the creative freedom to produce social media content. This is reflected in the authentic content captured directly from the action at Bory Mall, requiring minimal post-production. Together, we succeed in delivering believable content that people love to engage with, while consistently expanding our reach to ever-growing audiences.",
    name: "Lucia Szórád",
    role: "Marketing Manager",
    logo: boryLogo,
    client: "Bory Mall",
  },
  {
    quote: "We chose daren&curtis as our partner for the launch of our TikTok profile, dm_slovensko. We relied on their expertise and creative skills in this field. From the very beginning, they provided the necessary support, covering everything from the initial launch to the creative implementation.",
    name: "Lýdia Révay",
    role: "Marketing Assistant",
    photo: lydiaPhoto,
    logo: dmLogo,
    client: "dm",
  },
  {
    quote: "We have been working with the marketing agency Daren&Curtis for two years now, and we are extremely satisfied. The main goal of our cooperation was to increase year-over-year leads and build brand awareness. Thanks to a well-set strategy and high-quality creatives, we are succeeding in meeting these goals excellently.",
    name: "Ondrej Chmurčiak",
    role: "Marketing Manager",
    photo: ondrejPhoto,
    logo: ekoprofilLogo,
    client: "EKO-PROFIL",
  },
  {
    quote: "Working with Daren gave us exactly what we were looking for, a team of experts tailored to our needs who work with real data, not gut feelings. Thanks to clearly defined monthly goals and regular weekly meetings, we have our marketing activities fully under control. A huge advantage for us is the long term nature of our collaboration. The Daren team knows the results of our past campaigns and can respond promptly to any changes. We see them as our own highly professional external team. If you’re looking for an agency that delivers real results, Daren is the right choice.",
    name: "Gabriela Kunaj",
    role: "PR Director",
    photo: gabrielaPhoto,
    logo: hcaLogo,
    client: "HCA Slovakia",
  },
  {
    quote: "We highly recommend Daren&Curtis to anyone looking for a marketing partner who takes a systematic approach, communicates clearly, and delivers measurable results. Their approach isn’t about quick fixes — it’s about consistent, diligent work that shows in the numbers over time.",
    name: "Ján Vakrčka",
    role: "Marketing Manager",
    photo: janPhoto,
    logo: urbanixLogo,
    client: "Urbanix",
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideStep, setSlideStep] = useState(0);

  useEffect(() => {
    const measureSlide = () => {
      const card = document.querySelector(".testimonial-card");
      const track = document.querySelector(".testimonials-track");
      if (!card || !track) return;
      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
      setSlideStep(card.getBoundingClientRect().width + gap);
    };

    measureSlide();
    window.addEventListener("resize", measureSlide);
    return () => window.removeEventListener("resize", measureSlide);
  }, []);

  const shift = (direction) => {
    setActiveIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="container-fluid testimonials-inner">
        <h2 id="testimonials-heading">Testimonials</h2>
        <div className="testimonials-window">
          <div className="testimonials-track" style={{ transform: `translateX(-${activeIndex * slideStep}px)` }}>
            {testimonials.map((testimonial, index) => (
              <article className="testimonial-card" key={testimonial.name} aria-label={`Testimonial ${index + 1} of ${testimonials.length}`}>
                <svg className="testimonials-item-quote" xmlns="http://www.w3.org/2000/svg" width="149" height="106" viewBox="0 0 149 106" fill="none" aria-hidden="true">
                  <path d="M34.9043 1C53.2972 1.00025 68.8076 16.0314 68.8076 35.1055C68.8076 60.1493 56.9162 77.3722 45.0625 88.3047C39.1388 93.768 33.218 97.6687 28.7773 100.204C26.5561 101.472 24.7024 102.4 23.4004 103.013C22.7493 103.319 22.2356 103.546 21.8828 103.698C21.7066 103.774 21.5708 103.832 21.4775 103.87C21.431 103.889 21.3949 103.904 21.3701 103.914C21.3577 103.919 21.3476 103.922 21.3408 103.925C21.3374 103.926 21.335 103.928 21.333 103.929C21.332 103.929 21.3306 103.929 21.3301 103.93L20.9619 103L21.3291 103.93L20.6807 104.187L20.2158 103.667L15.1973 98.0557L14.5049 97.2822L15.3037 96.6191L15.3047 96.6182C15.3056 96.6174 15.3077 96.6168 15.3096 96.6152C15.3136 96.6119 15.3191 96.6063 15.3271 96.5996C15.3435 96.586 15.3689 96.5653 15.4014 96.5381C15.4664 96.4837 15.563 96.4027 15.6885 96.2969C15.9397 96.085 16.3067 95.7736 16.7686 95.377C17.693 94.5832 18.9968 93.4476 20.5107 92.0859C23.5417 89.3597 27.4034 85.7355 30.7549 82.1201C34.1441 78.464 36.8853 74.948 37.8271 72.4209C38.3039 71.1418 38.2035 70.4337 37.9268 70.0576C37.6356 69.662 36.8481 69.211 34.9043 69.2109C15.9315 69.2109 1 53.5964 1 35.1055C1.00005 16.0423 15.9424 1 34.9043 1ZM114.096 1C132.489 1 148 16.0313 148 35.1055C148 60.1493 136.109 77.3722 124.255 88.3047C118.331 93.768 112.41 97.6687 107.97 100.204C105.749 101.472 103.895 102.4 102.593 103.013C101.942 103.319 101.428 103.546 101.075 103.698C100.899 103.774 100.762 103.832 100.669 103.87C100.623 103.889 100.587 103.904 100.562 103.914C100.55 103.919 100.54 103.922 100.533 103.925C100.53 103.926 100.527 103.928 100.525 103.929C100.524 103.929 100.523 103.929 100.522 103.93L100.154 103L100.521 103.93L99.873 104.187L99.4082 103.667L94.3896 98.0557L93.6973 97.2822L94.4961 96.6191L94.4971 96.6182C94.4979 96.6174 94.4994 96.6166 94.501 96.6152C94.505 96.6119 94.5114 96.6064 94.5195 96.5996C94.5359 96.586 94.5604 96.5652 94.5928 96.5381C94.6578 96.4837 94.7552 96.4028 94.8809 96.2969C95.1321 96.085 95.4991 95.7735 95.9609 95.377C96.8853 94.5832 98.1892 93.4476 99.7031 92.0859C102.734 89.3597 106.596 85.7355 109.947 82.1201C113.336 78.464 116.078 74.948 117.02 72.4209C117.496 71.1418 117.396 70.4337 117.119 70.0576C116.828 69.662 116.04 69.2109 114.096 69.2109C95.1231 69.2107 80.1924 53.5963 80.1924 35.1055C80.1924 16.0425 95.1341 1.00024 114.096 1Z" stroke="#90D4EE" strokeOpacity="0.5" strokeWidth="2" />
                </svg>
                <p className="testimonial-quote">{testimonial.quote}</p>
                <div className="testimonial-attribution">
                  {testimonial.photo ? (
                    <img className="testimonial-avatar" src={testimonial.photo} alt="" />
                  ) : (
                    <span className="testimonial-avatar testimonial-avatar-placeholder" aria-hidden="true">
                      {testimonial.name.split(" ").map((part) => part[0]).join("")}
                    </span>
                  )}
                  <div className="testimonial-person">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                  {testimonial.logo && <img className="testimonial-client-logo" src={testimonial.logo} alt={`${testimonial.client} logo`} />}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="testimonials-controls">
          <Link className="testimonials-cta" to="/contact">I’m Interested <FaArrowRight aria-hidden="true" /></Link>
          <div className="testimonials-progress" role="progressbar" aria-label="Testimonial position" aria-valuemin={1} aria-valuemax={testimonials.length} aria-valuenow={activeIndex + 1}>
            <span style={{ width: `${100 / testimonials.length}%`, transform: `translateX(${activeIndex * 100}%)` }} />
          </div>
          <div className="testimonials-buttons">
            <button type="button" aria-label="Previous testimonial" onClick={() => shift(-1)}><FaArrowLeft /></button>
            <button type="button" aria-label="Next testimonial" onClick={() => shift(1)}><FaArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
