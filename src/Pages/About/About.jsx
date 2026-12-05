// import PageHero from "../../Components/PageHero";
import OurMission from "./OurMission";
import WhyChooseUs from "./WhyChooseUs";
import Leadership from "./Leadership";

const About = () => {
    return (
        <div>
                        {/* <PageHero title="About Us" /> */}

            <WhyChooseUs></WhyChooseUs>
            <OurMission></OurMission>
            <Leadership />
        </div>
    );
};

export default About;
