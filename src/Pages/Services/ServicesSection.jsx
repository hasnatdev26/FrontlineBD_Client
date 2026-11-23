import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ServiceImage from "./ServiceImage";
import { services } from "./servicesData";

const ServicesSection = () => {
    return (
        <section id="services" className="w-full px-4 pb-8">
            <div className="mx-auto w-full max-w-7xl">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                        Our Services
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Complete IT solutions for home, office and
                        corporate needs.
                    </p>
                </div>

                <div className="grid auto-rows-fr grid-cols-2 gap-4 md:grid-cols-3">
                    {services.map((service) => (
                        <div
                            key={service.slug}
                            className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-lg"
                        >
                            <div className="aspect-[16/9] w-full overflow-hidden">
                                <ServiceImage service={service} />
                            </div>

                            <div className="flex flex-1 flex-col p-4">
                                <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                                    {service.name}
                                </h3>

                                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                    {service.tagline}
                                </p>

                                <div className="mt-auto pt-4">
                                    <Link
                                        to={`/services/${service.slug}`}
                                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-[6px] bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] sm:text-sm"
                                    >
                                        View Details
                                        <ArrowRight size={15} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
