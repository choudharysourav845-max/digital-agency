
import React from "react";
import BannerSectio from "../component/HomePageCode/BannerSectio";
import Service from "../component/HomePageCode/Service";
import ServiceMarquee from "../component/HomePageCode/servicemarquee";
import ReelSlider from "../component/HomePageCode/ReelSlider";
import Marquee from "../component/HomePageCode/Marquee";
import Logoe from "../component/HomePageCode/logoe";
import Work from "../component/HomePageCode/Work";
import NetwrokCreator from "../component/HomePageCode/NetwrokCreator";
import VideoSection from "../component/HomePageCode/VideoSection ";
import Testimonials from "../component/HomePageCode/Testimonials";
import Media from "../component/HomePageCode/Media";
import Spotify from "../component/HomePageCode/Spotify"
import LatestInsights from "../component/HomePageCode/LatestInsights"
import Hiring from "../component/HomePageCode/Hiring";
import GetInTouch from "../component/HomePageCode/getintouch";
function Home() {
 return (
     <>
      <BannerSectio />
      <ReelSlider />
      <Marquee />
      <Work />
      <VideoSection />
      <Logoe />
      <Service />
      <ServiceMarquee />
      <Testimonials />
      <NetwrokCreator />
      <Media />
      <Spotify />
      <LatestInsights />
      <Hiring />
      <GetInTouch />
    </>
  );
}

export default Home;
