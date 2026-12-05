
// import PageHero from "../../Components/PageHero";
import ContactFrom from "./ContactFrom";
import CustomerSupport from "./CustomerSupport";
import ContactLocation from "./ContactLocation";

const ContactUs = () => {
    return (
        <div>
            {/* Page Hero */}
            {/* <PageHero title="Contact Us" /> */}

            {/* Customer Support */}
            <CustomerSupport />

            {/* Contact Form */}
            <ContactFrom />

            {/* Showroom location */}
            <ContactLocation />
        </div>
    );
};

export default ContactUs;
