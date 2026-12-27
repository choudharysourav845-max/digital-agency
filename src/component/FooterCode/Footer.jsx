import {
  FaArrowRight,
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSpotify,
  FaTiktok,
} from "react-icons/fa6";
import FooterMark from "../../assets/Footer-1.svg";
import GooglePartner from "../../assets/google.png";
import MergadoPartner from "../../assets/mergado.png";
import PinterestPartner from "../../assets/pinterest.png";
import waves from "../../assets/waves.svg";
import "../../css/Footer.css";

const services = [
  "Marketing na kľúč pre rastúce firmy",
  "Marketing pre kliniky a zdravotníctvo",
  "Rast na sociálnych sieťach",
  "Kvalitné leady pre zvýšenie predaja",
  "Ziskový rast e-shopu",
  "AI Search Optimalizácia",
];

const socials = [
  { name: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/" },
  { name: "TikTok", Icon: FaTiktok, href: "https://www.tiktok.com/" },
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "https://www.linkedin.com/" },
  { name: "Facebook", Icon: FaFacebookF, href: "https://www.facebook.com/" },
  { name: "Spotify", Icon: FaSpotify, href: "https://open.spotify.com/" },
];

function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      
      <div className="container-fluid site-footer__inner">
        <div className="site-footer__columns">
          <section className="site-footer__services" aria-labelledby="footer-services-title">
            <h2 id="footer-services-title">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service}>
                  <a href="#contact">
                    <span className="site-footer__service-arrow" aria-hidden="true">›</span>
                    <span className="site-footer__service-text">{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="site-footer__newsletter" aria-labelledby="footer-newsletter-title">
            <h2 id="footer-newsletter-title">Don&apos;t Miss Out!</h2>
            <p>Subscribe to our newsletter</p>
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="site-footer__subscribe-row">
                <label className="visually-hidden" htmlFor="footer-email">Your email address</label>
                <input id="footer-email" type="email" placeholder="Your email address" required />
                <button type="submit">Subscribe <FaArrowRight aria-hidden="true" /></button>
              </div>
              <label className="site-footer__consent">
                <input type="checkbox" required />
                <span>I agree to the processing of personal data (GDPR)</span>
              </label>
            </form>
          </section>

          <section className="site-footer__social" aria-labelledby="footer-social-title">
            <h2 id="footer-social-title">Connect With Us</h2>
            <div className="site-footer__social-links">
              {socials.map(({ name, Icon, href }) => (
                <a href={href} key={name} aria-label={name} target="_blank" rel="noreferrer">
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
            <button
              className="site-footer__back-to-top"
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <svg viewBox="0 0 150 150" aria-hidden="true">
                <defs><path id="footer-circle-path" d="M75,75 m-53,0 a53,53 0 1,1 106,0 a53,53 0 1,1 -106,0" /></defs>
                <text><textPath href="#footer-circle-path">TAKE ME TO THE TOP • TAKE ME TO THE TOP •</textPath></text>
              </svg>
              <span><FaArrowUp aria-hidden="true" /></span>
            </button>
          </section>
        </div>

        <div className="site-footer__partners" aria-label="Our certifications and partners">
          <div className="site-footer__partner site-footer__partner--association">
            <img src={FooterMark} alt="Association of Digital Marketing Agencies" />
          </div>
          <div className="site-footer__partner">
            <img src={GooglePartner} alt="Google Partner" />
            <p>We are a certified Google Partner</p>
          </div>
          <div className="site-footer__partner site-footer__partner--mergado">
            <img src={MergadoPartner} alt="Mergado Silver Certified Partner" />
            <p>We are a Silver Certified Partner of Mergado</p>
          </div>
          <div className="site-footer__partner">
            <img src={PinterestPartner} alt="Pinterest Certified Media Buyer" />
            <p>We hold a Pinterest Media Buyer Certification</p>
          </div>
        </div>

        <div className="site-footer__legal">
          <span>© 2026 daren &amp; curtis s.r.o.</span><i />
          <span>Social First Digital Agency</span><i />
          <span>All rights reserved</span><i />
          <a href="#cookies">Cookies</a><i />
          <a href="#privacy">Privacy policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
