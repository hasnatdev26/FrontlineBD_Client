import Category from "../../Components/Category";
import AboutOurCompany from "./AboutOurCompany";
import HeroSection from "./HeroSection";
import OurCertifications from "./OurCertifications";
import OurStory from "./OurStory";
import Vendors from "./Vendors";
import ContactFrom from "../ContactUs/ContactFrom";
import ContactLocation from "../ContactUs/ContactLocation";

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <Category></Category>
            <AboutOurCompany />
            <OurCertifications />
            <OurStory />
            <Vendors />
            <ContactFrom />
            <ContactLocation />
        </div>
    );
};

export default Home;
