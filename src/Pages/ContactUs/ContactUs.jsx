
// import PageHero from "../../Components/PageHero";
import ContactFrom from "./ContactFrom";
import CustomerSupport from "./CustomerSupport";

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
            <section className="w-full bg-white px-3 pb-8 sm:px-4 sm:pb-10 md:px-6 lg:pb-12">
                <div className="mx-auto w-full max-w-7xl overflow-hidden">
                    <iframe
                        title="Central Plaza location on Google Maps"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.8658884704323!2d91.822158!3d22.3586922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd890077a1037%3A0x94257c5a16e348c5!2sCentral%20Plaza!5e0!3m2!1sen!2sbd!4v1795804164843!5m2!1sen!2sbd"
                        className="block h-[300px] w-full border-0 sm:h-[380px] lg:h-[450px]"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                    />
                </div>
            </section>
        </div>
    );
};

export default ContactUs;
