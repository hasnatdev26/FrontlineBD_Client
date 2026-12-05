import { Outlet } from "react-router-dom";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import ScrollToTop from "../Components/ScrollToTop";
import Seo from "../Components/Seo";
import WhatsAppFloat from "../Shared/WhatsAppFloat";
import ScrollProgress from "../Components/ScrollProgress";

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <ScrollProgress />
            <Seo />
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
            <WhatsAppFloat />
        </div>
    );
};

export default MainLayout;
