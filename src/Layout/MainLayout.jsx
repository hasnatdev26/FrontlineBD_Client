import { Outlet } from "react-router-dom";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import ScrollToTop from "../Components/ScrollToTop";
import Seo from "../Components/Seo";

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <Seo />
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;
