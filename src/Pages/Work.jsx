import HeroWork from "../component/WorkPageCode/HeroWork.jsx";
import Testimonials from "../component/HomePageCode/Testimonials";
import MarqueeService from "../component/SericeCodePage/MarqueeService.jsx";
import GetInTouch from "../component/HomePageCode/getintouch";
import Tabwork from "../component/WorkPageCode/Tabwork.jsx";


function Work(){
     return(
        <>
        <HeroWork />
        <Tabwork />
        <Testimonials />
        <MarqueeService />
        <GetInTouch />
        </>
     );
}
export default Work;
