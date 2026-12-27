import HeroCareer from "../component/CareerCodePage/HeroCareer";
import Opening from "../component/CareerCodePage/opening";
import CareerBackground from "../component/CareerCodePage/background";
import Creative from "../component/CareerCodePage/Creative";
import Brand from "../component/PeopleCodePage/Brand";
import ServiceMarquee from "../component/HomePageCode/servicemarquee";
import Hiring from "../component/HomePageCode/Hiring";
import GetInTouch from "../component/HomePageCode/getintouch";
import Gif from "../component/CareerCodePage/Gif";

export default function Career() {
  return (
    <main className="career-page">
      <HeroCareer />
      <Opening />
      <Gif />
      <CareerBackground />
      <Creative />
      <Brand />
      <ServiceMarquee />
      <Hiring />
      <GetInTouch />
    </main>
  );s
}
