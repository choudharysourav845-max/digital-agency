import HeroPeople from "../component/PeopleCodePage/HeroPeople";
import PeopleCulture from "../component/PeopleCodePage/Text";
import PeopleVideo from "../component/PeopleCodePage/PeopleVideo";
import PeopleMarquee from "../component/PeopleCodePage/PeopleMarquee";
import PeopleTeam from "../component/PeopleCodePage/PeopleTeam";
import CommunityCulture from "../component/PeopleCodePage/CommunityCulture";
import SocialFirst from "../component/PeopleCodePage/SocialFirst";
import ServiceMarquee from "../component/HomePageCode/servicemarquee";
import Brand from "../component/PeopleCodePage/Brand";

import Hiring from "../component/HomePageCode/Hiring";
import GetInTouch from "../component/HomePageCode/getintouch";
function People() {
  return (
    <>
      <HeroPeople />
      <PeopleCulture />
      <PeopleVideo />
      <PeopleMarquee />
      <PeopleTeam />
      <CommunityCulture />
      <SocialFirst />
      <ServiceMarquee />
      <Brand />
      <Hiring />
      <GetInTouch />
    </>
  );
}

export default People;
