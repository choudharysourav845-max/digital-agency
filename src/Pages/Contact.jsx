import ContactHero from "../component/ContactPageCode/ContactHero";
import ContactVision from "../component/ContactPageCode/Conatctvision";
import ContactInfo from "../component/ContactPageCode/conatctInfo";
import ContactMap from "../component/ContactPageCode/map";
import Contactinsight from "../component/HomePageCode/getintouch";


function Contact(){
    return(
        <>
        <main className="contact-page">
          <ContactHero />
          <ContactVision />
          <ContactInfo />
          <ContactMap />
          <Contactinsight />
        </main>
        </>

    );
}
export default Contact;
