import ServiceHero from "../component/SericeCodePage/ServiceHero.jsx";
import ServiceData from "../component/SericeCodePage/ServiceData.jsx";
import ServiceSocialMedia from "../component/SericeCodePage/ServiceSocialMedia.jsx";
import Strategy from "../component/SericeCodePage/Strategy.jsx";
import Creative from "../component/SericeCodePage/creative.jsx";
import Production from "../component/SericeCodePage/production.jsx";
import Performence from "../component/SericeCodePage/Performence.jsx";
import Superpower from "../component/SericeCodePage/Superpower.jsx";
import MarqueeService from "../component/SericeCodePage/MarqueeService.jsx";
import GetInTouch from "../component/HomePageCode/getintouch";

export default function ServicePage() {
  return (
    <>
      <ServiceHero />
      <ServiceData />
      <ServiceSocialMedia />
     
      <Strategy />
      <Creative />
      <Production />
      <Performence />
       <Superpower />
      <MarqueeService />
       <GetInTouch />
    </>
  );
}
