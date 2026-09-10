import Category from "../../Components/Category";
import Clothes from "./Clothes";
import Cosmetic from "./Cosmetic";
import HeroSection from "./HeroSection";
import Plants from "./Plants";
import SeedSProducts from "./SeedSProducts/SeedSProducts";
import Toys from "./Toys";
import Vegetables from "./Vegetables";

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <Category></Category>
            <SeedSProducts></SeedSProducts>
            <Plants></Plants>
            <Vegetables></Vegetables>
            <Toys></Toys>
            <Clothes></Clothes>
            <Cosmetic></Cosmetic>
        </div>
    );
};

export default Home;