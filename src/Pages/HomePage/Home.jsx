import Category from "../../Components/Category";
import CategorySections from "./CategorySections";
import HeroSection from "./HeroSection";
import ServicesSection from "../Services/ServicesSection";

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <Category></Category>
            <ServicesSection />
            <CategorySections></CategorySections>
        </div>
    );
};

export default Home;
