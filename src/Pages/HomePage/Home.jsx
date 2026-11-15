import Category from "../../Components/Category";
import CategorySections from "./CategorySections";
import HeroSection from "./HeroSection";

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <Category></Category>
            <CategorySections></CategorySections>
        </div>
    );
};

export default Home;
